/**
 * Panel web para dar de alta, editar o borrar instancias de Proactivanet en caliente (sin
 * reiniciar el proceso), en /admin (mismo puerto que /mcp y /dashboard, solo modo HTTP).
 *
 * Doble barrera de acceso, las dos necesarias:
 * 1. Red local únicamente: cualquier IP que no sea privada/loopback recibe 403, ANTES de mirar
 *    credenciales. Ver src/admin/private-network.ts y su aviso sobre X-Forwarded-For.
 * 2. Apagado por defecto: si ADMIN_USER y ADMIN_PASSWORD no están AMBAS definidas, /admin*
 *    responde 404 (no revela que existe), igual que el dashboard de métricas.
 * Con ambas definidas, además exige HTTP Basic Auth (comparación con timingSafeEqual).
 *
 * Las instancias dadas de alta aquí se guardan en disco (ver src/admin/store.ts) y se aplican
 * de inmediato al Map de clientes en memoria que usa el enrutado de /mcp/<id> en src/server.ts
 * (se le pasa la MISMA instancia de Map, por referencia, así que una alta/baja aquí es visible
 * en la siguiente petición a /mcp/<id> sin reiniciar). El token nunca se devuelve en las
 * respuestas de la API una vez guardado (solo "token: true/false").
 */

import { createHash, timingSafeEqual } from "node:crypto";
import type { IncomingMessage, ServerResponse } from "node:http";
import { withBrand } from "../ui/brand.js";

import { buildClientForInstance, validateInstanceId, type InstanceConfig } from "../client/instances.js";
import { ProactivanetClientError } from "../client/errors.js";
import type { ProactivanetClient } from "../client/proactivanet-client.js";
import { isPrivateNetworkAddress } from "./private-network.js";
import { InstanceStore, type StoredInstance } from "./store.js";
import { ADMIN_HTML } from "./admin-page.js";

const ADMIN_PREFIX = "/admin";

export interface AdminAuth {
  readonly userDigest: Buffer;
  readonly passwordDigest: Buffer;
}

export function loadAdminAuth(env: Readonly<Record<string, string | undefined>>): AdminAuth | null {
  const user = env.ADMIN_USER;
  const password = env.ADMIN_PASSWORD;
  if (!user || !password) return null;
  return { userDigest: sha256(user), passwordDigest: sha256(password) };
}

function sha256(value: string): Buffer {
  return createHash("sha256").update(value, "utf8").digest();
}

function isAuthorized(header: string | undefined, auth: AdminAuth): boolean {
  if (header === undefined || !/^basic\s+/i.test(header)) return false;
  const decoded = Buffer.from(header.replace(/^basic\s+/i, "").trim(), "base64").toString("utf8");
  const separator = decoded.indexOf(":");
  if (separator < 0) return false;
  const userOk = timingSafeEqual(sha256(decoded.slice(0, separator)), auth.userDigest);
  const passwordOk = timingSafeEqual(sha256(decoded.slice(separator + 1)), auth.passwordDigest);
  return userOk && passwordOk;
}

/** Contexto compartido con src/server.ts: el Map de clientes vivo y cómo registrar secretos nuevos. */
export interface AdminContext {
  readonly store: InstanceStore;
  /** Map EN VIVO usado por el enrutado de /mcp/<id>: mutarlo aquí se refleja de inmediato. */
  readonly liveInstances: Map<string, ProactivanetClient>;
  /** Ids definidos por PROACTIVANET_INSTANCES (entorno): no editables/borrables desde el panel. */
  readonly envInstanceIds: ReadonlySet<string>;
  /** Registra un token para que se redacte en cualquier error futuro. */
  addSecret(secret: string): void;
  readonly fallbackEnv: Readonly<Record<string, string | undefined>>;
}

const COMMON_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "Cache-Control": "no-store",
};

const PAGE_CSP =
  "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'self'; " +
  "base-uri 'none'; form-action 'none'; frame-ancestors 'none'";

function sendJson(res: ServerResponse, status: number, body: unknown): void {
  res
    .writeHead(status, { ...COMMON_HEADERS, "Content-Type": "application/json; charset=utf-8" })
    .end(JSON.stringify(body));
}

function sendHtml(res: ServerResponse): void {
  res
    .writeHead(200, {
      ...COMMON_HEADERS,
      "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy": PAGE_CSP,
      "X-Frame-Options": "DENY",
    })
    .end(withBrand(ADMIN_HTML));
}

function sendNotFound(res: ServerResponse): void {
  res.writeHead(404).end();
}

function toPublicView(id: string, config: InstanceConfig, source: "env" | "panel", updatedAt?: number) {
  return {
    id,
    source,
    host: config.host ?? null,
    basePath: config.basePath ?? null,
    scheme: config.scheme ?? null,
    tokenPrefix: config.tokenPrefix ?? null,
    acceptLanguage: config.acceptLanguage ?? null,
    hasToken: Boolean(config.token),
    editable: source === "panel",
    updatedAt: updatedAt ?? null,
  };
}

async function readJsonBody(req: IncomingMessage, maxBytes = 65536): Promise<unknown> {
  const chunks: Buffer[] = [];
  let total = 0;
  for await (const chunk of req as AsyncIterable<Buffer>) {
    total += chunk.length;
    if (total > maxBytes) throw new Error("Cuerpo de la petición demasiado grande.");
    chunks.push(chunk);
  }
  const text = Buffer.concat(chunks).toString("utf8");
  if (text.trim() === "") return {};
  return JSON.parse(text) as unknown;
}

/** Comprobación de CSRF básica: exige JSON (bloquea <form> clásicos) y que Origin, si llega, coincida con Host. */
function rejectsCrossOrigin(req: IncomingMessage): string | null {
  const contentType = req.headers["content-type"] ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return "Se espera Content-Type: application/json.";
  }
  const origin = req.headers.origin;
  const host = req.headers.host;
  if (typeof origin === "string" && typeof host === "string") {
    try {
      if (new URL(origin).host !== host) return "Origin no coincide con el host de la petición.";
    } catch {
      return "Origin no válido.";
    }
  }
  return null;
}

function stringField(body: Record<string, unknown>, name: string): string | undefined {
  const value = body[name];
  if (value === undefined || value === null) return undefined;
  if (typeof value !== "string") throw new ProactivanetClientError(`El campo "${name}" debe ser un texto.`);
  return value;
}

async function handleListInstances(res: ServerResponse, ctx: AdminContext): Promise<void> {
  const panelInstances = ctx.store.list().map((entry) => toPublicView(entry.id, entry, "panel", entry.updatedAt));
  const envInstances = [...ctx.envInstanceIds].map((id) =>
    toPublicView(id, { token: "x" }, "env"),
  );
  sendJson(res, 200, { instances: [...envInstances, ...panelInstances] });
}

async function handleUpsertInstance(req: IncomingMessage, res: ServerResponse, ctx: AdminContext): Promise<void> {
  const csrf = rejectsCrossOrigin(req);
  if (csrf) {
    sendJson(res, 415, { error: csrf });
    return;
  }
  let raw: unknown;
  try {
    raw = await readJsonBody(req);
  } catch (err) {
    sendJson(res, 400, { error: err instanceof Error ? err.message : "JSON inválido." });
    return;
  }
  if (raw === null || typeof raw !== "object") {
    sendJson(res, 400, { error: "Cuerpo inválido: se espera un objeto JSON." });
    return;
  }
  const body = raw as Record<string, unknown>;

  try {
    const idRaw = stringField(body, "id");
    if (!idRaw) throw new ProactivanetClientError('Falta "id".');
    const id = idRaw.trim().toLowerCase();
    validateInstanceId(id);
    if (ctx.envInstanceIds.has(id)) {
      throw new ProactivanetClientError(
        `La instancia "${id}" está definida por PROACTIVANET_INSTANCES (variables de entorno); no se puede editar desde aquí.`,
      );
    }

    const existing = ctx.store.get(id);
    const tokenField = stringField(body, "token");
    const token = tokenField !== undefined && tokenField.trim() !== "" ? tokenField.trim() : existing?.token;
    if (!token) {
      throw new ProactivanetClientError('Falta "token" (obligatorio al dar de alta una instancia nueva).');
    }

    const config: InstanceConfig = {
      token,
      host: stringField(body, "host"),
      basePath: stringField(body, "basePath"),
      scheme: stringField(body, "scheme"),
      tokenPrefix: stringField(body, "tokenPrefix"),
      acceptLanguage: stringField(body, "acceptLanguage"),
    };

    // Lanza ProactivanetClientError si la configuración (host/scheme/basePath/...) no es válida.
    const client = buildClientForInstance(id, config, ctx.fallbackEnv);

    const entry: StoredInstance = { id, ...config, updatedAt: Date.now() };
    await ctx.store.upsert(entry);
    ctx.liveInstances.set(id, client);
    ctx.addSecret(token);

    sendJson(res, existing ? 200 : 201, { instance: toPublicView(id, config, "panel", entry.updatedAt) });
  } catch (err) {
    if (err instanceof ProactivanetClientError) {
      sendJson(res, 400, { error: err.message });
      return;
    }
    throw err;
  }
}

async function handleDeleteInstance(req: IncomingMessage, res: ServerResponse, ctx: AdminContext, id: string): Promise<void> {
  const csrf = rejectsCrossOrigin(req);
  if (csrf) {
    sendJson(res, 415, { error: csrf });
    return;
  }
  if (ctx.envInstanceIds.has(id)) {
    sendJson(res, 400, {
      error: `La instancia "${id}" está definida por PROACTIVANET_INSTANCES (variables de entorno); no se puede borrar desde aquí.`,
    });
    return;
  }
  const removed = await ctx.store.remove(id);
  if (!removed) {
    sendNotFound(res);
    return;
  }
  ctx.liveInstances.delete(id);
  sendJson(res, 200, { removed: id });
}

/**
 * Atiende las rutas /admin*. Devuelve false si la ruta no es del panel (el llamador sigue con su
 * enrutado normal) y true si la petición ya fue respondida.
 */
export function handleAdminRequest(
  req: IncomingMessage,
  res: ServerResponse,
  url: URL,
  clientIp: string | null,
  auth: AdminAuth | null,
  ctx: AdminContext,
): boolean | Promise<boolean> {
  if (url.pathname !== ADMIN_PREFIX && !url.pathname.startsWith(`${ADMIN_PREFIX}/`)) {
    return false;
  }
  if (auth === null) {
    sendNotFound(res);
    return true;
  }
  // Barrera de red ANTES que las credenciales: nunca se procesa esta ruta si la IP no es local.
  if (clientIp === null || !isPrivateNetworkAddress(clientIp)) {
    sendJson(res, 403, { error: "El panel de administración solo es accesible desde la red local." });
    return true;
  }
  if (!isAuthorized(req.headers.authorization, auth)) {
    res
      .writeHead(401, {
        ...COMMON_HEADERS,
        "WWW-Authenticate": 'Basic realm="mcp-proactivanet admin", charset="UTF-8"',
        "Content-Type": "text/plain; charset=utf-8",
      })
      .end("Se requiere autenticación.\n");
    return true;
  }

  if (url.pathname === ADMIN_PREFIX || url.pathname === `${ADMIN_PREFIX}/`) {
    if (req.method !== "GET") {
      res.writeHead(405, { ...COMMON_HEADERS, Allow: "GET" }).end();
      return true;
    }
    sendHtml(res);
    return true;
  }

  if (url.pathname === `${ADMIN_PREFIX}/api/instances`) {
    if (req.method === "GET") return handleListInstances(res, ctx).then(() => true);
    if (req.method === "POST") return handleUpsertInstance(req, res, ctx).then(() => true);
    res.writeHead(405, { ...COMMON_HEADERS, Allow: "GET, POST" }).end();
    return true;
  }

  const deleteMatch = /^\/admin\/api\/instances\/([^/]+)$/.exec(url.pathname);
  if (deleteMatch?.[1] && req.method === "DELETE") {
    return handleDeleteInstance(req, res, ctx, decodeURIComponent(deleteMatch[1]).toLowerCase()).then(() => true);
  }

  sendNotFound(res);
  return true;
}
