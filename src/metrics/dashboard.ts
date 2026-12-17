/**
 * Dashboard HTTP de métricas (solo modo HTTP, mismo servidor y puerto que /mcp).
 *
 * Se activa únicamente si DASHBOARD_USER y DASHBOARD_PASSWORD están AMBAS definidas (no vacías).
 * Si falta cualquiera, /dashboard* responde 404 exactamente igual que una ruta inexistente.
 * Si ambas están definidas, las rutas exigen HTTP Basic Auth.
 *
 * AVISO: Basic Auth viaja en claro salvo que haya TLS delante (proxy inverso, IIS con HTTPS).
 * Sin HTTPS, las credenciales se envían sin cifrar.
 */

import { createHash, timingSafeEqual } from "node:crypto";
import type { IncomingMessage, ServerResponse } from "node:http";
import { withBrand } from "../ui/brand.js";

import { DASHBOARD_HTML } from "./dashboard-page.js";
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
export type DashboardInstanceLogin = (instanceId: string, password: string) => boolean;

const INSTANCE_ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,31}$/;

/**
 * "all" con DASHBOARD_USER/DASHBOARD_PASSWORD; el id de la instancia si entra con las credenciales
 * de una instancia (solo verá sus datos); null si no vale ninguna.
 */
function authorizedScope(
  header: string | undefined,
  auth: DashboardAuth,
  instanceLogin: DashboardInstanceLogin | null,
): "all" | { instance: string } | null {
  if (header === undefined || !/^basic\s+/i.test(header)) return null;
  const encoded = header.replace(/^basic\s+/i, "").trim();
  const decoded = Buffer.from(encoded, "base64").toString("utf8");
  const separator = decoded.indexOf(":");
  if (separator < 0) return null;
  const user = decoded.slice(0, separator);
  const password = decoded.slice(separator + 1);
  // Se comparan siempre ambos digests (sin cortocircuito) para no revelar cuál falló.
  const userOk = timingSafeEqual(sha256(user), auth.userDigest);
  const passwordOk = timingSafeEqual(sha256(password), auth.passwordDigest);
  if (userOk && passwordOk) return "all";
  const id = user.trim().toLowerCase();
  if (instanceLogin !== null && INSTANCE_ID_PATTERN.test(id) && instanceLogin(id, password)) return { instance: id };
  return null;
}

const COMMON_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "Cache-Control": "no-store",
};

const PAGE_CSP =
  "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; " +
  "img-src 'self' data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";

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
): boolean {
  if (url.pathname !== DASHBOARD_PREFIX && !url.pathname.startsWith(`${DASHBOARD_PREFIX}/`)) {
    return false;
  }
  if (auth === null) {
    sendNotFound(res);
    return true;
  }
  const scope = authorizedScope(req.headers.authorization, auth, instanceLogin);
  if (scope === null) {
    res
      .writeHead(401, {
        ...COMMON_HEADERS,
        "WWW-Authenticate": 'Basic realm="mcp-proactivanet dashboard", charset="UTF-8"',
        "Content-Type": "text/plain; charset=utf-8",
      })
      .end("Se requiere autenticación.\n");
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
