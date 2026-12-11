/**
 * Entrypoint del servidor MCP de Proactivanet.
 *
 * Cada operación del API (src/tools/generated/) se expone como una tool MCP.
 *
 * Transporte, según la variable MCP_TRANSPORT:
 * - "stdio" (default): JSON-RPC por stdin/stdout. En este modo stdout es el canal del
 *   protocolo, así que todo diagnóstico va a stderr (console.error), nunca a stdout.
 * - "http": Streamable HTTP en http://MCP_HOST:PORT/mcp. PORT default 3000; MCP_HOST default
 *   127.0.0.1 (para Docker, MCP_HOST=0.0.0.0). Modo sin estado: una instancia de Server por
 *   petición. GET /health devuelve 200 para health checks.
 *   Login: si MCP_AUTH_TOKEN está definida, /mcp y /mcp/<id> exigen
 *   "Authorization: Bearer <token>" (401 si no); PROACTIVANET_<ID>_MCP_AUTH_TOKEN da un token
 *   propio a una instancia. Ver src/auth/mcp-auth.ts. AVISO: sin MCP_AUTH_TOKEN el endpoint no
 *   tiene login y quien alcance el puerto opera Proactivanet con el token del servidor (el
 *   proceso lo avisa al arrancar); no lo exponga así fuera de una red de confianza.
 *   Dashboard de métricas (solo HTTP): /dashboard, si DASHBOARD_USER y DASHBOARD_PASSWORD
 *   están definidas. Ver src/metrics/.
 *
 * Variables del cliente HTTP (PROACTIVANET_TOKEN, PROACTIVANET_HOST, ...): ver
 * src/client/proactivanet-client.ts. Sin PROACTIVANET_TOKEN el proceso termina al arrancar.
 *
 * Multi-instancia (varios Proactivanet bajo el mismo servidor/puerto, solo modo HTTP): si se
 * define PROACTIVANET_INSTANCES (lista de ids separados por comas, p. ej. "demo,prod"), además
 * de /mcp (si hay PROACTIVANET_TOKEN) se sirven /mcp/<id> (y la salud en /health/<id>). Cada id
 * usa sus propias variables PROACTIVANET_<ID>_*; ver src/client/instances.ts. El identificador es
 * solo una etiqueta de la URL: el token de cada instancia vive únicamente en variables de entorno
 * del servidor, nunca en la URL. En stdio no tiene sentido (un proceso = un cliente MCP
 * conectado), así que PROACTIVANET_INSTANCES con MCP_TRANSPORT=stdio hace que el proceso termine
 * al arrancar.
 *
 * Panel de administración (solo modo HTTP, apagado por defecto): si ADMIN_USER y ADMIN_PASSWORD
 * están definidas, /admin sirve un panel para dar de alta/editar/borrar instancias en caliente
 * (sin reiniciar el proceso), persistidas en disco (ver src/admin/). Protegido por Basic Auth Y,
 * además, por un filtro de red: cualquier IP que no sea privada/local recibe 403 antes incluso de
 * comprobar credenciales (ver src/admin/private-network.ts). Con ADMIN_USER/ADMIN_PASSWORD
 * definidas pero sin PROACTIVANET_TOKEN ni PROACTIVANET_INSTANCES, el servidor arranca igualmente
 * sin ninguna instancia activa, a la espera de que se den de alta desde el panel.
 */

import { readFileSync } from "node:fs";
import { createServer as createHttpServer, type IncomingMessage, type ServerResponse } from "node:http";
import { isIP } from "node:net";

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import {
  CallToolRequestSchema,
  ErrorCode,
  ListToolsRequestSchema,
  McpError,
  type CallToolResult,
  type Tool,
} from "@modelcontextprotocol/sdk/types.js";

import {
  createProactivanetClient,
  type PaginationInfo,
  type CallOperationParams,
  type ProactivanetClient,
  type QueryValue,
} from "./client/proactivanet-client.js";
import {
  ProactivanetApiError,
  ProactivanetClientError,
  ProactivanetNetworkError,
  redactSecrets,
} from "./client/errors.js";
import { buildClientForInstance, buildInstanceRegistry, parseInstanceIds } from "./client/instances.js";
import { allTools } from "./tools/generated/index.js";
import { describePagination } from "./tools/pagination.js";
import { callWithPatchFallback } from "./tools/patch-document.js";
import { ResponseCache, describeEndpoint } from "./cache/response-cache.js";
import type { ToolDefinition } from "./tools/types.js";
import { handleDashboardRequest, loadDashboardAuth, type DashboardAuth } from "./metrics/dashboard.js";
import { initMetrics, recordCall } from "./metrics/store.js";
import { handleAdminRequest, loadAdminAuth, type AdminAuth, type AdminContext } from "./admin/admin.js";
import { InstanceStore } from "./admin/store.js";
import { McpAuth, UNAUTHORIZED_BODY, UNAUTHORIZED_HEADERS, bearerToken } from "./auth/mcp-auth.js";
import { OAuthServer, loadOAuthConfig } from "./oauth/oauth.js";

const SERVER_NAME = "proactivanet";
// dist/server.js (y src/server.ts) están ambos a un nivel de la raíz del proyecto.
const SERVER_VERSION: string = (
  JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as { version?: string }
).version ?? "0.0.0";

const HTTP_PATH = "/mcp";

/** Argumentos de una llamada a tool que no cumplen el inputSchema. */
class InvalidArgumentsError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidArgumentsError";
  }
}

type ToolArguments = Record<string, unknown>;

interface OperationInput {
  pathParams: Record<string, string | number>;
  query: Record<string, QueryValue>;
  body: unknown;
}

function scalarPathValue(name: string, value: unknown): string | number {
  if (typeof value === "string" || typeof value === "number") return value;
  throw new InvalidArgumentsError(`El parámetro de ruta "${name}" debe ser un texto o un número.`);
}

function queryValue(name: string, value: unknown): QueryValue {
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return value;
  }
  if (Array.isArray(value) && value.every((v) => typeof v === "string" || typeof v === "number" || typeof v === "boolean")) {
    return value as QueryValue;
  }
  throw new InvalidArgumentsError(
    `El parámetro "${name}" debe ser un valor simple o una lista de valores simples.`,
  );
}

/**
 * Reparte los argumentos de la tool entre path, query y body según `tool.parameters`.
 * - in "path"     -> pathParams
 * - in "query"    -> query
 * - in "body"     -> body (el generador lo deja como propiedad "body" con el objeto JSON completo)
 * - in "formData" -> se agrupan en un objeto body. OJO: el cliente solo envía JSON, así que las
 *   operaciones multipart/form-data (ficheros) no se pueden subir de forma correcta todavía.
 */
export function buildOperationInput(tool: ToolDefinition, args: ToolArguments): OperationInput {
  const pathParams: Record<string, string | number> = {};
  const query: Record<string, QueryValue> = {};
  const formFields: Record<string, unknown> = {};
  let body: unknown = undefined;

  for (const param of tool.parameters) {
    const value = args[param.name];
    if (value === undefined || value === null) {
      if (param.required) {
        throw new InvalidArgumentsError(`Falta el parámetro obligatorio "${param.name}".`);
      }
      continue;
    }
    switch (param.in) {
      case "path":
        pathParams[param.apiName ?? param.name] = scalarPathValue(param.name, value);
        break;
      case "query":
        query[param.apiName ?? param.name] = queryValue(param.name, value);
        break;
      case "body":
        body = value;
        break;
      case "formData":
        formFields[param.apiName ?? param.name] = value;
        break;
    }
  }

  if (Object.keys(formFields).length > 0) {
    body = formFields;
  }

  return { pathParams, query, body };
}

function toMcpTool(tool: ToolDefinition): Tool {
  const method = tool.method.toUpperCase();
  const description = tool.description.trim();
  return {
    name: tool.name,
    description: description === "" ? `(${method} ${tool.path})` : `${description} (${method} ${tool.path})`,
    // El inputSchema generado ya es JSON Schema; se pasa tal cual (sin convertir a zod).
    inputSchema: tool.inputSchema as Tool["inputSchema"],
  };
}

function numberArg(args: ToolArguments, name: string): number | undefined {
  const value = args[name];
  return typeof value === "number" && Number.isFinite(value) ? value : undefined;
}

function errorResult(message: string): CallToolResult {
  return { isError: true, content: [{ type: "text", text: message }] };
}

function describeError(err: unknown, secrets: readonly string[]): string {
  const known =
    err instanceof InvalidArgumentsError ||
    err instanceof ProactivanetApiError ||
    err instanceof ProactivanetClientError ||
    err instanceof ProactivanetNetworkError;
  const message = known ? err.message : "Error inesperado al llamar a la API de Proactivanet.";
  // Defensa adicional: el cliente ya no incluye el token en sus errores, pero se redacta igualmente.
  return redactSecrets(message, secrets);
}

/** Caché de respuestas GET (desactivada salvo CACHE_TTL_SECONDS > 0). La sustituye main(). */
let responseCache = new ResponseCache(0);

/**
 * Errores 5xx recientes de consultas GET, por instancia + endpoint. Si el LLM repite la misma
 * consulta que acaba de fallar con un error interno de Proactivanet, se le devuelve el mismo error
 * sin volver a llamar a la API (reintentarla no lo arregla y solo carga el servidor). Siempre
 * activo, independiente de CACHE_TTL_SECONDS. No aplica a 503 (sobrecarga, sí tiene sentido
 * reintentar más tarde) ni a escrituras.
 */
const SERVER_ERROR_MEMO_MS = 60_000;
const recentServerErrors = new Map<string, { message: string; status: number; at: number; originalMs: number }>();

function rememberServerError(key: string, status: number, message: string, originalMs: number): void {
  if (recentServerErrors.size >= 500) recentServerErrors.clear();
  recentServerErrors.set(key, { message, status, at: Date.now(), originalMs });
}

const SERVER_ERROR_HINT =
  " Es un error interno de Proactivanet al procesar este registro concreto: reintentar la misma " +
  "llamada no lo resuelve. No la repita; continúe con los demás registros e informe al usuario de " +
  "cuál falló. Si necesita ese dato, puede probar a pedir menos campos con el parámetro fields.";

export interface McpServerOptions {
  /** IP del cliente para las métricas. Solo se informa en modo HTTP; en stdio es null. */
  clientIp?: string | null;
  /** Id de instancia (modo multi-instancia) para las métricas. undefined si no aplica. */
  instanceId?: string;
}

function elapsedSince(start: number): number {
  return performance.now() - start;
}

/**
 * Crea un Server MCP con todas las tools de `allTools`.
 * Se usa la clase Server de bajo nivel (en el SDK está marcada como deprecated frente a McpServer)
 * porque McpServer.registerTool exige esquemas zod, y aquí los inputSchema ya son JSON Schema.
 */
export function createMcpServer(
  client: ProactivanetClient,
  secrets: readonly string[],
  options: McpServerOptions = {},
): Server {
  const toolsByName = new Map<string, ToolDefinition>(allTools.map((tool) => [tool.name, tool]));

  const server = new Server(
    { name: SERVER_NAME, version: SERVER_VERSION },
    { capabilities: { tools: {} } },
  );

  server.setRequestHandler(ListToolsRequestSchema, () => ({
    tools: allTools.map(toMcpTool),
  }));

  server.setRequestHandler(CallToolRequestSchema, async (request): Promise<CallToolResult> => {
    const tool = toolsByName.get(request.params.name);
    if (!tool) {
      throw new McpError(ErrorCode.InvalidParams, `Tool desconocida: ${request.params.name}`);
    }

    // Métricas: solo metadatos (nombre de tool, ruta plantilla, duración, estado). Nunca el token,
    // el header Authorization ni el cuerpo de la petición o la respuesta.
    const metricBase = {
      ts: Date.now(),
      tool: tool.name,
      method: tool.method.toUpperCase(),
      path: tool.path,
      clientIp: options.clientIp ?? null,
      instance: options.instanceId,
    };
    const startedAt = performance.now();
    let target: string | undefined;
    let memoKey: string | undefined;

    try {
      const args = request.params.arguments ?? {};
      const { pathParams, query, body } = buildOperationInput(tool, args);
      const params: CallOperationParams = {
        method: tool.method.toUpperCase() as CallOperationParams["method"],
        path: tool.path,
        pathParams,
        query,
        body,
      };
      const cache = responseCache;
      const cacheInstance = options.instanceId ?? "";
      const endpoint = describeEndpoint(params.method, tool.path, pathParams, query);
      target = describeEndpoint(params.method, tool.path, pathParams, {}).slice(params.method.length + 1);
      const isGet = params.method === "GET";
      if (isGet) memoKey = `${cacheInstance}\u0000${endpoint}`;

      const memo = memoKey ? recentServerErrors.get(memoKey) : undefined;
      if (memo && Date.now() - memo.at < SERVER_ERROR_MEMO_MS) {
        const ago = Math.round((Date.now() - memo.at) / 1000);
        const message = `${memo.message} (Misma consulta falló hace ${ago} s; no se volvió a llamar a la API.)`;
        recordCall({ ...metricBase, target, durationMs: elapsedSince(startedAt), outcome: "error", httpStatus: memo.status, errorMessage: message, cached: true, savedMs: memo.originalMs });
        return errorResult(message);
      }
      const hit = isGet ? cache.get(cacheInstance, endpoint) : undefined;

      let status: number;
      let data: unknown;
      let pagination: PaginationInfo | undefined;
      if (hit) {
        ({ status, data, pagination } = hit.response);
      } else {
        ({ status, data, pagination } = await callWithPatchFallback((p) => client.callOperation(p), params, (worked) => {
          console.error(`PATCH ${tool.name}: la API rechazó {operations: [...]}; reintento con el array sin envolver: ${worked ? "aceptado" : "también rechazado"}.`);
        }));
        if (isGet && !Buffer.isBuffer(data)) {
          cache.set(cacheInstance, tool.name, endpoint, { status, data, pagination, originalMs: elapsedSince(startedAt) }, tool.tag);
        }
        // Una escritura puede cambiar cualquier listado de la instancia: se vacía su caché.
        if (!isGet) cache.invalidateInstance(cacheInstance);
      }
      if (memoKey) recentServerErrors.delete(memoKey);
      recordCall({
        ...metricBase, target, durationMs: elapsedSince(startedAt), outcome: "ok", httpStatus: status,
        cached: hit !== undefined, savedMs: hit?.response.originalMs,
      });

      const offsetParam = tool.parameters.find((p) => p.apiName === "$offset");
      const pageSummary = describePagination(
        status,
        pagination,
        Array.isArray(data) ? data.length : undefined,
        offsetParam ? numberArg(args, offsetParam.name) : undefined,
      );
      const notes: string[] = [];
      if (hit) {
        notes.push(
          `[Caché] Respuesta guardada hace ${Math.round(hit.ageMs / 1000)} s (caché de ${hit.ttlSeconds} s para este tipo de elemento): ` +
            "puede no incluir cambios hechos fuera de este MCP en ese intervalo.",
        );
      }
      if (pageSummary !== null) notes.push(pageSummary);
      const withSummary = (text: string): CallToolResult => ({
        content: [...notes.map((note) => ({ type: "text" as const, text: note })), { type: "text", text }],
      });

      if (Buffer.isBuffer(data)) {
        return withSummary(`Respuesta binaria de ${data.length} bytes (HTTP ${status}); no se muestra.`);
      }
      if (data === undefined) {
        return withSummary(
          tool.method === "get" && status === 204
            ? "Sin elementos en este rango (HTTP 204)."
            : `Operación completada sin contenido (HTTP ${status}).`,
        );
      }
      return withSummary(JSON.stringify(data, null, 2));
    } catch (err) {
      // En los listados, la API responde 404 "No data found on X with GET" cuando el filtro o el
      // offset no tienen resultados. No es un fallo: se devuelve como lista vacía para que el LLM
      // no lo reintente ni lo cuente como error.
      const isList = tool.method === "get" && tool.parameters.some((p) => p.apiName === "$limit");
      if (isList && err instanceof ProactivanetApiError && err.status === 404 && /no data found/i.test(err.rawBody ?? err.message)) {
        recordCall({ ...metricBase, target, durationMs: elapsedSince(startedAt), outcome: "ok", httpStatus: 404 });
        return {
          content: [
            { type: "text", text: "[Paginación] devueltos=0; no hay más páginas." },
            { type: "text", text: "Sin resultados para este filtro o rango (la API respondió 404 \"No data found\")." },
          ],
        };
      }
      let message = describeError(err, secrets);
      if (err instanceof ProactivanetApiError && err.status >= 500 && err.status !== 503) {
        message += SERVER_ERROR_HINT;
        if (memoKey) rememberServerError(memoKey, err.status, message, elapsedSince(startedAt));
      }
      recordCall({
        ...metricBase,
        target,
        durationMs: elapsedSince(startedAt),
        outcome: "error",
        httpStatus: err instanceof ProactivanetApiError ? err.status : undefined,
        errorMessage: message,
      });
      return errorResult(message);
    }
  });

  return server;
}

async function startStdio(client: ProactivanetClient, secrets: readonly string[]): Promise<void> {
  const server = createMcpServer(client, secrets);
  await server.connect(new StdioServerTransport());
  console.error(`${SERVER_NAME} MCP v${SERVER_VERSION} listo por stdio (${allTools.length} tools).`);
}

/**
 * Configuración de servicio HTTP. `instances` es un Map MUTABLE: el panel de administración
 * (src/admin/) añade o quita entradas en caliente, por referencia, sin reiniciar el proceso.
 * `secrets` también es mutable: cada token que entra por el panel se añade aquí para que
 * `describeError` lo redacte en cualquier error futuro.
 */
interface HttpServing {
  /** Cliente de /mcp (instancia única, variables PROACTIVANET_* sin prefijo); null si no hay. */
  legacyClient: ProactivanetClient | null;
  /** Clientes de /mcp/<id>: los de PROACTIVANET_INSTANCES más los dados de alta por el panel. */
  instances: Map<string, ProactivanetClient>;
  secrets: string[];
  /** Ids definidos por PROACTIVANET_INSTANCES: el panel los trata como solo lectura. */
  envInstanceIds: ReadonlySet<string>;
  adminStore: InstanceStore;
  adminAuth: AdminAuth | null;
  mcpAuth: McpAuth;
  /** Servidor OAuth integrado (conectores de Claude); null si OAUTH_* no está configurado. */
  oauth: OAuthServer | null;
}

/**
 * Login de una ruta MCP. Pasa si: no hay ningún login configurado para ella (sin MCP_AUTH_TOKEN
 * aplicable ni OAuth), o trae el token estático correcto, o un access token OAuth vigente ligado
 * a esa ruta. Si no, responde 401 y devuelve false. Con OAuth activo, el 401 incluye
 * resource_metadata (RFC 9728) para que el cliente descubra cómo obtener un token.
 */
function authorizeMcp(
  req: IncomingMessage,
  res: ServerResponse,
  serving: HttpServing,
  resourcePath: string,
  instanceId: string | undefined,
): boolean {
  const header = req.headers.authorization;
  if (!serving.oauth && !serving.mcpAuth.isRequired(instanceId)) return true;
  if (serving.mcpAuth.matchesStatic(header, instanceId)) return true;
  const token = bearerToken(header);
  if (serving.oauth && token !== null && serving.oauth.verifyAccessToken(token, resourcePath)) return true;

  let challenge = 'Bearer realm="mcp-proactivanet"';
  if (serving.oauth) {
    challenge += `, resource_metadata="${serving.oauth.resourceMetadataUrl(resourcePath)}"`;
    if (token !== null) challenge += ', error="invalid_token"';
  }
  res.writeHead(401, { ...UNAUTHORIZED_HEADERS, "WWW-Authenticate": challenge }).end(UNAUTHORIZED_BODY);
  return false;
}

/** Arma el Server MCP y atiende una petición Streamable HTTP. Modo sin estado (ver cabecera del fichero). */
async function serveMcp(
  req: IncomingMessage,
  res: ServerResponse,
  client: ProactivanetClient,
  secrets: readonly string[],
  options: McpServerOptions,
): Promise<void> {
  const server = createMcpServer(client, secrets, options);
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
  res.on("close", () => {
    void transport.close();
    void server.close();
  });
  await server.connect(transport);
  await transport.handleRequest(req, res);
}

function sendHealthOk(res: ServerResponse): void {
  res.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify({ status: "ok" }));
}

function parsePort(raw: string): number {
  const port = Number(raw);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`PORT no es válido: "${raw}".`);
  }
  return port;
}

function normalizeIp(ip: string): string {
  // Convierte la forma IPv4-mapeada de IPv6 ("::ffff:1.2.3.4") a IPv4 ("1.2.3.4").
  return ip.startsWith("::ffff:") && isIP(ip.slice(7)) === 4 ? ip.slice(7) : ip;
}

/**
 * IP del cliente para las métricas.
 * - Por defecto, la IP del socket (req.socket.remoteAddress).
 * - Si viene la cabecera X-Forwarded-For, se usa su primera IP válida.
 *
 * AVISO: X-Forwarded-For SOLO es fiable si el servidor está detrás de un proxy de confianza que
 * sobrescribe esa cabecera (IIS/ARR, un reverse proxy). Si el puerto está expuesto directamente,
 * cualquier cliente puede falsearla y aparecer con la IP que quiera en el dashboard.
 */
function clientIpOf(req: IncomingMessage): string | null {
  const forwarded = req.headers["x-forwarded-for"];
  const headerValue = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  const first = headerValue?.split(",")[0]?.trim();
  if (first && isIP(first) !== 0) return normalizeIp(first);
  const remote = req.socket.remoteAddress;
  return remote ? normalizeIp(remote) : null;
}

const MCP_PATH_PATTERN = /^\/mcp\/([^/]+)$/;
const HEALTH_PATH_PATTERN = /^\/health(?:\/([^/]+))?$/;

async function handleHttpRequest(
  req: IncomingMessage,
  res: ServerResponse,
  serving: HttpServing,
  dashboardAuth: DashboardAuth | null,
): Promise<void> {
  const url = new URL(req.url ?? "/", "http://localhost");
  const clientIp = clientIpOf(req);

  if (handleDashboardRequest(req, res, url, dashboardAuth, () => responseCache)) {
    return;
  }

  const adminContext: AdminContext = {
    store: serving.adminStore,
    liveInstances: serving.instances,
    envInstanceIds: serving.envInstanceIds,
    addSecret: (secret) => {
      if (!serving.secrets.includes(secret)) serving.secrets.push(secret);
    },
    fallbackEnv: process.env,
  };
  if (await handleAdminRequest(req, res, url, clientIp, serving.adminAuth, adminContext)) {
    return;
  }

  if (serving.oauth && (await serving.oauth.handle(req, res, url, clientIp))) {
    return;
  }

  // El id en la URL (/mcp/<id>, /health/<id>) solo selecciona qué cliente preconfigurado se usa.
  // El id nunca es el token; el token sigue viviendo en variables de entorno o en el fichero del
  // panel (ver src/client/instances.ts y src/admin/store.ts), nunca en la URL.
  const healthMatch = HEALTH_PATH_PATTERN.exec(url.pathname);
  if (healthMatch && req.method === "GET") {
    const id = healthMatch[1];
    if (id !== undefined && !serving.instances.has(id)) {
      res.writeHead(404).end();
      return;
    }
    sendHealthOk(res);
    return;
  }

  if (url.pathname === HTTP_PATH) {
    if (!serving.legacyClient) {
      res.writeHead(404).end();
      return;
    }
    if (!authorizeMcp(req, res, serving, HTTP_PATH, undefined)) return;
    await serveMcp(req, res, serving.legacyClient, serving.secrets, { clientIp });
    return;
  }

  const mcpMatch = MCP_PATH_PATTERN.exec(url.pathname);
  const client = mcpMatch ? serving.instances.get(mcpMatch[1] as string) : undefined;
  if (!mcpMatch || !client) {
    res.writeHead(404).end();
    return;
  }
  // El 401 va DESPUÉS del 404 a propósito: un id inexistente responde igual con o sin token.
  if (!authorizeMcp(req, res, serving, url.pathname, mcpMatch[1])) return;
  await serveMcp(req, res, client, serving.secrets, { clientIp, instanceId: mcpMatch[1] });
}

function startHttp(serving: HttpServing): Promise<void> {
  const port = parsePort(process.env.PORT?.trim() || "3000");
  const host = process.env.MCP_HOST?.trim() || "127.0.0.1";
  const dashboardAuth = loadDashboardAuth(process.env);
  if (dashboardAuth !== null) {
    console.error("Dashboard de métricas habilitado en /dashboard (Basic Auth).");
  }

  const httpServer = createHttpServer((req, res) => {
    handleHttpRequest(req, res, serving, dashboardAuth).catch((err: unknown) => {
      console.error(`Error en petición HTTP: ${describeError(err, serving.secrets)}`);
      if (!res.headersSent) {
        res
          .writeHead(500, { "Content-Type": "application/json" })
          .end(JSON.stringify({ jsonrpc: "2.0", error: { code: -32603, message: "Error interno" }, id: null }));
      }
    });
  });

  return new Promise((resolve, reject) => {
    httpServer.once("error", reject);
    httpServer.listen(port, host, () => {
      const routes: string[] = [];
      if (serving.legacyClient) routes.push(HTTP_PATH);
      if (serving.instances.size > 0) {
        routes.push(`/mcp/<id> (instancias: ${[...serving.instances.keys()].join(", ")})`);
      }
      if (routes.length === 0) routes.push("(sin instancias activas todavía; use /admin para dar de alta una)");
      if (serving.adminAuth) routes.push("/admin (panel, solo red local)");
      const open: string[] = [];
      if (!serving.oauth) {
        if (serving.legacyClient && !serving.mcpAuth.isRequired()) open.push(HTTP_PATH);
        for (const id of serving.instances.keys()) {
          if (!serving.mcpAuth.isRequired(id)) open.push(`/mcp/${id}`);
        }
      }
      if (open.length > 0) {
        console.error(
          `AVISO: ${open.join(", ")} SIN login (no hay MCP_AUTH_TOKEN aplicable). Cualquiera que alcance ` +
            "el puerto puede operar Proactivanet. Defina MCP_AUTH_TOKEN antes de exponerlo fuera de una red de confianza.",
        );
      }
      console.error(
        `${SERVER_NAME} MCP v${SERVER_VERSION} escuchando por HTTP en http://${host}:${port} — ${routes.join(" · ")} (${allTools.length} tools por instancia).`,
      );
      resolve();
    });
  });
}

async function main(): Promise<void> {
  const transportMode = (process.env.MCP_TRANSPORT?.trim() || "stdio").toLowerCase();
  if (transportMode !== "stdio" && transportMode !== "http") {
    throw new Error(`MCP_TRANSPORT debe ser "stdio" o "http" (valor recibido: "${transportMode}").`);
  }

  // Lanza ProactivanetClientError si PROACTIVANET_INSTANCES trae un id inválido o repetido.
  const instanceIds = parseInstanceIds(process.env.PROACTIVANET_INSTANCES);
  if (instanceIds.length > 0 && transportMode !== "http") {
    throw new Error(
      "PROACTIVANET_INSTANCES requiere MCP_TRANSPORT=http: en stdio un proceso atiende a un único " +
        "cliente MCP conectado, así que no hay URL con la que elegir instancia.",
    );
  }

  const envInstanceIds = new Set(instanceIds);
  const instances = new Map<string, ProactivanetClient>();
  const secrets: string[] = [];
  let legacyClient: ProactivanetClient | null = null;

  // Lanza ProactivanetClientError si falta algún PROACTIVANET[_<ID>]_TOKEN o la configuración no es válida.
  if (instanceIds.length > 0) {
    const registry = buildInstanceRegistry(instanceIds, process.env);
    for (const [id, client] of registry.clients) instances.set(id, client);
    secrets.push(...registry.secrets);
  }

  // El cliente de /mcp (instancia única) se crea si hay PROACTIVANET_TOKEN, o si no hay forma de
  // configurar nada más: únicamente se omite cuando el panel de administración está habilitado
  // (ADMIN_USER/ADMIN_PASSWORD) en modo http, para permitir un arranque sin ninguna instancia
  // todavía, a la espera de que se den de alta desde /admin.
  const tokenPresent = Boolean(process.env.PROACTIVANET_TOKEN?.trim());
  const adminEnabledHttp = transportMode === "http" && loadAdminAuth(process.env) !== null;
  if (tokenPresent || !adminEnabledHttp) {
    legacyClient = createProactivanetClient();
    const token = process.env.PROACTIVANET_TOKEN?.trim();
    if (token) secrets.push(token);
  }

  // Lanza si CACHE_* no son números válidos.
  responseCache = ResponseCache.fromEnv(process.env);
  if (responseCache.enabled) {
    {
      const t = responseCache.ttlSummary();
      const extra = Object.entries(t.overrides).map(([k, v]) => `${k}=${v}`).join(", ");
      console.error(`Caché de consultas GET activada: operativo ${t.operativo} s, inventario ${t.inventario} s, catálogo ${t.catalogo} s${extra ? ` (ajustes: ${extra})` : ""}; máx. ${responseCache.maxEntries} entradas.`);
    }
  }

  // Métricas: carga el histórico (METRICS_LOG_PATH) antes de atender llamadas. No lanza.
  const metrics = await initMetrics(process.env);
  console.error(
    `Métricas: ${metrics.loaded} eventos cargados; fichero ${metrics.logPath ?? "(solo memoria)"}.`,
  );

  if (transportMode === "stdio") {
    if (!legacyClient) {
      throw new Error("Error interno: no se pudo construir el cliente MCP para stdio.");
    }
    await startStdio(legacyClient, secrets);
    return;
  }

  const adminAuth = loadAdminAuth(process.env);
  const adminStore = await InstanceStore.load(process.env);
  for (const entry of adminStore.list()) {
    if (envInstanceIds.has(entry.id)) {
      console.error(
        `Aviso: la instancia "${entry.id}" guardada por el panel coincide con una de PROACTIVANET_INSTANCES; ` +
          "se ignora la del panel (manda la de entorno).",
      );
      continue;
    }
    try {
      instances.set(entry.id, buildClientForInstance(entry.id, entry, process.env));
      secrets.push(entry.token);
    } catch (err) {
      const message = err instanceof Error ? err.message : "error desconocido";
      console.error(`No se pudo cargar la instancia guardada por el panel "${entry.id}": ${message}`);
    }
  }
  if (adminAuth !== null) {
    console.error("Panel de administración habilitado en /admin (Basic Auth + solo accesible desde la red local).");
  }

  // Lanza si algún MCP_AUTH_TOKEN es demasiado corto: mejor no arrancar que arrancar con un token débil.
  const mcpAuth = McpAuth.load(process.env, instances.keys());
  if (mcpAuth.isRequired()) console.error("Login de /mcp habilitado (Bearer, MCP_AUTH_TOKEN).");

  // Lanza si OAUTH_* está a medias o es inseguro (p. ej. issuer sin https).
  const oauthConfig = loadOAuthConfig(process.env);
  let oauth: OAuthServer | null = null;
  if (oauthConfig) {
    oauth = await OAuthServer.create(oauthConfig, {
      resourcePathExists: (path) => {
        if (path === HTTP_PATH) return legacyClient !== null;
        const match = MCP_PATH_PATTERN.exec(path);
        return match !== null && instances.has(match[1] as string);
      },
    });
    console.error(`OAuth habilitado (issuer ${oauthConfig.issuer}, usuario "${oauthConfig.user}"): conectores personalizados de Claude con login.`);
  }

  await startHttp({ legacyClient, instances, secrets, envInstanceIds, adminStore, adminAuth, mcpAuth, oauth });
}

main().catch((err: unknown) => {
  const message = err instanceof Error ? err.message : "Error desconocido.";
  console.error(`No se pudo arrancar el servidor MCP de Proactivanet: ${message}`);
  process.exit(1);
});
