/**
 * Cliente HTTP genérico para la API REST de Proactivanet.
 *
 * Variables de entorno (se leen en createProactivanetClient(), no al importar el módulo):
 *
 * - PROACTIVANET_HOST            Host de la instancia. Default: "celsoalexdiaz.proactivanet.com".
 * - PROACTIVANET_BASE_PATH       basePath del swagger (prefijo de ruta de la API). Default: "/panet".
 *                                El mismo host sirve producción con "/proactivanet". Vacío o "/" = raíz.
 * - PROACTIVANET_SCHEME          "https" (default) o "http" (solo entornos de prueba locales).
 * - PROACTIVANET_TOKEN           Token de autorización. SIN default: si falta o está vacío,
 *                                createProactivanetClient() lanza ProactivanetClientError.
 *                                Se recorta de espacios sobrantes. Nunca se loguea ni se expone.
 * - PROACTIVANET_TOKEN_PREFIX    Texto que se antepone tal cual al token en el header Authorization.
 *                                Default: "" (token crudo, porque el esquema del swagger es apiKey,
 *                                no Bearer). Ej.: "Bearer " (con el espacio incluido) si hiciera falta.
 * - PROACTIVANET_ACCEPT_LANGUAGE Valor del header Accept-Language
 *                                (es, en, ca, eu, fr, de, ro, no, pl, pt, sk, fi, sv, tr, ru, da, cs, zh, hi).
 *                                Default: "es".
 *
 * Límites de uso (ver info.description del swagger):
 * - 429: por volumen/concurrencia o por cuota. Se expone retryAfterSeconds (cabecera Retry-After).
 * - 503: petición pesada cancelada por el servidor. Se expone retryAfterSeconds si viene.
 * - 401: token inválido o caducado. 400: error de validación.
 * El cliente NO reintenta automáticamente: el llamador decide cuándo reintentar.
 *
 * Seguridad: el token solo viaja en el header Authorization. Las peticiones no siguen
 * redirecciones (evita reenviar el token a otro host) y ningún error ni log contiene el token.
 */

import {
  ProactivanetClientError,
  ProactivanetNetworkError,
  createApiError,
  parseRetryAfter,
} from "./errors.js";
import { limitsFromEnv, sharedLimiter, type RequestLimiter } from "./request-limiter.js";

export {
  ProactivanetApiError,
  ProactivanetClientError,
  ProactivanetNetworkError,
} from "./errors.js";

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type QueryPrimitive = string | number | boolean;
export type QueryValue = QueryPrimitive | QueryPrimitive[] | null | undefined;

export interface CallOperationParams {
  method: HttpMethod;
  /** Ruta de la operación relativa al basePath, p. ej. "/api/incidents/{incidentId}". */
  path: string;
  /** Valores para sustituir los placeholders {nombre} de `path`. */
  pathParams?: Record<string, string | number>;
  /**
   * Parámetros de querystring. undefined/null se omiten; "" se envía como "clave=" (filtro "sin valor");
   * los arrays se unen con "," (formato del API).
   */
  query?: Record<string, QueryValue>;
  /** Cuerpo JSON. Permitido en POST, PUT, PATCH y DELETE (algunos DELETE de la API llevan body). */
  body?: unknown;
  /** Cuerpo multipart/form-data (subida de ficheros). Excluye `body`. */
  multipart?: MultipartBody;
}

export interface MultipartBody {
  /** Campos no fichero: los objetos se envían como JSON en texto. */
  fields: Record<string, unknown>;
  /** Ficheros en base64. */
  files: Array<{ field: string; fileName: string; base64: string }>;
}

/** Construye el FormData. Lanza ProactivanetClientError si un fichero no es base64 válido. */
export function buildFormData(multipart: MultipartBody): FormData {
  const form = new FormData();
  for (const [name, value] of Object.entries(multipart.fields)) {
    form.append(name, typeof value === "string" ? value : JSON.stringify(value));
  }
  for (const file of multipart.files) {
    const clean = file.base64.replace(/^data:[^;,]*;base64,/, "").replace(/\s+/g, "");
    if (clean === "" || !/^[A-Za-z0-9+/]+={0,2}$/.test(clean)) {
      throw new ProactivanetClientError(`El fichero "${file.fileName}" (${file.field}) no es base64 válido.`);
    }
    form.append(file.field, new Blob([Buffer.from(clean, "base64")]), file.fileName);
  }
  return form;
}

export interface ProactivanetResponse<T = unknown> {
  status: number;
  data: T;
  /** Datos de paginación de las cabeceras de la respuesta, si la API los envía (listados). */
  pagination?: PaginationInfo;
}

/**
 * Paginación según la documentación del API (swagger, "Paginación"):
 * - Offset/Limit (por defecto): cabeceras X-Total-Count (total), X-Count (devueltos) y Link
 *   (rel next/prev/first/last).
 * - Range: cabecera Content-Range "items 1-10/40".
 * Un 206 indica que la respuesta no incluye todos los elementos.
 */
export interface PaginationInfo {
  /** Total de elementos que cumplen el filtro. */
  total?: number;
  /** Elementos devueltos en esta respuesta. */
  count?: number;
  /** Rango devuelto (modo Range). */
  rangeStart?: number;
  rangeEnd?: number;
  /** Parámetros de la página siguiente, extraídos del Link rel="next" (sin el host). */
  nextOffset?: number;
  nextLimit?: number;
}

function intHeader(headers: Headers, name: string): number | undefined {
  const raw = headers.get(name)?.trim();
  if (!raw || !/^\d+$/.test(raw)) return undefined;
  return Number(raw);
}

/** Lee la paginación de las cabeceras. Devuelve undefined si no hay ninguna. Exportada para tests. */
export function parsePagination(headers: Headers): PaginationInfo | undefined {
  const info: PaginationInfo = {};
  const total = intHeader(headers, "x-total-count");
  if (total !== undefined) info.total = total;
  const count = intHeader(headers, "x-count");
  if (count !== undefined) info.count = count;

  const range = /^\s*items\s+(\d+)-(\d+)\/(\d+|\*)\s*$/i.exec(headers.get("content-range") ?? "");
  if (range) {
    info.rangeStart = Number(range[1]);
    info.rangeEnd = Number(range[2]);
    if (range[3] !== "*" && info.total === undefined) info.total = Number(range[3]);
    if (info.count === undefined) info.count = info.rangeEnd - info.rangeStart + 1;
  }

  // Link: <http://.../api/x?$offset=15&$limit=5>; rel='next', <...>; rel='prev'
  for (const part of (headers.get("link") ?? "").split(",")) {
    const match = /<([^>]*)>\s*;\s*rel\s*=\s*["']?next["']?/i.exec(part);
    if (!match) continue;
    const query = (match[1] as string).split("?")[1] ?? "";
    const params = new URLSearchParams(query);
    const offset = params.get("$offset");
    const limit = params.get("$limit");
    if (offset !== null && /^\d+$/.test(offset)) info.nextOffset = Number(offset);
    if (limit !== null && /^\d+$/.test(limit)) info.nextLimit = Number(limit);
  }

  return Object.keys(info).length > 0 ? info : undefined;
}

export interface ProactivanetConfig {
  readonly scheme: "http" | "https";
  readonly host: string;
  /** "" o un path como "/panet" (sin barra final). */
  readonly basePath: string;
  /** scheme://host + basePath, sin barra final. */
  readonly baseUrl: string;
  readonly acceptLanguage: string;
  /** Prefijo del header Authorization (no secreto). */
  readonly tokenPrefix: string;
}

export interface ProactivanetClient {
  /** Configuración efectiva. No contiene el token. */
  readonly config: ProactivanetConfig;
  callOperation<T = unknown>(params: CallOperationParams): Promise<ProactivanetResponse<T>>;
}

export interface CreateProactivanetClientOptions {
  /** Origen de variables de entorno. Por defecto process.env. */
  env?: Readonly<Record<string, string | undefined>>;
  /** Implementación de fetch (útil para tests). Por defecto la global de Node. */
  fetch?: typeof fetch;
  /**
   * Limitador de peticiones. Por defecto, el compartido del destino (ver request-limiter.ts). Con un
   * `fetch` inyectado (tests, sin red real) no se limita salvo que se pase uno.
   */
  limiter?: RequestLimiter;
  /** Timeout por petición en milisegundos (no incluye la espera en cola). Default: 30000. */
  timeoutMs?: number;
}

const DEFAULT_HOST = "celsoalexdiaz.proactivanet.com";
const DEFAULT_BASE_PATH = "/panet";
const DEFAULT_SCHEME = "https";
const DEFAULT_ACCEPT_LANGUAGE = "es";
const DEFAULT_TIMEOUT_MS = 30_000;
const METHODS_WITH_BODY: ReadonlySet<HttpMethod> = new Set<HttpMethod>(["POST", "PUT", "PATCH", "DELETE"]);
const HOST_PATTERN = /^[a-z0-9.-]+(:\d{1,5})?$/i;

type Env = Readonly<Record<string, string | undefined>>;

function nonEmpty(value: string | undefined): string | undefined {
  if (value === undefined) return undefined;
  const trimmed = value.trim();
  return trimmed === "" ? undefined : trimmed;
}

function normalizeBasePath(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed === "" || trimmed === "/") return "";
  if (/[?#\s]/.test(trimmed) || trimmed.includes("://")) {
    throw new ProactivanetClientError(
      "PROACTIVANET_BASE_PATH no es válido: use solo una ruta, p. ej. \"/panet\" o \"/proactivanet\".",
    );
  }
  const withLeading = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withLeading.replace(/\/+$/, "");
}

function loadConfig(env: Env): { config: ProactivanetConfig; token: string } {
  const schemeRaw = (nonEmpty(env.PROACTIVANET_SCHEME) ?? DEFAULT_SCHEME).toLowerCase();
  if (schemeRaw !== "http" && schemeRaw !== "https") {
    throw new ProactivanetClientError("PROACTIVANET_SCHEME debe ser \"https\" o \"http\".");
  }
  const scheme: "http" | "https" = schemeRaw;

  const host = nonEmpty(env.PROACTIVANET_HOST) ?? DEFAULT_HOST;
  if (!HOST_PATTERN.test(host)) {
    throw new ProactivanetClientError(
      "PROACTIVANET_HOST no es válido: indique solo el nombre de host (y puerto opcional), sin esquema ni ruta.",
    );
  }

  // basePath: si la variable está definida (aunque vacía) se respeta; undefined = default.
  const basePath =
    env.PROACTIVANET_BASE_PATH === undefined
      ? DEFAULT_BASE_PATH
      : normalizeBasePath(env.PROACTIVANET_BASE_PATH);

  const acceptLanguage = nonEmpty(env.PROACTIVANET_ACCEPT_LANGUAGE) ?? DEFAULT_ACCEPT_LANGUAGE;

  // El prefijo se toma tal cual (sin trim): "Bearer " conserva su espacio.
  const tokenPrefix = env.PROACTIVANET_TOKEN_PREFIX ?? "";

  const token = nonEmpty(env.PROACTIVANET_TOKEN);
  if (token === undefined) {
    throw new ProactivanetClientError(
      "Falta PROACTIVANET_TOKEN: defina el token de autorización de la API de Proactivanet. " +
        "El cliente no realiza peticiones sin token.",
    );
  }

  const config: ProactivanetConfig = Object.freeze({
    scheme,
    host,
    basePath,
    baseUrl: `${scheme}://${host}${basePath}`,
    acceptLanguage,
    tokenPrefix,
  });

  return { config, token };
}

/** Sustituye {placeholders} de la ruta por los valores codificados de pathParams. */
export function buildPath(template: string, pathParams: Record<string, string | number> = {}): string {
  const path = template.startsWith("/") ? template : `/${template}`;
  return path.replace(/\{([^{}]+)\}/g, (_match, name: string) => {
    const value = pathParams[name];
    if (value === undefined || value === null || String(value) === "") {
      throw new ProactivanetClientError(`Falta el parámetro de ruta "${name}" para ${template}.`);
    }
    return encodeURIComponent(String(value));
  });
}

// Filtros "IN(...)" / "BETWEEN(...)" con el paréntesis de cierre recortado o sin coma: la API los
// interpreta como el valor literal (p. ej. intenta parsear "IN(<uuid>" como un uuid) y devuelve un
// error de validación genérico y confuso ("Cannot parse string ... into Guid"). Se detecta antes de
// llamar a la API: mensaje claro y sin gastar una petición.
const UNCLOSED_FILTER_OPERATOR = /^(IN|BETWEEN)\(/i;
// IN(...)/BETWEEN(...) bien escrito (paréntesis cerrado): se usa para detectar, aparte, el caso de
// la nota de abajo.
const CLOSED_FILTER_OPERATOR = /^(IN|BETWEEN)\(([\s\S]*)\)$/i;
const GUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function checkFilterValue(key: string, value: string): void {
  const unclosed = UNCLOSED_FILTER_OPERATOR.exec(value);
  if (unclosed && !value.endsWith(")")) {
    throw new ProactivanetClientError(
      `El filtro "${key}" usa el operador ${unclosed[1]}(...) pero falta el paréntesis de cierre: ` +
        `"${value}". Escríbalo completo, p. ej. "${unclosed[1]}(valor1,valor2)", con TODOS los valores ` +
        "separados por comas y sin cortar la cadena a mitad.",
    );
  }
  // La API de Proactivanet no implementa IN(...)/BETWEEN(...) sobre campos de id (uuid), ni con un
  // solo valor: siempre responde "Cannot parse string 'IN(<uuid>' into Guid" (confuso: parece un
  // paréntesis mal cerrado, pero el filtro está bien escrito). Se detecta por el valor —no por el
  // campo, que aquí no se conoce— y se evita la llamada perdida. Confirmado en producción.
  const closed = CLOSED_FILTER_OPERATOR.exec(value);
  if (closed) {
    const values = (closed[2] ?? "").split(",").map((v) => v.trim());
    if (values.length > 0 && values.every((v) => GUID_PATTERN.test(v))) {
      throw new ProactivanetClientError(
        `El filtro "${key}" usa ${closed[1]}(...) con id(s) (uuid): la API de Proactivanet no admite ` +
          "IN(...)/BETWEEN(...) sobre campos de id, aunque el filtro esté bien escrito. Para \"igual a alguno " +
          `de estos ids\" use una lista separada por comas SIN el envoltorio: "${values.join(",")}".`,
      );
    }
  }
}

/** Serializa el querystring. URLSearchParams codifica correctamente $, %, comas y + (ver $sort, filtros). */
export function serializeQuery(query?: Record<string, QueryValue>): string {
  if (!query) return "";
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null) continue;
    if (Array.isArray(value)) {
      params.append(key, value.map(String).join(","));
    } else {
      if (typeof value === "string") checkFilterValue(key, value);
      params.append(key, String(value));
    }
  }
  return params.toString();
}

function describeNetworkFailure(err: unknown, host: string, timeoutMs: number): string {
  const name = (err as { name?: unknown } | null)?.name;
  if (name === "TimeoutError" || name === "AbortError") {
    return `Tiempo de espera agotado (${timeoutMs} ms) al contactar con ${host}.`;
  }
  return `No se pudo contactar con ${host}. Compruebe la red, PROACTIVANET_HOST y PROACTIVANET_SCHEME.`;
}

async function parseSuccessBody(response: Response): Promise<unknown> {
  if (response.status === 204) return undefined;
  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.includes("application/octet-stream")) {
    return Buffer.from(await response.arrayBuffer());
  }
  const text = await response.text();
  if (text === "") return undefined;
  if (contentType === "" || contentType.includes("json")) {
    try {
      return JSON.parse(text) as unknown;
    } catch {
      return text;
    }
  }
  return text;
}

/**
 * Crea un cliente para la API de Proactivanet.
 * Lanza ProactivanetClientError si falta PROACTIVANET_TOKEN o la configuración no es válida.
 */
export function createProactivanetClient(
  options: CreateProactivanetClientOptions = {},
): ProactivanetClient {
  const env: Env = options.env ?? process.env;
  const { config, token } = loadConfig(env);
  const fetchImpl = options.fetch ?? globalThis.fetch;
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const limits = limitsFromEnv(env);
  const limiter = options.limiter ?? (options.fetch ? undefined : sharedLimiter(config.baseUrl, limits));

  // Valor del header Authorization. Vive solo en esta closure, nunca en `config`.
  const authorizationValue = `${config.tokenPrefix}${token}`;
  // Secretos que deben redactarse de cualquier texto devuelto por el servidor.
  const secrets = [authorizationValue, token];

  async function callOperation<T = unknown>(
    params: CallOperationParams,
  ): Promise<ProactivanetResponse<T>> {
    const { method, path, pathParams, query, body, multipart } = params;

    if ((body !== undefined || multipart !== undefined) && !METHODS_WITH_BODY.has(method)) {
      throw new ProactivanetClientError(`El método ${method} no admite cuerpo de petición.`);
    }

    const url = `${config.baseUrl}${buildPath(path, pathParams)}`;
    const search = serializeQuery(query);
    const fullUrl = search === "" ? url : `${url}?${search}`;

    const headers: Record<string, string> = {
      Accept: "application/json",
      "Accept-Language": config.acceptLanguage,
      Authorization: authorizationValue,
    };
    let payload: string | FormData | undefined;
    if (multipart !== undefined) {
      // Sin Content-Type: fetch lo pone con el boundary del multipart.
      payload = buildFormData(multipart);
    } else if (body !== undefined) {
      headers["Content-Type"] = "application/json; charset=utf-8";
      payload = JSON.stringify(body);
    }

    const send = () => sendRequest<T>(fullUrl, method, headers, payload);
    return limiter ? limiter.run(method !== "GET", send) : send();
  }

  async function sendRequest<T>(
    fullUrl: string,
    method: HttpMethod,
    headers: Record<string, string>,
    payload: string | FormData | undefined,
  ): Promise<ProactivanetResponse<T>> {
    let response: Response;
    try {
      response = await fetchImpl(fullUrl, {
        method,
        headers,
        body: payload,
        // No seguir redirecciones: evita reenviar el token a otro host.
        redirect: "manual",
        signal: AbortSignal.timeout(timeoutMs),
      });
    } catch (err) {
      throw new ProactivanetNetworkError(describeNetworkFailure(err, config.host, timeoutMs), {
        cause: err,
      });
    }

    if (!response.ok) {
      if (response.status === 429 || response.status === 503) {
        limiter?.pause(response.status, parseRetryAfter(response.headers.get("retry-after")));
      }
      const rawBody = await response.text().catch(() => "");
      throw createApiError({
        status: response.status,
        rawBody,
        retryAfterHeader: response.headers.get("retry-after"),
        secrets,
        locationHeader: response.headers.get("location"),
      });
    }

    const data = (await parseSuccessBody(response)) as T;
    const pagination = parsePagination(response.headers);
    return pagination ? { status: response.status, data, pagination } : { status: response.status, data };
  }

  return { config, callOperation };
}
