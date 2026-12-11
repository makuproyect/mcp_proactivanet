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
 *   AVISO: el endpoint HTTP no tiene autenticación propia. Quien alcance el puerto puede
 *   invocar la API de Proactivanet con el token del servidor. Protegerlo a nivel de red o
 *   de proxy antes de exponerlo.
 *   Dashboard de métricas (solo HTTP): /dashboard, si DASHBOARD_USER y DASHBOARD_PASSWORD
 *   están definidas. Ver src/metrics/.
 *
 * Variables del cliente HTTP (PROACTIVANET_TOKEN, PROACTIVANET_HOST, ...): ver
 * src/client/proactivanet-client.ts. Sin PROACTIVANET_TOKEN el proceso termina al arrancar.
 *
 * Multi-instancia (varios Proactivanet bajo el mismo servidor/puerto, solo modo HTTP): si se
 * define PROACTIVANET_INSTANCES (lista de ids separados por comas, p. ej. "demo,prod"), las
 * tools se sirven en /mcp/<id> (y la salud en /health/<id>) en vez de /mcp. Cada id usa sus
 * propias variables PROACTIVANET_<ID>_*; ver src/client/instances.ts. El identificador es solo
 * una etiqueta de la URL: el token de cada instancia vive únicamente en variables de entorno del
 * servidor, nunca en la URL. En stdio no tiene sentido (un proceso = un cliente MCP conectado),
 * así que PROACTIVANET_INSTANCES con MCP_TRANSPORT=stdio hace que el proceso termine al arrancar.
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
import { buildInstanceRegistry, parseInstanceIds, type InstanceRegistry } from "./client/instances.js";
import { allTools } from "./tools/generated/index.js";
import type { ToolDefinition } from "./tools/types.js";
import { handleDashboardRequest, loadDashboardAuth, type DashboardAuth } from "./metrics/dashboard.js";
import { initMetrics, recordCall } from "./metrics/store.js";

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
        pathParams[param.name] = scalarPathValue(param.name, value);
        break;
      case "query":
        query[param.name] = queryValue(param.name, value);
        break;
      case "body":
        body = value;
        break;
      case "formData":
        formFields[param.name] = value;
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

    try {
      const { pathParams, query, body } = buildOperationInput(tool, request.params.arguments ?? {});
      const params: CallOperationParams = {
        method: tool.method.toUpperCase() as CallOperationParams["method"],
        path: tool.path,
        pathParams,
        query,
        body,
      };
      const { status, data } = await client.callOperation(params);
      recordCall({ ...metricBase, durationMs: elapsedSince(startedAt), outcome: "ok", httpStatus: status });

      if (Buffer.isBuffer(data)) {
        return { content: [{ type: "text", text: `Respuesta binaria de ${data.length} bytes (HTTP ${status}); no se muestra.` }] };
      }
      if (data === undefined) {
        return { content: [{ type: "text", text: `Operación completada sin contenido (HTTP ${status}).` }] };
      }
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    } catch (err) {
      const message = describeError(err, secrets);
      recordCall({
        ...metricBase,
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

/** Configuración de servicio HTTP: una sola instancia (comportamiento clásico) o varias por URL. */
type HttpServing =
  | { mode: "single"; client: ProactivanetClient; secrets: readonly string[] }
  | { mode: "multi"; instances: InstanceRegistry["clients"]; secrets: readonly string[] };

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

  if (handleDashboardRequest(req, res, url, dashboardAuth)) {
    return;
  }

  if (serving.mode === "single") {
    if (url.pathname === "/health" && req.method === "GET") {
      sendHealthOk(res);
      return;
    }
    if (url.pathname !== HTTP_PATH) {
      res.writeHead(404).end();
      return;
    }
    await serveMcp(req, res, serving.client, serving.secrets, { clientIp: clientIpOf(req) });
    return;
  }

  // Modo multi-instancia: el id en la URL (/mcp/<id>, /health/<id>) solo selecciona qué cliente
  // preconfigurado se usa. El id nunca es el token; el token sigue viviendo en variables de
  // entorno del servidor (ver src/client/instances.ts).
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
  const mcpMatch = MCP_PATH_PATTERN.exec(url.pathname);
  const client = mcpMatch ? serving.instances.get(mcpMatch[1] as string) : undefined;
  if (!mcpMatch || !client) {
    res.writeHead(404).end();
    return;
  }
  await serveMcp(req, res, client, serving.secrets, {
    clientIp: clientIpOf(req),
    instanceId: mcpMatch[1],
  });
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
      const routeDescription =
        serving.mode === "single"
          ? HTTP_PATH
          : `/mcp/<id> (instancias: ${[...serving.instances.keys()].join(", ")})`;
      console.error(
        `${SERVER_NAME} MCP v${SERVER_VERSION} escuchando por HTTP en http://${host}:${port} — ${routeDescription} (${allTools.length} tools por instancia).`,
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

  // Lanza ProactivanetClientError si falta algún PROACTIVANET[_<ID>]_TOKEN o la configuración no es válida.
  let serving: HttpServing | null = null;
  let stdio: { client: ProactivanetClient; secrets: readonly string[] } | null = null;
  if (instanceIds.length > 0) {
    const registry = buildInstanceRegistry(instanceIds, process.env);
    serving = { mode: "multi", instances: registry.clients, secrets: registry.secrets };
  } else {
    const client = createProactivanetClient();
    const token = process.env.PROACTIVANET_TOKEN?.trim();
    const secrets = token ? [token] : [];
    if (transportMode === "http") {
      serving = { mode: "single", client, secrets };
    } else {
      stdio = { client, secrets };
    }
  }

  // Métricas: carga el histórico (METRICS_LOG_PATH) antes de atender llamadas. No lanza.
  const metrics = await initMetrics(process.env);
  console.error(
    `Métricas: ${metrics.loaded} eventos cargados; fichero ${metrics.logPath ?? "(solo memoria)"}.`,
  );

  if (serving) {
    await startHttp(serving);
  } else if (stdio) {
    await startStdio(stdio.client, stdio.secrets);
  }
}

main().catch((err: unknown) => {
  const message = err instanceof Error ? err.message : "Error desconocido.";
  console.error(`No se pudo arrancar el servidor MCP de Proactivanet: ${message}`);
  process.exit(1);
});
