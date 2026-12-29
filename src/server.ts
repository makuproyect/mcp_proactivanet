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
 * src/client/proactivanet-client.ts. Sin PROACTIVANET_TOKEN, sin
 * PROACTIVANET_INSTANCES y sin panel de administración, el proceso termina al arrancar.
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

import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { createServer as createHttpServer, type IncomingMessage, type ServerResponse } from "node:http";
import { isIP } from "node:net";

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import {
  CallToolRequestSchema,
  ErrorCode,
  GetPromptRequestSchema,
  ListPromptsRequestSchema,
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
} from "./client/proactivanet-client.js";
import {
  ProactivanetApiError,
  ProactivanetClientError,
  ProactivanetNetworkError,
  redactSecrets,
} from "./client/errors.js";
import { buildClientForInstance, buildInstanceRegistry, parseInstanceIds } from "./client/instances.js";
import { RequestNotSentError } from "./client/request-limiter.js";
import { allTools } from "./tools/generated/index.js";
import { describePagination } from "./tools/pagination.js";
import { callWithPatchFallback } from "./tools/patch-document.js";
import { hintForApiError } from "./tools/error-hints.js";
import { InvalidArgumentsError, buildOperationInput, type ToolArguments } from "./tools/operation-input.js";
import { ResponseCache, describeEndpoint } from "./cache/response-cache.js";
import type { ToolDefinition } from "./tools/types.js";
import {
  DEFAULT_MAX_RESPONSE_CHARS, changedFields, exactTextFilters, fitToSize, flatToOperations, isFlatPatchBody, stripNoise, writeSummary,
} from "./tools/response-shaping.js";
import { AUDIT_PROMPT, REPORT_STYLE_TOOL, getAuditPrompt, reportStyleGuide } from "./ui/report-style.js";
import { CATALOG_ANALYSIS_PROMPT, getCatalogAnalysisPrompt } from "./ui/catalog-analysis.js";
import { KB_ANALYSIS_PROMPT, getKbAnalysisPrompt } from "./ui/kb-analysis.js";
import { loadBrandLogo } from "./ui/brand.js";
import { BATCH_PATCH_TOOL, COUNT_BY_TOOL, runBatchPatch, runCountBy, type InternalRun } from "./tools/virtual-tools.js";
import { handleDashboardRequest, loadDashboardAuth, type DashboardAuth } from "./metrics/dashboard.js";
import { initMetrics, recordCall } from "./metrics/store.js";
import { handleAdminRequest, loadAdminAuth, type AdminAuth, type AdminContext } from "./admin/admin.js";
import { InstanceStore } from "./admin/store.js";
import { SettingsStore } from "./admin/settings-store.js";
import { McpAuth, UNAUTHORIZED_BODY, UNAUTHORIZED_HEADERS, bearerToken, panelMcpAuthDigest } from "./auth/mcp-auth.js";
import { OAuthServer, loadOAuthConfig } from "./oauth/oauth.js";

const SERVER_NAME = "proactivanet";
// dist/server.js (y src/server.ts) están ambos a un nivel de la raíz del proyecto.
const SERVER_VERSION: string = (
  JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as { version?: string }
).version ?? "0.0.0";

const HTTP_PATH = "/mcp";


const VERBOSE_PARAM = "verbose";
const VERBOSE_SCHEMA = {
  type: "boolean",
  description: "true: devuelve la ficha completa tras la escritura. Por defecto solo Id, nombre y los campos modificados.",
};

/** PATCH y PUT aceptan "verbose" (lo gestiona el servidor, no se envía a la API). */
function acceptsVerbose(tool: ToolDefinition): boolean {
  const properties = (tool.inputSchema.properties ?? {}) as Record<string, unknown>;
  return (tool.method === "patch" || tool.method === "put") && !(VERBOSE_PARAM in properties);
}

const DELETE_NOTE = " BORRA datos: confirme antes con el usuario, indicando cuántos elementos se borrarán.";

function toMcpTool(tool: ToolDefinition): Tool {
  const method = tool.method.toUpperCase();
  const description = tool.description.trim() + (tool.method === "delete" ? DELETE_NOTE : "");
  // El inputSchema generado ya es JSON Schema; se pasa tal cual (sin convertir a zod).
  let inputSchema = tool.inputSchema as Tool["inputSchema"];
  if (acceptsVerbose(tool)) {
    inputSchema = { ...inputSchema, properties: { ...(inputSchema.properties ?? {}), [VERBOSE_PARAM]: VERBOSE_SCHEMA } };
  }
  return {
    name: tool.name,
    description: description === "" ? `(${method} ${tool.path})` : `${description} (${method} ${tool.path})`,
    inputSchema,
    annotations: {
      readOnlyHint: tool.method === "get",
      destructiveHint: tool.method === "delete",
      idempotentHint: tool.method === "get" || tool.method === "put" || tool.method === "delete",
      openWorldHint: false,
    },
  };
}

/**
 * Tools expuestas según la configuración: MCP_READ_ONLY=true deja solo las de lectura;
 * MCP_TOOL_TAGS=Pcs,Devices,Incidents limita a esos recursos (tags del swagger).
 */
function selectTools(env: NodeJS.ProcessEnv = process.env): { tools: ToolDefinition[]; readOnly: boolean } {
  const readOnly = /^(1|true|yes|si|sí)$/i.test((env.MCP_READ_ONLY ?? "").trim());
  const tags = (env.MCP_TOOL_TAGS ?? "").split(",").map((s) => s.trim().toLowerCase()).filter((s) => s !== "");
  const tools = allTools.filter((tool) =>
    (!readOnly || tool.method === "get") && (tags.length === 0 || tags.includes(tool.tag.toLowerCase())),
  );
  return { tools, readOnly };
}

const MAX_RESPONSE_CHARS = (() => {
  const raw = Number(process.env.MAX_RESPONSE_CHARS);
  return Number.isFinite(raw) && raw >= 5000 ? Math.trunc(raw) : DEFAULT_MAX_RESPONSE_CHARS;
})();

const SERVER_INSTRUCTIONS = [
  "Guía de uso de las tools de Proactivanet:",
  "1. Lecturas: pase siempre fields y un limit ajustado. Para contar, limit=1 y lea el total de la línea [Paginación]; para contar por un campo use count_by.",
  "2. Filtros de texto: son EXACTOS. Para buscar por contenido use %texto%. \"Sin resultados\" con un filtro exacto no prueba que algo no exista: búsquelo con %texto% antes de crear nada.",
  "3. PATCH: body = {\"operations\":[{\"op\":\"replace\",\"path\":\"/Campo\",\"value\":...}]}. Prefiera PATCH a PUT (PUT puede vaciar campos no enviados). Las escrituras devuelven Id, nombre y campos modificados; verbose=true para la ficha completa.",
  "4. Cambios masivos: pruebe en un elemento, verifique leyendo y continúe con batch_patch (use dry_run antes).",
  "5. devices_get incluye móviles y stacks: los móviles se modifican con mobiles_patch_by_id (con el id de Mobiles); los stacks no se pueden modificar.",
  "6. Catálogo de servicios: pipeline → construction → categoría por defecto → production.",
  "7. Un error 500 al leer un registro (p. ej. fuentes de una incidencia) significa dato desconocido, no vacío.",
  "8. Confirme con el usuario antes de borrar, indicando cuántos elementos son.",
  "9. Las respuestas omiten Links y campos nulos; los listados muy grandes se recortan e indican el offset para seguir.",
  "10. Informes, páginas o documentos con estos datos: llame antes a report_style y siga su guía de diseño (marca Proactivanet). Para una auditoría completa existe el prompt informe_auditoria; para detectar incidencias recurrentes y brechas de KB con mínimo consumo de tokens, el prompt analisis_kb; para repartir categorías genéricas en subcategorías, el prompt arquitectura_catalogo.",
  "11. Ritmo: el servidor limita y pone en cola las llamadas de cada instancia; no lance más de 5 a la vez (2 si son escrituras). Ante un 429, un 503 o \"Petición NO enviada\", espere lo que indique el error antes de seguir; si es una cuota agotada, avise al usuario.",
  "12. Si una creación (ticket, anotación, actividad...) acaba en timeout, error de red o 5xx, puede haberse guardado: compruébelo leyendo antes de repetirla, para no duplicarla.",
].join("\n");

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
 * reintentar más tarde).
 *
 * Escrituras: si una escritura (POST/PUT/PATCH/DELETE) es rechazada (400, 404, 409, 422),
 * la MISMA escritura (mismo destino y mismo body) repetida en los 30 s siguientes devuelve el
 * mismo error sin reenviarla (p. ej. "Can not modify mobile devices" en un bucle). Una escritura
 * correcta sobre el mismo elemento (misma id en la ruta, incluidos sus subrecursos) borra esos
 * errores guardados: el estado ha cambiado y el reintento puede ser válido.
 */
const SERVER_ERROR_MEMO_MS = 60_000;
const WRITE_ERROR_MEMO_MS = 30_000;
const WRITE_ERROR_STATUSES = new Set([400, 404, 409, 422]);
const recentServerErrors = new Map<string, { message: string; status: number; at: number; originalMs: number; ttlMs: number }>();

/** Borra los errores de escritura guardados que afectan a alguno de estos ids (misma instancia). */
function forgetWriteErrors(instance: string, ids: readonly string[]): void {
  const usable = ids.filter((id) => id.length >= 8);
  if (usable.length === 0) return;
  for (const key of [...recentServerErrors.keys()]) {
    const [keyInstance, endpoint, fingerprint] = key.split("\u0000");
    if (fingerprint === undefined || keyInstance !== instance || endpoint === undefined) continue;
    if (usable.some((id) => endpoint.includes(id))) recentServerErrors.delete(key);
  }
}

function rememberServerError(key: string, status: number, message: string, originalMs: number, ttlMs = SERVER_ERROR_MEMO_MS): void {
  if (recentServerErrors.size >= 500) recentServerErrors.clear();
  recentServerErrors.set(key, { message, status, at: Date.now(), originalMs, ttlMs });
}

/** Huella del contenido de una escritura (body o partes multipart, sin el contenido de ficheros). */
function writeFingerprint(params: CallOperationParams): string {
  const payload = params.multipart
    ? { fields: params.multipart.fields, files: params.multipart.files.map((f) => [f.field, f.fileName, f.base64.length]) }
    : params.body ?? null;
  return createHash("sha256").update(JSON.stringify(payload)).digest("hex");
}

/** Registros y bytes de una respuesta, para las métricas de volumen del dashboard. */
function responseVolume(data: unknown): { items: number; bytes: number } {
  if (Buffer.isBuffer(data)) return { items: 1, bytes: data.length };
  if (data === undefined || data === null || data === "") return { items: 0, bytes: 0 };
  let bytes = 0;
  try {
    bytes = Buffer.byteLength(typeof data === "string" ? data : JSON.stringify(data), "utf8");
  } catch {
    bytes = 0;
  }
  return { items: Array.isArray(data) ? data.length : 1, bytes };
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
 * Crea un Server MCP con las tools generadas (filtradas por MCP_READ_ONLY / MCP_TOOL_TAGS) y las
 * tools propias batch_patch y count_by.
 * Se usa la clase Server de bajo nivel (en el SDK está marcada como deprecated frente a McpServer)
 * porque McpServer.registerTool exige esquemas zod, y aquí los inputSchema ya son JSON Schema.
 */
export function createMcpServer(
  client: ProactivanetClient,
  secrets: readonly string[],
  options: McpServerOptions = {},
): Server {
  const { tools, readOnly } = selectTools();
  const toolsByName = new Map<string, ToolDefinition>(tools.map((tool) => [tool.name, tool]));
  const virtualTools = readOnly ? [COUNT_BY_TOOL, REPORT_STYLE_TOOL] : [BATCH_PATCH_TOOL, COUNT_BY_TOOL, REPORT_STYLE_TOOL];
  const mcpTools = [...tools.map(toMcpTool), ...virtualTools];

  const server = new Server(
    { name: SERVER_NAME, version: SERVER_VERSION },
    { capabilities: { tools: {}, prompts: {} }, instructions: SERVER_INSTRUCTIONS },
  );

  server.setRequestHandler(ListPromptsRequestSchema, () => ({ prompts: [AUDIT_PROMPT, KB_ANALYSIS_PROMPT, CATALOG_ANALYSIS_PROMPT] }));
  server.setRequestHandler(GetPromptRequestSchema, (request) => {
    const args = request.params.arguments ?? {};
    switch (request.params.name) {
      case AUDIT_PROMPT.name:
        return getAuditPrompt(args);
      case KB_ANALYSIS_PROMPT.name:
        return getKbAnalysisPrompt(args);
      case CATALOG_ANALYSIS_PROMPT.name:
        return getCatalogAnalysisPrompt(args);
      default:
        throw new McpError(ErrorCode.InvalidParams, `Prompt desconocido: ${request.params.name}`);
    }
  });

  server.setRequestHandler(ListToolsRequestSchema, () => ({ tools: mcpTools }));

  /**
   * Ejecuta una tool generada. Devuelve el resultado para el LLM y, para las tools propias
   * (internal), los datos ya limpios.
   */
  async function runTool(tool: ToolDefinition, rawArgs: ToolArguments): Promise<{ result: CallToolResult; run: InternalRun }> {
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
    const notes: string[] = [];
    const fail = (message: string): { result: CallToolResult; run: InternalRun } => ({ result: errorResult(message), run: { ok: false, message } });

    try {
      const args: ToolArguments = { ...rawArgs };
      const verbose = acceptsVerbose(tool) && args[VERBOSE_PARAM] === true;
      if (acceptsVerbose(tool)) delete args[VERBOSE_PARAM];
      if (isFlatPatchBody(tool, args.body)) {
        args.body = flatToOperations(args.body);
        notes.push("[Formato] El body {Campo: valor} se convirtió a {\"operations\":[{\"op\":\"replace\",\"path\":\"/Campo\",\"value\":...}]}. Use ese formato directamente.");
      }
      const { pathParams, query, body, multipart } = buildOperationInput(tool, args);
      const params: CallOperationParams = {
        method: tool.method.toUpperCase() as CallOperationParams["method"],
        path: tool.path,
        pathParams,
        query,
        body,
        multipart,
      };
      const cache = responseCache;
      const cacheInstance = options.instanceId ?? "";
      const endpoint = describeEndpoint(params.method, tool.path, pathParams, query);
      target = describeEndpoint(params.method, tool.path, pathParams, {}).slice(params.method.length + 1);
      const isGet = params.method === "GET";
      memoKey = isGet ? `${cacheInstance}\u0000${endpoint}` : `${cacheInstance}\u0000${endpoint}\u0000${writeFingerprint(params)}`;

      const memo = recentServerErrors.get(memoKey);
      if (memo && Date.now() - memo.at < memo.ttlMs) {
        const ago = Math.round((Date.now() - memo.at) / 1000);
        const wait = Math.max(1, Math.ceil((memo.ttlMs - (Date.now() - memo.at)) / 1000));
        const message = isGet
          ? `${memo.message} (Misma consulta falló hace ${ago} s; no se volvió a llamar a la API. Se podrá repetir en ${wait} s.)`
          : `${memo.message} (La misma escritura (mismo destino y mismos datos) falló hace ${ago} s; no se volvió a llamar a la API. ` +
            `Si ya corrigió la causa con otra escritura sobre este elemento, repítala: se envía. Si no, se podrá repetir en ${wait} s.)`;
        recordCall({ ...metricBase, target, durationMs: elapsedSince(startedAt), outcome: "error", httpStatus: memo.status, errorMessage: message, cached: true, savedMs: memo.originalMs });
        return fail(message);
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
        if (!isGet) {
          const ids = Object.values(pathParams).map(String);
          // Una escritura invalida su recurso, los de su ámbito y lo que contenga el id escrito...
          cache.invalidateForWrite(cacheInstance, tool.tag, ids);
          // ...y desbloquea los reintentos de escrituras que fallaron sobre ese mismo elemento.
          forgetWriteErrors(cacheInstance, ids);
        }
      }
      if (memoKey) recentServerErrors.delete(memoKey);
      recordCall({
        ...metricBase, target, durationMs: elapsedSince(startedAt), outcome: "ok", httpStatus: status,
        cached: hit !== undefined, savedMs: hit?.response.originalMs, ...responseVolume(data),
      });

      const offsetParam = tool.parameters.find((p) => p.apiName === "$offset");
      const requestedOffset = offsetParam ? numberArg(args, offsetParam.name) : undefined;
      const pageSummary = describePagination(
        status,
        pagination,
        Array.isArray(data) ? data.length : undefined,
        requestedOffset,
      );
      if (hit) {
        notes.push(
          `[Caché] Respuesta guardada hace ${Math.round(hit.ageMs / 1000)} s (caché de ${hit.ttlSeconds} s para este tipo de elemento): ` +
            "puede no incluir cambios hechos fuera de este MCP en ese intervalo.",
        );
      }
      if (pageSummary !== null) notes.push(pageSummary);
      const withSummary = (text: string, cleanData?: unknown): { result: CallToolResult; run: InternalRun } => ({
        result: { content: [...notes.map((note) => ({ type: "text" as const, text: note })), { type: "text", text }] },
        run: { ok: true, data: cleanData, cached: hit !== undefined },
      });

      if (Buffer.isBuffer(data)) {
        return withSummary(`Respuesta binaria de ${data.length} bytes (HTTP ${status}); no se muestra.`);
      }
      if (data === undefined) {
        if (isGet) suggestWildcard(tool, args, notes);
        return withSummary(
          tool.method === "get" && status === 204
            ? "Sin elementos en este rango (HTTP 204)."
            : `Operación completada sin contenido (HTTP ${status}).`,
        );
      }

      const { data: clean, linksRemoved, nullsRemoved } = stripNoise(data);
      if (isGet && Array.isArray(clean) && clean.length === 0) suggestWildcard(tool, args, notes);
      let shown: unknown = clean;
      if (!isGet && !verbose) {
        const summary = writeSummary(clean, changedFields(tool.method, body));
        if (summary) {
          shown = summary;
          notes.push(`[Escritura correcta] Se muestran Id, nombre y los campos modificados. Ficha completa: repita con verbose=true o léala con la tool de lectura.`);
        }
      }
      if (shown === clean && (linksRemoved > 0 || nullsRemoved > 0)) {
        notes.push(`[Compacto] Se omitieron ${linksRemoved > 0 ? "los bloques Links" : ""}${linksRemoved > 0 && nullsRemoved > 0 ? " y " : ""}${nullsRemoved > 0 ? `${nullsRemoved} campos con valor null` : ""}.`);
      }
      const fitted = fitToSize(shown, MAX_RESPONSE_CHARS);
      if (fitted.shown !== undefined) {
        const nextOffset = (requestedOffset ?? 0) + fitted.shown;
        notes.push(
          `[Recorte] La respuesta superaba ${MAX_RESPONSE_CHARS} caracteres: se muestran ${fitted.shown} de los ${fitted.total} registros de esta página. ` +
            `Pida el resto con offset=${nextOffset} y un limit menor, o reduzca los campos con fields.`,
        );
      } else if (fitted.cut) {
        notes.push(`[Recorte] La respuesta superaba ${MAX_RESPONSE_CHARS} caracteres y se cortó (el JSON queda incompleto). Pida menos campos con fields.`);
      }
      return withSummary(fitted.text, clean);
    } catch (err) {
      // En los listados, la API responde 404 "No data found on X with GET" cuando el filtro o el
      // offset no tienen resultados. No es un fallo: se devuelve como lista vacía para que el LLM
      // no lo reintente ni lo cuente como error.
      const isList = tool.method === "get" && tool.parameters.some((p) => p.apiName === "$limit");
      if (isList && err instanceof ProactivanetApiError && err.status === 404 && /no data found/i.test(err.rawBody ?? err.message)) {
        recordCall({ ...metricBase, target, durationMs: elapsedSince(startedAt), outcome: "ok", httpStatus: 404 });
        const emptyNotes: string[] = ["[Paginación] devueltos=0; no hay más páginas."];
        suggestWildcard(tool, rawArgs, emptyNotes);
        return {
          result: {
            content: [
              ...emptyNotes.map((text) => ({ type: "text" as const, text })),
              { type: "text", text: "Sin resultados para este filtro o rango (la API respondió 404 \"No data found\")." },
            ],
          },
          run: { ok: true, data: [] },
        };
      }
      let message = describeError(err, secrets);
      const hint = err instanceof ProactivanetApiError ? hintForApiError(`${err.message} ${err.rawBody ?? ""}`) : undefined;
      if (hint) message += ` ${hint}`;
      const isWrite = tool.method !== "get";
      if (err instanceof ProactivanetApiError && err.status >= 500 && err.status !== 503) {
        if (!hint) message += SERVER_ERROR_HINT;
        if (memoKey && !isWrite) rememberServerError(memoKey, err.status, message, elapsedSince(startedAt));
      } else if (err instanceof ProactivanetApiError && isWrite && WRITE_ERROR_STATUSES.has(err.status) && memoKey) {
        rememberServerError(memoKey, err.status, message, elapsedSince(startedAt), WRITE_ERROR_MEMO_MS);
      }
      recordCall({
        ...metricBase,
        target,
        durationMs: elapsedSince(startedAt),
        outcome: "error",
        httpStatus: err instanceof ProactivanetApiError ? err.status : undefined,
        errorMessage: message,
      });
      const failed = fail(message);
      failed.run.notProcessed = err instanceof RequestNotSentError || (err instanceof ProactivanetApiError && err.status === 429);
      return failed;
    }
  }

  const runInternal = async (tool: ToolDefinition, args: ToolArguments): Promise<InternalRun> => (await runTool(tool, args)).run;

  server.setRequestHandler(CallToolRequestSchema, async (request): Promise<CallToolResult> => {
    const name = request.params.name;
    const args = (request.params.arguments ?? {}) as ToolArguments;
    if (virtualTools.some((v) => v.name === name)) {
      if (name === REPORT_STYLE_TOOL.name) return { content: [{ type: "text", text: reportStyleGuide() }] };
      try {
        const out = name === BATCH_PATCH_TOOL.name
          ? await runBatchPatch(args, toolsByName, runInternal)
          : await runCountBy(args, toolsByName, runInternal);
        return { content: [{ type: "text", text: JSON.stringify(out) }] };
      } catch (err) {
        return errorResult(describeError(err, secrets));
      }
    }
    const tool = toolsByName.get(name);
    if (!tool) {
      throw new McpError(ErrorCode.InvalidParams, `Tool desconocida: ${name}`);
    }
    return (await runTool(tool, args)).result;
  });

  return server;
}

/** Si un listado vuelve vacío con filtros de texto exactos, sugiere el comodín %. */
function suggestWildcard(tool: ToolDefinition, args: ToolArguments, notes: string[]): void {
  const exact = exactTextFilters(tool, args);
  if (exact.length === 0) return;
  notes.push(
    `[Sugerencia] Los filtros de texto son exactos (${exact.join(", ")}). Si busca por contenido, repita con %texto%: ` +
      "sin resultados con un valor exacto no prueba que el elemento no exista.",
  );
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
  settingsStore: SettingsStore;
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

  const instanceLogin = {
    verify: (id: string, password: string): boolean =>
      serving.instances.has(id) && serving.mcpAuth.verifyInstanceLogin(id, password),
    tag: (id: string): string | undefined =>
      serving.instances.has(id) ? serving.mcpAuth.instanceCredentialTag(id) : undefined,
  };
  if (handleDashboardRequest(req, res, url, dashboardAuth, () => responseCache, instanceLogin, clientIp)) {
    return;
  }

  const adminContext: AdminContext = {
    store: serving.adminStore,
    settingsStore: serving.settingsStore,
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
    console.error("Dashboard de métricas habilitado en /dashboard (login en /dashboard/login).");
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

  const logoMessage = loadBrandLogo();
  if (logoMessage) console.error(logoMessage);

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

  // El cliente de /mcp (instancia única) se crea si hay PROACTIVANET_TOKEN, o si no hay nada más
  // que servir (y entonces falla indicando que falta el token). Sin token se omite, y /mcp no
  // existe, cuando PROACTIVANET_INSTANCES ya define instancias o cuando el panel (ADMIN_USER/
  // ADMIN_PASSWORD, solo http) permite darlas de alta después desde /admin.
  const tokenPresent = Boolean(process.env.PROACTIVANET_TOKEN?.trim());
  const adminEnabledHttp = transportMode === "http" && loadAdminAuth(process.env) !== null;
  if (tokenPresent || (instanceIds.length === 0 && !adminEnabledHttp)) {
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
      console.error(`Caché de consultas GET activada: operativo ${t.operativo} s, inventario ${t.inventario} s, catálogo ${t.catalogo} s, histórico ${t.historico} s${extra ? ` (ajustes: ${extra})` : ""}; máx. ${responseCache.maxEntries} entradas.`);
    }
  }

  // Métricas: carga el histórico (METRICS_LOG_PATH) antes de atender llamadas. No lanza.
  const metrics = await initMetrics(process.env);
  console.error(
    `Métricas: ${metrics.loaded} eventos cargados; fichero ${metrics.logPath ?? "(solo memoria)"}; ` +
      `hasta ${metrics.capacity.capacity} en memoria (${metrics.capacity.detail}).`,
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
  const settingsStore = await SettingsStore.load(process.env);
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
      if (entry.mcpAuthToken) secrets.push(entry.mcpAuthToken);
    } catch (err) {
      const message = err instanceof Error ? err.message : "error desconocido";
      console.error(`No se pudo cargar la instancia guardada por el panel "${entry.id}": ${message}`);
    }
  }
  if (adminAuth !== null) {
    console.error("Panel de administración habilitado en /admin (Basic Auth + solo accesible desde la red local).");
  }

  // Lanza si algún MCP_AUTH_TOKEN es demasiado corto: mejor no arrancar que arrancar con un token débil.
  // El tercer argumento consulta en vivo el token que el panel haya generado para una instancia
  // (ver src/admin/admin.ts): si existe, manda sobre las variables de entorno para esa ruta, y una
  // rotación desde /admin se nota en la siguiente petición, sin reiniciar.
  const mcpAuth = McpAuth.load(process.env, instances.keys(), (id) =>
    envInstanceIds.has(id) ? undefined : panelMcpAuthDigest(adminStore.get(id)),
  );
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
      // Usuario = id de la instancia, contraseña = su token MCP; la sesión cae si se rota el token.
      instanceLogin: {
        verify: (id, password) => instances.has(id) && mcpAuth.verifyInstanceLogin(id, password),
        tag: (id) => (instances.has(id) ? mcpAuth.instanceCredentialTag(id) : undefined),
      },
    });
    console.error(`OAuth habilitado (issuer ${oauthConfig.issuer}, usuario "${oauthConfig.user}"): conectores personalizados de Claude con login.`);
  }

  await startHttp({ legacyClient, instances, secrets, envInstanceIds, adminStore, settingsStore, adminAuth, mcpAuth, oauth });
}

main().catch((err: unknown) => {
  const message = err instanceof Error ? err.message : "Error desconocido.";
  console.error(`No se pudo arrancar el servidor MCP de Proactivanet: ${message}`);
  process.exit(1);
});
