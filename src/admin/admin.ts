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
 *
 * También puede enviar por correo la configuración de conexión de una instancia (URL + token
 * Bearer, o enlace de inicio de sesión OAuth), a través de un relay SMTP interno (ver
 * src/mail/smtp.ts y src/mail/connection-email.ts). La configuración de ese relay (host, puerto,
 * STARTTLS, TLS inseguro, remitente) se edita también desde el panel (ver src/admin/settings-store.ts)
 * sin tocar el .env ni reiniciar el proceso; si no se ha guardado nada ahí, se cae a
 * SMTP_RELAY_HOST/SMTP_RELAY_PORT/SMTP_RELAY_STARTTLS/SMTP_RELAY_TLS_INSECURE/SMTP_FROM_ADDRESS
 * (variables de entorno), para no romper instalaciones existentes. Si ninguna de las dos está
 * configurada, esa función queda apagada (el resto del panel sigue funcionando igual).
 */

import { createHash, timingSafeEqual } from "node:crypto";
import type { IncomingMessage, ServerResponse } from "node:http";
import { withBrand } from "../ui/brand.js";

import { buildClientForInstance, validateInstanceId, type InstanceConfig } from "../client/instances.js";
import { ProactivanetClientError } from "../client/errors.js";
import type { ProactivanetClient } from "../client/proactivanet-client.js";
import { generateInstanceMcpAuthToken, instanceAuthVar, panelMcpAuthDigest } from "../auth/mcp-auth.js";
import { buildConnectionEmail } from "../mail/connection-email.js";
import { sendMail, SmtpError, type SmtpRelayConfig } from "../mail/smtp.js";
import { isPrivateNetworkAddress } from "./private-network.js";
import { InstanceStore, type StoredInstance } from "./store.js";
import { SettingsStore } from "./settings-store.js";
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
  readonly settingsStore: SettingsStore;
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

function toPublicView(
  id: string,
  config: InstanceConfig,
  source: "env" | "panel",
  canSendToken: boolean,
  updatedAt?: number,
) {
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
    /** Si hay un token Bearer de MCP (no el de Proactivanet) que se pueda enviar por correo y que /mcp/<id> acepte. */
    canSendToken,
    /**
     * Si la instancia tiene su propio token de acceso MCP generado por el panel. null = no
     * aplica (instancias de entorno: ese token se gestiona por PROACTIVANET_<ID>_MCP_AUTH_TOKEN).
     */
    hasMcpAuthToken: source === "panel" ? panelMcpAuthDigest(config) !== undefined : null,
    /** Si el panel puede volver a mostrar ese token (los antiguos solo guardaban su hash). */
    mcpAuthTokenViewable: source === "panel" ? Boolean(config.mcpAuthToken) : false,
  };
}

/** Primer token de una lista separada por comas (MCP_AUTH_TOKEN admite varios), o null si vacío. */
function firstToken(raw: string | undefined): string | null {
  const first = raw
    ?.split(",")
    .map((t) => t.trim())
    .find((t) => t !== "");
  return first ?? null;
}

/** Token Bearer de entorno para /mcp/<id>: el propio si existe, si no el genérico. */
function envBearerTokenFor(id: string, env: Readonly<Record<string, string | undefined>>): string | null {
  return firstToken(env[instanceAuthVar(id)]) ?? firstToken(env.MCP_AUTH_TOKEN);
}

/**
 * Token Bearer que /mcp/<id> acepta de verdad, o null si no se conoce en claro. Debe seguir la
 * misma precedencia que McpAuth: si el panel generó un token para la instancia, ese manda y los
 * de entorno dejan de valer; si solo queda su hash (formato antiguo), no hay nada que enviar.
 */
function mcpBearerTokenFor(id: string, ctx: AdminContext): string | null {
  const entry = ctx.envInstanceIds.has(id) ? undefined : ctx.store.get(id);
  if (entry?.mcpAuthToken) return entry.mcpAuthToken;
  if (panelMcpAuthDigest(entry) !== undefined) return null;
  return envBearerTokenFor(id, ctx.fallbackEnv);
}

/**
 * Contraseña del login de la instancia (OAuth y dashboard): su token MCP propio, nunca el global.
 * Misma regla que McpAuth.verifyInstanceLogin; null si no se conoce en claro.
 */
function instanceLoginPasswordFor(id: string, ctx: AdminContext): string | null {
  const entry = ctx.envInstanceIds.has(id) ? undefined : ctx.store.get(id);
  if (entry?.mcpAuthToken) return entry.mcpAuthToken;
  if (panelMcpAuthDigest(entry) !== undefined) return null;
  return firstToken(ctx.fallbackEnv[instanceAuthVar(id)]);
}

function dashboardEnabled(env: Readonly<Record<string, string | undefined>>): boolean {
  return Boolean(env.DASHBOARD_USER && env.DASHBOARD_PASSWORD);
}

function oauthUserFrom(env: Readonly<Record<string, string | undefined>>): string | null {
  const issuer = env.OAUTH_ISSUER?.trim();
  const user = env.OAUTH_USER?.trim();
  const password = env.OAUTH_PASSWORD?.trim();
  return issuer && user && password ? user : null;
}

function smtpConfigFromEnv(env: Readonly<Record<string, string | undefined>>): SmtpRelayConfig | null {
  const host = env.SMTP_RELAY_HOST?.trim();
  const from = env.SMTP_FROM_ADDRESS?.trim();
  if (!host || !from) return null;
  const port = Number(env.SMTP_RELAY_PORT?.trim() || "25");
  const starttls = (env.SMTP_RELAY_STARTTLS?.trim() || "true").toLowerCase() !== "false";
  const insecure = (env.SMTP_RELAY_TLS_INSECURE?.trim() || "true").toLowerCase() !== "false";
  return { host, port: Number.isFinite(port) && port > 0 ? port : 25, starttls, rejectUnauthorized: !insecure };
}

function smtpFromAddress(env: Readonly<Record<string, string | undefined>>): string {
  return env.SMTP_FROM_ADDRESS?.trim() ?? "";
}

/** Lo guardado desde el panel manda; si no hay nada ahí, cae a las variables de entorno. */
function smtpConfigFor(ctx: AdminContext): SmtpRelayConfig | null {
  const stored = ctx.settingsStore.getSmtp();
  if (stored) {
    return { host: stored.host, port: stored.port, starttls: stored.starttls, rejectUnauthorized: !stored.insecureTls };
  }
  return smtpConfigFromEnv(ctx.fallbackEnv);
}

function smtpFromAddressFor(ctx: AdminContext): string {
  const stored = ctx.settingsStore.getSmtp();
  return stored ? stored.fromAddress : smtpFromAddress(ctx.fallbackEnv);
}

const SMTP_HOST_PATTERN = /^[a-zA-Z0-9.-]+$/;

function isValidSmtpHost(value: string): boolean {
  return value.length > 0 && value.length <= 255 && SMTP_HOST_PATTERN.test(value);
}

function boolField(body: Record<string, unknown>, name: string, fallback: boolean): boolean {
  const value = body[name];
  if (value === undefined || value === null) return fallback;
  if (typeof value !== "boolean") throw new ProactivanetClientError(`El campo "${name}" debe ser verdadero/falso.`);
  return value;
}

/** Vista pública de la config SMTP efectiva: no hay nada secreto que redactar (el relay no usa usuario/contraseña). */
function smtpSettingsView(ctx: AdminContext): Record<string, unknown> {
  const stored = ctx.settingsStore.getSmtp();
  if (stored) {
    return {
      source: "panel",
      host: stored.host,
      port: stored.port,
      starttls: stored.starttls,
      insecureTls: stored.insecureTls,
      fromAddress: stored.fromAddress,
      updatedAt: stored.updatedAt,
    };
  }
  const envConfig = smtpConfigFromEnv(ctx.fallbackEnv);
  if (envConfig) {
    return {
      source: "env",
      host: envConfig.host,
      port: envConfig.port,
      starttls: envConfig.starttls,
      insecureTls: !envConfig.rejectUnauthorized,
      fromAddress: smtpFromAddress(ctx.fallbackEnv),
      updatedAt: null,
    };
  }
  return { source: "none" };
}

async function handleGetSmtpSettings(res: ServerResponse, ctx: AdminContext): Promise<void> {
  sendJson(res, 200, smtpSettingsView(ctx));
}

/** Body: { host, port?, starttls?, insecureTls?, fromAddress }. Guarda y pasa a mandar de inmediato (sin reiniciar). */
async function handleUpsertSmtpSettings(req: IncomingMessage, res: ServerResponse, ctx: AdminContext): Promise<void> {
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
    const host = stringField(body, "host")?.trim();
    if (!host || !isValidSmtpHost(host)) {
      throw new ProactivanetClientError('El campo "host" debe ser un nombre de host o IP válido.');
    }
    const portRaw = body.port;
    const port = portRaw === undefined || portRaw === null || portRaw === "" ? 25 : Number(portRaw);
    if (!Number.isFinite(port) || port < 1 || port > 65535) {
      throw new ProactivanetClientError('El campo "port" debe ser un número entre 1 y 65535.');
    }
    const fromAddress = stringField(body, "fromAddress")?.trim();
    if (!fromAddress || !isValidEmail(fromAddress)) {
      throw new ProactivanetClientError('El campo "fromAddress" no parece una dirección de correo válida.');
    }
    const starttls = boolField(body, "starttls", true);
    const insecureTls = boolField(body, "insecureTls", true);

    await ctx.settingsStore.setSmtp({ host, port: Math.trunc(port), starttls, insecureTls, fromAddress });
    sendJson(res, 200, smtpSettingsView(ctx));
  } catch (err) {
    if (err instanceof ProactivanetClientError) {
      sendJson(res, 400, { error: err.message });
      return;
    }
    throw err;
  }
}

/** Quita el ajuste guardado: vuelve a mandar lo que haya en variables de entorno (o nada, si tampoco las hay). */
async function handleDeleteSmtpSettings(req: IncomingMessage, res: ServerResponse, ctx: AdminContext): Promise<void> {
  const csrf = rejectsCrossOrigin(req);
  if (csrf) {
    sendJson(res, 415, { error: csrf });
    return;
  }
  await ctx.settingsStore.clearSmtp();
  sendJson(res, 200, smtpSettingsView(ctx));
}

/** Esquema+host público de ESTE servidor MCP (no el de Proactivanet), sin barra final. */
function publicBaseUrl(req: IncomingMessage, env: Readonly<Record<string, string | undefined>>): string {
  const issuer = env.OAUTH_ISSUER?.trim();
  if (issuer) return issuer.replace(/\/+$/, "");
  const forwardedProto = req.headers["x-forwarded-proto"];
  const protoHeader = Array.isArray(forwardedProto) ? forwardedProto[0] : forwardedProto;
  const proto = protoHeader?.split(",")[0]?.trim() || "http";
  const host = req.headers.host ?? "localhost";
  return `${proto}://${host}`;
}

const EMAIL_PATTERN = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value);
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
  const env = ctx.fallbackEnv;
  const panelInstances = ctx.store
    .list()
    .map((entry) => toPublicView(entry.id, entry, "panel", mcpBearerTokenFor(entry.id, ctx) !== null, entry.updatedAt));
  const envInstances = [...ctx.envInstanceIds].map((id) =>
    toPublicView(id, { token: "x" }, "env", mcpBearerTokenFor(id, ctx) !== null),
  );
  sendJson(res, 200, {
    instances: [...envInstances, ...panelInstances],
    // Capacidades del envío por correo (ver handleSendEmail): el panel las usa para mostrar u
    // ocultar el botón sin tener que adivinar qué hay configurado en el servidor.
    email: { smtpConfigured: smtpConfigFor(ctx) !== null, oauthAvailable: oauthUserFrom(env) !== null },
  });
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

    // Instancia nueva: el panel genera por su cuenta el token de acceso MCP (Bearer) de /mcp/<id>,
    // nunca a mano. Una edición conserva el que ya hubiera (se rota aparte, con /mcp-token).
    const generatedMcpAuthToken = existing ? undefined : generateInstanceMcpAuthToken();

    const config: InstanceConfig = {
      token,
      host: stringField(body, "host"),
      basePath: stringField(body, "basePath"),
      scheme: stringField(body, "scheme"),
      tokenPrefix: stringField(body, "tokenPrefix"),
      acceptLanguage: stringField(body, "acceptLanguage"),
      mcpAuthToken: generatedMcpAuthToken ?? existing?.mcpAuthToken,
      mcpAuthTokenHash: generatedMcpAuthToken ? undefined : existing?.mcpAuthTokenHash,
    };

    // Lanza ProactivanetClientError si la configuración (host/scheme/basePath/...) no es válida.
    const client = buildClientForInstance(id, config, ctx.fallbackEnv);

    const entry: StoredInstance = { id, ...config, updatedAt: Date.now() };
    await ctx.store.upsert(entry);
    ctx.liveInstances.set(id, client);
    ctx.addSecret(token);
    if (generatedMcpAuthToken) ctx.addSecret(generatedMcpAuthToken);

    sendJson(res, existing ? 200 : 201, {
      instance: toPublicView(id, config, "panel", mcpBearerTokenFor(id, ctx) !== null, entry.updatedAt),
      // Solo al dar de alta, para mostrarlo en ese momento; después se puede pedir con GET /mcp-token.
      mcpAuthToken: generatedMcpAuthToken,
    });
  } catch (err) {
    if (err instanceof ProactivanetClientError) {
      sendJson(res, 400, { error: err.message });
      return;
    }
    throw err;
  }
}

/**
 * Genera un nuevo token de acceso MCP (Bearer) para /mcp/<id> y lo sustituye de inmediato (sin
 * reiniciar): el anterior deja de valer en la siguiente petición. No toca el token de Proactivanet.
 */
async function handleRotateMcpAuthToken(req: IncomingMessage, res: ServerResponse, ctx: AdminContext, id: string): Promise<void> {
  const csrf = rejectsCrossOrigin(req);
  if (csrf) {
    sendJson(res, 415, { error: csrf });
    return;
  }
  if (ctx.envInstanceIds.has(id)) {
    sendJson(res, 400, {
      error: `La instancia "${id}" está definida por PROACTIVANET_INSTANCES; su acceso MCP se gestiona con ${instanceAuthVar(id)} (variables de entorno), no desde aquí.`,
    });
    return;
  }
  const existing = ctx.store.get(id);
  if (!existing) {
    sendNotFound(res);
    return;
  }

  const mcpAuthToken = generateInstanceMcpAuthToken();
  const entry: StoredInstance = { ...existing, mcpAuthToken, mcpAuthTokenHash: undefined, updatedAt: Date.now() };
  await ctx.store.upsert(entry);
  ctx.addSecret(mcpAuthToken);

  sendJson(res, 200, {
    mcpAuthToken,
    instance: toPublicView(id, entry, "panel", mcpBearerTokenFor(id, ctx) !== null, entry.updatedAt),
  });
}

/** Devuelve el token de acceso MCP guardado de una instancia del panel, para volver a copiarlo. */
async function handleGetMcpAuthToken(res: ServerResponse, ctx: AdminContext, id: string): Promise<void> {
  const entry = ctx.envInstanceIds.has(id) ? undefined : ctx.store.get(id);
  if (!entry) {
    sendNotFound(res);
    return;
  }
  if (!entry.mcpAuthToken) {
    sendJson(res, 409, {
      error: `La instancia "${id}" no tiene un token MCP que se pueda mostrar (los antiguos solo guardaban su huella). Rótalo para generar uno nuevo.`,
    });
    return;
  }
  sendJson(res, 200, { mcpAuthToken: entry.mcpAuthToken });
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
 * Envía por correo la configuración de conexión de una instancia (ver src/mail/connection-email.ts
 * para el contenido exacto). Body: { to: string, methods: ("token"|"oauth")[] }.
 * - 400 si el relay no está configurado (SMTP_RELAY_HOST/SMTP_FROM_ADDRESS), si "to" no parece un
 *   correo válido, si "methods" está vacío o no es válido, o si ninguno de los métodos pedidos
 *   tiene algo que mostrar (p. ej. se pide "oauth" pero este servidor no tiene OAuth activo).
 * - 404 si la instancia no existe.
 * - 502 si el relay SMTP rechaza o no responde (SmtpError): el intento falló de verdad, a
 *   diferencia de la alerta del auto-actualizador, aquí SÍ se informa al panel.
 */
async function handleSendEmail(req: IncomingMessage, res: ServerResponse, ctx: AdminContext, id: string): Promise<void> {
  const csrf = rejectsCrossOrigin(req);
  if (csrf) {
    sendJson(res, 415, { error: csrf });
    return;
  }
  const env = ctx.fallbackEnv;
  const smtp = smtpConfigFor(ctx);
  if (!smtp) {
    sendJson(res, 400, {
      error: 'El envío por correo no está configurado en este servidor (ver "Configuración del envío de correo" en el panel).',
    });
    return;
  }
  if (!ctx.envInstanceIds.has(id) && !ctx.store.has(id)) {
    sendNotFound(res);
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

  const to = stringField(body, "to")?.trim();
  if (!to || !isValidEmail(to)) {
    sendJson(res, 400, { error: 'El campo "to" no parece una dirección de correo válida.' });
    return;
  }
  const methodsRaw = body.methods;
  if (!Array.isArray(methodsRaw) || methodsRaw.length === 0 || methodsRaw.some((m) => m !== "token" && m !== "oauth")) {
    sendJson(res, 400, { error: 'El campo "methods" debe ser una lista con "token" y/o "oauth".' });
    return;
  }
  const methods = new Set(methodsRaw as ("token" | "oauth")[]);

  const token = methods.has("token") ? mcpBearerTokenFor(id, ctx) : null;
  // Con OAuth activo, cada instancia con token propio entra con usuario = id y contraseña = token.
  const loginPassword = oauthUserFrom(env) !== null ? instanceLoginPasswordFor(id, ctx) : null;
  const oauthUser = methods.has("oauth") ? (loginPassword !== null ? id : oauthUserFrom(env)) : null;
  if ((methods.has("token") && token === null) && (methods.has("oauth") && oauthUser === null)) {
    sendJson(res, 400, {
      error: "Ninguno de los métodos pedidos está configurado en este servidor (ni token Bearer ni OAuth).",
    });
    return;
  }
  if (methods.size === 1 && methods.has("token") && token === null) {
    sendJson(res, 400, {
      error: ctx.envInstanceIds.has(id)
        ? `La instancia "${id}" no tiene token Bearer configurado (MCP_AUTH_TOKEN/${instanceAuthVar(id)}).`
        : `La instancia "${id}" no tiene un token MCP que se pueda enviar: pulsa "Rotar token MCP" y vuelve a intentarlo.`,
    });
    return;
  }
  if (methods.size === 1 && methods.has("oauth") && oauthUser === null) {
    sendJson(res, 400, { error: "OAuth no está activo en este servidor (OAUTH_ISSUER/OAUTH_USER/OAUTH_PASSWORD)." });
    return;
  }

  const email = buildConnectionEmail({
    instanceId: id,
    baseUrl: publicBaseUrl(req, env),
    token,
    oauthUser,
    oauthPassword: methods.has("oauth") ? loginPassword : null,
    dashboardUrl: loginPassword !== null && dashboardEnabled(env) ? `${publicBaseUrl(req, env)}/dashboard` : null,
    include: { token: methods.has("token"), oauth: methods.has("oauth") },
  });

  try {
    await sendMail(smtp, { from: smtpFromAddressFor(ctx), to: [to], subject: email.subject, text: email.text, html: email.html });
  } catch (err) {
    const message = err instanceof SmtpError ? err.message : "No se pudo enviar el correo.";
    sendJson(res, 502, { error: message });
    return;
  }
  sendJson(res, 200, { sent: true, to });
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

  const mcpTokenMatch = /^\/admin\/api\/instances\/([^/]+)\/mcp-token$/.exec(url.pathname);
  if (mcpTokenMatch?.[1]) {
    const id = decodeURIComponent(mcpTokenMatch[1]).toLowerCase();
    if (req.method === "GET") return handleGetMcpAuthToken(res, ctx, id).then(() => true);
    if (req.method === "POST") return handleRotateMcpAuthToken(req, res, ctx, id).then(() => true);
    res.writeHead(405, { ...COMMON_HEADERS, Allow: "GET, POST" }).end();
    return true;
  }

  if (url.pathname === `${ADMIN_PREFIX}/api/settings/smtp`) {
    if (req.method === "GET") return handleGetSmtpSettings(res, ctx).then(() => true);
    if (req.method === "POST") return handleUpsertSmtpSettings(req, res, ctx).then(() => true);
    if (req.method === "DELETE") return handleDeleteSmtpSettings(req, res, ctx).then(() => true);
    res.writeHead(405, { ...COMMON_HEADERS, Allow: "GET, POST, DELETE" }).end();
    return true;
  }

  const sendEmailMatch = /^\/admin\/api\/instances\/([^/]+)\/send-email$/.exec(url.pathname);
  if (sendEmailMatch?.[1]) {
    if (req.method !== "POST") {
      res.writeHead(405, { ...COMMON_HEADERS, Allow: "POST" }).end();
      return true;
    }
    return handleSendEmail(req, res, ctx, decodeURIComponent(sendEmailMatch[1]).toLowerCase()).then(() => true);
  }

  sendNotFound(res);
  return true;
}
