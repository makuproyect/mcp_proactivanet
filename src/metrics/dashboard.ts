/**
 * Dashboard HTTP de métricas (solo modo HTTP, mismo servidor y puerto que /mcp).
 *
 * Se activa únicamente si DASHBOARD_USER y DASHBOARD_PASSWORD están AMBAS definidas (no vacías).
 * Si falta cualquiera, /dashboard* responde 404 exactamente igual que una ruta inexistente.
 * Si ambas están definidas, se entra por /dashboard/login (formulario + cookie de sesión, con
 * "Cerrar sesión"). Con DASHBOARD_USER/DASHBOARD_PASSWORD se ven todas las instancias; con el id
 * de una instancia y su token MCP, solo esa. También se acepta una cabecera HTTP Basic con las
 * mismas credenciales (scripts), pero ya no se pide: el navegador no la puede olvidar.
 *
 * AVISO: sin TLS delante (proxy inverso, IIS con HTTPS) usuario, contraseña y cookie viajan en claro.
 */

import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import type { IncomingMessage, ServerResponse } from "node:http";
import { withBrand } from "../ui/brand.js";

import { DASHBOARD_HTML, DASHBOARD_LOGIN_HTML } from "./dashboard-page.js";
import { getKnownInstances, getRecentCalls, getRecentErrors, getSlowestCalls, getSummary, getTimeSeries, getTopIps } from "./store.js";
import { getVersionStatus } from "./version-info.js";
import type { ResponseCache } from "../cache/response-cache.js";

const DASHBOARD_PREFIX = "/dashboard";

/** Solo se guardan los digests: las credenciales en claro no se mantienen en memoria. */
export interface DashboardAuth {
  readonly userDigest: Buffer;
  readonly passwordDigest: Buffer;
}

function sha256(value: string): Buffer {
  return createHash("sha256").update(value, "utf8").digest();
}

/** Devuelve la autenticación del dashboard, o null si el dashboard debe quedar deshabilitado. */
export function loadDashboardAuth(env: Readonly<Record<string, string | undefined>>): DashboardAuth | null {
  const user = env.DASHBOARD_USER;
  const password = env.DASHBOARD_PASSWORD;
  if (!user || !password) return null;
  return { userDigest: sha256(user), passwordDigest: sha256(password) };
}

/** Login por instancia: usuario = id, contraseña = su token MCP propio (ver src/auth/mcp-auth.ts). */
export interface DashboardInstanceLogin {
  verify(instanceId: string, password: string): boolean;
  /** Huella actual del token de la instancia (cambia al rotarlo), o undefined si no tiene. */
  tag(instanceId: string): string | undefined;
}

type Scope = "all" | { readonly instance: string };

interface Session {
  readonly scope: Scope;
  /** Huella del token con el que entró una instancia: si se rota, la sesión deja de valer. */
  readonly tag?: string;
  readonly expiresAt: number;
}

const INSTANCE_ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,31}$/;
const SESSION_COOKIE = "mcp_dash";
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;
const MAX_SESSIONS = 10_000;
const LOGIN_MAX_FAILS = 5;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;

/** En memoria (clave = SHA-256 del id de sesión): un reinicio obliga a volver a entrar. */
const sessions = new Map<string, Session>();
const loginFails = new Map<string, { count: number; firstAt: number }>();

/** Comprueba usuario y contraseña. null si no valen. */
function checkCredentials(
  user: string,
  password: string,
  auth: DashboardAuth,
  instanceLogin: DashboardInstanceLogin | null,
): { scope: Scope; tag?: string } | null {
  // Se comparan siempre ambos digests (sin cortocircuito) para no revelar cuál falló.
  const userOk = timingSafeEqual(sha256(user), auth.userDigest);
  const passwordOk = timingSafeEqual(sha256(password), auth.passwordDigest);
  if (userOk && passwordOk) return { scope: "all" };
  const id = user.trim().toLowerCase();
  if (instanceLogin === null || !INSTANCE_ID_PATTERN.test(id) || !instanceLogin.verify(id, password)) return null;
  const tag = instanceLogin.tag(id);
  return tag === undefined ? null : { scope: { instance: id }, tag };
}

function basicScope(header: string | undefined, auth: DashboardAuth, instanceLogin: DashboardInstanceLogin | null): Scope | null {
  if (header === undefined || !/^basic\s+/i.test(header)) return null;
  const decoded = Buffer.from(header.replace(/^basic\s+/i, "").trim(), "base64").toString("utf8");
  const separator = decoded.indexOf(":");
  if (separator < 0) return null;
  return checkCredentials(decoded.slice(0, separator), decoded.slice(separator + 1), auth, instanceLogin)?.scope ?? null;
}

function sessionIdFrom(req: IncomingMessage): string | null {
  const header = req.headers.cookie;
  if (!header) return null;
  for (const part of header.split(";")) {
    const eq = part.indexOf("=");
    if (eq > 0 && part.slice(0, eq).trim() === SESSION_COOKIE) return part.slice(eq + 1).trim() || null;
  }
  return null;
}

function sessionKey(id: string): string {
  return createHash("sha256").update(id, "utf8").digest("hex");
}

function sessionScope(req: IncomingMessage, instanceLogin: DashboardInstanceLogin | null): Scope | null {
  const id = sessionIdFrom(req);
  if (id === null) return null;
  const key = sessionKey(id);
  const session = sessions.get(key);
  if (!session) return null;
  const stillValid =
    session.expiresAt > Date.now() &&
    (session.scope === "all" || (instanceLogin !== null && instanceLogin.tag(session.scope.instance) === session.tag));
  if (!stillValid) {
    sessions.delete(key);
    return null;
  }
  return session.scope;
}

function isHttps(req: IncomingMessage): boolean {
  const proto = req.headers["x-forwarded-proto"];
  const value = Array.isArray(proto) ? proto[0] : proto;
  return value?.split(",")[0]?.trim().toLowerCase() === "https" || Boolean((req.socket as { encrypted?: boolean }).encrypted);
}

function sessionCookie(req: IncomingMessage, value: string, maxAgeSeconds: number): string {
  // Lax y no Strict: así un enlace al dashboard desde el correo llega ya con la sesión abierta.
  return `${SESSION_COOKIE}=${value}; Path=${DASHBOARD_PREFIX}; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSeconds}` +
    (isHttps(req) ? "; Secure" : "");
}

function isLockedOut(ip: string): boolean {
  const entry = loginFails.get(ip);
  if (!entry) return false;
  if (Date.now() - entry.firstAt > LOGIN_WINDOW_MS) {
    loginFails.delete(ip);
    return false;
  }
  return entry.count >= LOGIN_MAX_FAILS;
}

function registerFail(ip: string): void {
  const now = Date.now();
  const entry = loginFails.get(ip);
  if (!entry || now - entry.firstAt > LOGIN_WINDOW_MS) loginFails.set(ip, { count: 1, firstAt: now });
  else entry.count++;
  if (loginFails.size > 10_000) loginFails.clear();
}

function pruneSessions(): void {
  const now = Date.now();
  for (const [key, session] of sessions) if (session.expiresAt <= now) sessions.delete(key);
  if (sessions.size >= MAX_SESSIONS) sessions.clear();
}

/** Si llega Origin, debe ser este mismo host (un formulario de otra web no puede iniciar sesión aquí). */
function sameOriginOrAbsent(req: IncomingMessage): boolean {
  const origin = req.headers.origin;
  if (origin === undefined) return true;
  try {
    return new URL(origin).host === req.headers.host;
  } catch {
    return false;
  }
}

async function readSmallBody(req: IncomingMessage, maxBytes = 4096): Promise<string> {
  const chunks: Buffer[] = [];
  let total = 0;
  for await (const chunk of req as AsyncIterable<Buffer>) {
    total += chunk.length;
    if (total > maxBytes) throw new Error("demasiado grande");
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
}

const COMMON_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "Cache-Control": "no-store",
};

const PAGE_CSP =
  "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; " +
  "img-src 'self' data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";

const LOGIN_CSP =
  "default-src 'none'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'self'; frame-ancestors 'none'";

function sendLoginPage(res: ServerResponse, status: number, error: string | null, extraHeaders: Record<string, string> = {}): void {
  res
    .writeHead(status, {
      ...COMMON_HEADERS,
      // Con no-referrer el navegador envía "Origin: null" en el formulario y sameOriginOrAbsent lo rechaza.
      "Referrer-Policy": "same-origin",
      ...extraHeaders,
      "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy": LOGIN_CSP,
      "X-Frame-Options": "DENY",
    })
    .end(withBrand(DASHBOARD_LOGIN_HTML.replace("<!--ERROR-->", error ? `<p class="error" role="alert">${error}</p>` : "")));
}

function redirect(res: ServerResponse, location: string, extraHeaders: Record<string, string> = {}): void {
  res.writeHead(303, { ...COMMON_HEADERS, ...extraHeaders, Location: location }).end();
}

/** POST /dashboard/login: formulario usuario/contraseña. Los mensajes de error son fijos (sin datos del usuario). */
async function handleLogin(
  req: IncomingMessage,
  res: ServerResponse,
  auth: DashboardAuth,
  instanceLogin: DashboardInstanceLogin | null,
  clientIp: string | null,
): Promise<void> {
  if (!sameOriginOrAbsent(req)) {
    sendLoginPage(res, 403, "Origen no permitido.");
    return;
  }
  const ip = clientIp ?? "desconocida";
  if (isLockedOut(ip)) {
    sendLoginPage(res, 429, "Demasiados intentos fallidos. Espera 15 minutos.");
    return;
  }
  let form: URLSearchParams;
  try {
    form = new URLSearchParams(await readSmallBody(req));
  } catch {
    sendLoginPage(res, 400, "Petición no válida.");
    return;
  }
  const result = checkCredentials(form.get("username") ?? "", form.get("password") ?? "", auth, instanceLogin);
  if (result === null) {
    registerFail(ip);
    sendLoginPage(res, 401, "Usuario o contraseña incorrectos.");
    return;
  }
  loginFails.delete(ip);
  pruneSessions();
  const id = randomBytes(32).toString("base64url");
  sessions.set(sessionKey(id), { ...result, expiresAt: Date.now() + SESSION_TTL_MS });
  redirect(res, DASHBOARD_PREFIX, { "Set-Cookie": sessionCookie(req, id, SESSION_TTL_MS / 1000) });
}

function sendJson(res: ServerResponse, body: unknown): void {
  res
    .writeHead(200, { ...COMMON_HEADERS, "Content-Type": "application/json; charset=utf-8" })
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
    .end(withBrand(DASHBOARD_HTML));
}

/** Misma respuesta que una ruta inexistente del servidor (no revela que el dashboard existe). */
function sendNotFound(res: ServerResponse): void {
  res.writeHead(404).end();
}

/** Filtro "Desde" (epoch ms) del dashboard; undefined si no viene o no es válido. */
function sinceParam(url: URL): number | undefined {
  const raw = url.searchParams.get("since");
  if (raw === null || !/^\d{1,15}$/.test(raw)) return undefined;
  return Number(raw);
}

/**
 * El vaciado de caché es la única acción con efecto del dashboard. Como el navegador reenvía solo
 * el Basic Auth, se exige una cabecera propia (un formulario de otra web no puede ponerla y un
 * fetch de otro origen necesitaría un preflight CORS que no se concede) y, si viene Origin, que
 * sea el mismo host.
 */
function isSafeDashboardAction(req: IncomingMessage): boolean {
  if (req.headers["x-dashboard-action"] !== "clear-cache") return false;
  const origin = req.headers.origin;
  if (origin === undefined) return true;
  try {
    return new URL(origin).host === req.headers.host;
  } catch {
    return false;
  }
}

/** Filtro por instancia del dashboard; undefined = todas. */
function instanceParam(url: URL): string | undefined {
  const raw = url.searchParams.get("instance");
  return raw !== null && /^[A-Za-z0-9_-]{1,40}$/.test(raw) ? raw : undefined;
}

function optionalInt(url: URL, name: string): number | undefined {
  const raw = url.searchParams.get(name);
  if (raw === null || !/^\d{1,6}$/.test(raw)) return undefined;
  return Number(raw);
}

/**
 * Atiende las rutas /dashboard*. Devuelve false si la ruta no es del dashboard (el llamador
 * sigue con su enrutado normal) y true si la petición ya fue respondida.
 */
export function handleDashboardRequest(
  req: IncomingMessage,
  res: ServerResponse,
  url: URL,
  auth: DashboardAuth | null,
  getCache: () => ResponseCache | null = () => null,
  instanceLogin: DashboardInstanceLogin | null = null,
  clientIp: string | null = null,
): boolean {
  if (url.pathname !== DASHBOARD_PREFIX && !url.pathname.startsWith(`${DASHBOARD_PREFIX}/`)) {
    return false;
  }
  if (auth === null) {
    sendNotFound(res);
    return true;
  }
  if (url.pathname === `${DASHBOARD_PREFIX}/login`) {
    if (req.method === "GET") {
      if (sessionScope(req, instanceLogin) !== null) redirect(res, DASHBOARD_PREFIX);
      else sendLoginPage(res, 200, null);
      return true;
    }
    if (req.method === "POST") {
      handleLogin(req, res, auth, instanceLogin, clientIp).catch(() => {
        if (!res.headersSent) sendLoginPage(res, 500, "Error interno.");
      });
      return true;
    }
    res.writeHead(405, { ...COMMON_HEADERS, Allow: "GET, POST" }).end();
    return true;
  }
  if (url.pathname === `${DASHBOARD_PREFIX}/logout`) {
    // Cabecera propia: un enlace o formulario de otra web no puede cerrar la sesión de nadie.
    if (req.method !== "POST" || req.headers["x-dashboard-action"] !== "logout" || !sameOriginOrAbsent(req)) {
      res.writeHead(403, COMMON_HEADERS).end();
      return true;
    }
    const id = sessionIdFrom(req);
    if (id !== null) sessions.delete(sessionKey(id));
    res.writeHead(204, { ...COMMON_HEADERS, "Set-Cookie": sessionCookie(req, "", 0) }).end();
    return true;
  }

  const scope = sessionScope(req, instanceLogin) ?? basicScope(req.headers.authorization, auth, instanceLogin);
  if (scope === null) {
    if (req.method === "GET" && (url.pathname === DASHBOARD_PREFIX || url.pathname === `${DASHBOARD_PREFIX}/`)) {
      redirect(res, `${DASHBOARD_PREFIX}/login`);
      return true;
    }
    // Sin WWW-Authenticate: el navegador no debe sacar su ventana de login (no se podría cerrar sesión).
    res.writeHead(401, { ...COMMON_HEADERS, "Content-Type": "application/json; charset=utf-8" }).end('{"error":"login"}');
    return true;
  }
  if (req.method === "POST" && url.pathname === `${DASHBOARD_PREFIX}/api/cache/clear`) {
    const cache = getCache();
    // Vaciar la caché afecta a todas las instancias: solo con las credenciales generales.
    if (scope !== "all" || !isSafeDashboardAction(req)) {
      res.writeHead(403, COMMON_HEADERS).end();
      return true;
    }
    sendJson(res, { removed: cache ? cache.clear() : 0 });
    return true;
  }
  if (req.method !== "GET") {
    res.writeHead(405, { ...COMMON_HEADERS, Allow: "GET" }).end();
    return true;
  }
  const since = sinceParam(url);
  // Con credenciales de una instancia, el filtro es siempre esa instancia, pida lo que pida.
  const instance = scope === "all" ? instanceParam(url) : scope.instance;

  switch (url.pathname) {
    case DASHBOARD_PREFIX:
    case `${DASHBOARD_PREFIX}/`:
      sendHtml(res);
      return true;
    case `${DASHBOARD_PREFIX}/api/summary`:
      sendJson(res, {
        ...getSummary(since, instance),
        instances: scope === "all" ? getKnownInstances() : [scope.instance],
        scope: scope === "all" ? null : scope.instance,
      });
      return true;
    case `${DASHBOARD_PREFIX}/api/timeseries`:
      sendJson(res, getTimeSeries(optionalInt(url, "bucket"), optionalInt(url, "window"), Date.now(), instance));
      return true;
    case `${DASHBOARD_PREFIX}/api/slowest`:
      sendJson(res, getSlowestCalls(optionalInt(url, "limit"), since, instance));
      return true;
    case `${DASHBOARD_PREFIX}/api/errors`:
      sendJson(res, getRecentErrors(optionalInt(url, "limit"), since, instance));
      return true;
    case `${DASHBOARD_PREFIX}/api/ips`:
      sendJson(res, getTopIps(optionalInt(url, "limit"), since, instance));
      return true;
    case `${DASHBOARD_PREFIX}/api/calls`:
      sendJson(res, getRecentCalls(optionalInt(url, "limit"), since, url.searchParams.get("errors") === "1", instance));
      return true;
    case `${DASHBOARD_PREFIX}/api/version`:
      getVersionStatus().then((status) => sendJson(res, status));
      return true;
    case `${DASHBOARD_PREFIX}/api/cache`: {
      const cache = getCache();
      const entries = cache ? cache.list().filter((e) => instance === undefined || e.instance === instance).slice(0, 200) : [];
      sendJson(res, cache ? { stats: cache.stats(), entries } : { stats: null, entries: [] });
      return true;
    }
    default:
      sendNotFound(res);
      return true;
  }
}
