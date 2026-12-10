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
 *
 * Variables del cliente HTTP (PROACTIVANET_TOKEN, PROACTIVANET_HOST, ...): ver
 * src/client/proactivanet-client.ts. Sin PROACTIVANET_TOKEN el proceso termina al arrancar.
 */

import { readFileSync } from "node:fs";
import { createServer as createHttpServer, type IncomingMessage, type ServerResponse } from "node:http";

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
import { allTools } from "./tools/generated/index.js";
import type { ToolDefinition } from "./tools/types.js";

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

/**
 * Crea un Server MCP con todas las tools de `allTools`.
 * Se usa la clase Server de bajo nivel (en el SDK está marcada como deprecated frente a McpServer)
 * porque McpServer.registerTool exige esquemas zod, y aquí los inputSchema ya son JSON Schema.
 */
export function createMcpServer(client: ProactivanetClient, secrets: readonly string[]): Server {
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

      if (Buffer.isBuffer(data)) {
        return { content: [{ type: "text", text: `Respuesta binaria de ${data.length} bytes (HTTP ${status}); no se muestra.` }] };
      }
      if (data === undefined) {
        return { content: [{ type: "text", text: `Operación completada sin contenido (HTTP ${status}).` }] };
      }
      return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
    } catch (err) {
      return errorResult(describeError(err, secrets));
    }
  });

  return server;
}

async function startStdio(client: ProactivanetClient, secrets: readonly string[]): Promise<void> {
  const server = createMcpServer(client, secrets);
  await server.connect(new StdioServerTransport());
  console.error(`${SERVER_NAME} MCP v${SERVER_VERSION} listo por stdio (${allTools.length} tools).`);
}

function parsePort(raw: string): number {
  const port = Number(raw);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`PORT no es válido: "${raw}".`);
  }
  return port;
}

async function handleHttpRequest(
  req: IncomingMessage,
  res: ServerResponse,
  client: ProactivanetClient,
  secrets: readonly string[],
): Promise<void> {
  const url = new URL(req.url ?? "/", "http://localhost");

  if (url.pathname === "/health" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify({ status: "ok" }));
    return;
  }
  if (url.pathname !== HTTP_PATH) {
    res.writeHead(404).end();
    return;
  }

  // Modo sin estado: cada petición usa su propio Server y transporte.
  const server = createMcpServer(client, secrets);
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
  res.on("close", () => {
    void transport.close();
    void server.close();
  });
  await server.connect(transport);
  await transport.handleRequest(req, res);
}

function startHttp(client: ProactivanetClient, secrets: readonly string[]): Promise<void> {
  const port = parsePort(process.env.PORT?.trim() || "3000");
  const host = process.env.MCP_HOST?.trim() || "127.0.0.1";

  const httpServer = createHttpServer((req, res) => {
    handleHttpRequest(req, res, client, secrets).catch((err: unknown) => {
      console.error(`Error en petición HTTP: ${describeError(err, secrets)}`);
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
      console.error(
        `${SERVER_NAME} MCP v${SERVER_VERSION} escuchando por HTTP en http://${host}:${port}${HTTP_PATH} (${allTools.length} tools).`,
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

  // Lanza ProactivanetClientError si falta PROACTIVANET_TOKEN o la configuración no es válida.
  const client = createProactivanetClient();
  const token = process.env.PROACTIVANET_TOKEN?.trim();
  const secrets = token ? [token] : [];

  if (transportMode === "http") {
    await startHttp(client, secrets);
  } else {
    await startStdio(client, secrets);
  }
}

main().catch((err: unknown) => {
  const message = err instanceof Error ? err.message : "Error desconocido.";
  console.error(`No se pudo arrancar el servidor MCP de Proactivanet: ${message}`);
  process.exit(1);
});
