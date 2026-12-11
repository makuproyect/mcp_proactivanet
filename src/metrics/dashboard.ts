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

import { DASHBOARD_HTML } from "./dashboard-page.js";
import { getRecentErrors, getSlowestCalls, getSummary, getTimeSeries, getTopIps } from "./store.js";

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

function isAuthorized(header: string | undefined, auth: DashboardAuth): boolean {
  if (header === undefined || !/^basic\s+/i.test(header)) return false;
  const encoded = header.replace(/^basic\s+/i, "").trim();
  const decoded = Buffer.from(encoded, "base64").toString("utf8");
  const separator = decoded.indexOf(":");
  if (separator < 0) return false;
  // Se comparan siempre ambos digests (sin cortocircuito) para no revelar cuál falló.
  const userOk = timingSafeEqual(sha256(decoded.slice(0, separator)), auth.userDigest);
  const passwordOk = timingSafeEqual(sha256(decoded.slice(separator + 1)), auth.passwordDigest);
  return userOk && passwordOk;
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
    .end(DASHBOARD_HTML);
}

/** Misma respuesta que una ruta inexistente del servidor (no revela que el dashboard existe). */
function sendNotFound(res: ServerResponse): void {
  res.writeHead(404).end();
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
): boolean {
  if (url.pathname !== DASHBOARD_PREFIX && !url.pathname.startsWith(`${DASHBOARD_PREFIX}/`)) {
    return false;
  }
  if (auth === null) {
    sendNotFound(res);
    return true;
  }
  if (!isAuthorized(req.headers.authorization, auth)) {
    res
      .writeHead(401, {
        ...COMMON_HEADERS,
        "WWW-Authenticate": 'Basic realm="mcp-proactivanet dashboard", charset="UTF-8"',
        "Content-Type": "text/plain; charset=utf-8",
      })
      .end("Se requiere autenticación.\n");
    return true;
  }
  if (req.method !== "GET") {
    res.writeHead(405, { ...COMMON_HEADERS, Allow: "GET" }).end();
    return true;
  }

  switch (url.pathname) {
    case DASHBOARD_PREFIX:
    case `${DASHBOARD_PREFIX}/`:
      sendHtml(res);
      return true;
    case `${DASHBOARD_PREFIX}/api/summary`:
      sendJson(res, getSummary());
      return true;
    case `${DASHBOARD_PREFIX}/api/timeseries`:
      sendJson(res, getTimeSeries(optionalInt(url, "bucket"), optionalInt(url, "window")));
      return true;
    case `${DASHBOARD_PREFIX}/api/slowest`:
      sendJson(res, getSlowestCalls(optionalInt(url, "limit")));
      return true;
    case `${DASHBOARD_PREFIX}/api/errors`:
      sendJson(res, getRecentErrors(optionalInt(url, "limit")));
      return true;
    case `${DASHBOARD_PREFIX}/api/ips`:
      sendJson(res, getTopIps(optionalInt(url, "limit")));
      return true;
    default:
      sendNotFound(res);
      return true;
  }
}
