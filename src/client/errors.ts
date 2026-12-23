/**
 * Errores tipados del cliente HTTP de la API REST de Proactivanet.
 *
 * Ninguno de estos errores incluye el valor del token ni el header Authorization:
 * los mensajes se construyen solo con el status, el texto devuelto por el servidor
 * (con el token redactado si apareciera) y la cabecera Retry-After.
 */

/** Configuración o argumentos inválidos (p. ej. falta PROACTIVANET_TOKEN). */
export class ProactivanetClientError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ProactivanetClientError";
  }
}

/** Fallo de red, DNS, TLS o timeout: la petición no llegó a obtener respuesta HTTP. */
export class ProactivanetNetworkError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options);
    this.name = "ProactivanetNetworkError";
  }
}

/** Respuesta HTTP no exitosa (no 2xx) devuelta por la API. */
export class ProactivanetApiError extends Error {
  /** Código HTTP devuelto por el servidor (400, 401, 429, 503, ...). */
  readonly status: number;
  /** Segundos indicados en Retry-After (si venía y era parseable). */
  readonly retryAfterSeconds: number | undefined;
  /** Cuerpo de la respuesta de error, truncado y con el token redactado. */
  readonly rawBody: string | undefined;

  constructor(init: {
    status: number;
    message: string;
    retryAfterSeconds?: number;
    rawBody?: string;
  }) {
    super(init.message);
    this.name = "ProactivanetApiError";
    this.status = init.status;
    this.retryAfterSeconds = init.retryAfterSeconds;
    this.rawBody = init.rawBody;
  }
}

const MAX_RAW_BODY_LENGTH = 2000;
const MAX_DETAIL_LENGTH = 300;

/**
 * Interpreta la cabecera Retry-After (segundos o fecha HTTP) y devuelve los segundos a esperar.
 * Devuelve undefined si no está presente o no es válida.
 */
export function parseRetryAfter(
  value: string | null | undefined,
  nowMs: number = Date.now(),
): number | undefined {
  if (value === null || value === undefined) return undefined;
  const trimmed = value.trim();
  if (trimmed === "") return undefined;
  if (/^\d+$/.test(trimmed)) return Number(trimmed);
  const dateMs = Date.parse(trimmed);
  if (Number.isNaN(dateMs)) return undefined;
  return Math.max(0, Math.ceil((dateMs - nowMs) / 1000));
}

/** Sustituye cada secreto (en el orden dado) por [REDACTED]. */
export function redactSecrets(text: string, secrets: readonly string[]): string {
  let result = text;
  for (const secret of secrets) {
    if (secret.length > 0) {
      result = result.split(secret).join("[REDACTED]");
    }
  }
  return result;
}

function extractDetail(body: string): string | undefined {
  const trimmed = body.trim();
  if (trimmed === "" || trimmed.startsWith("<")) return undefined; // vacío o HTML
  try {
    const parsed: unknown = JSON.parse(trimmed);
    if (typeof parsed === "string") return parsed.trim() || undefined;
    if (parsed !== null && typeof parsed === "object") {
      const record = parsed as Record<string, unknown>;
      for (const key of ["message", "Message", "error", "Error", "detail", "title"]) {
        const value = record[key];
        if (typeof value === "string" && value.trim() !== "") return value.trim();
      }
    }
  } catch {
    // No es JSON: se usa el texto plano como detalle.
  }
  return trimmed.replace(/\s+/g, " ").slice(0, MAX_DETAIL_LENGTH);
}

function describeStatus(status: number): string {
  if (status >= 300 && status < 400) {
    return `Redirección no seguida (${status}): revise PROACTIVANET_SCHEME, PROACTIVANET_HOST y PROACTIVANET_BASE_PATH.`;
  }
  switch (status) {
    case 400:
      return "Error de validación (400): revise los parámetros o el cuerpo de la petición.";
    case 401:
      return "Token no válido o caducado (401): revise PROACTIVANET_TOKEN.";
    case 403:
      return "Acceso denegado (403): el técnico del token no tiene permisos para esta operación.";
    case 404:
      return "Recurso no encontrado (404).";
    case 429:
      return "Límite de uso superado (429): demasiadas peticiones en un intervalo o simultáneas, o cuota agotada.";
    case 503:
      return "Servicio no disponible (503): la petición pesada fue cancelada por el servidor.";
    default:
      if (status >= 500 && status < 600) return `Error interno del servidor (${status}).`;
      return `Error HTTP inesperado (${status}).`;
  }
}

/**
 * Destino de una redirección, sin query ni fragmento (pueden llevar tokens o sesiones).
 * Si la cabecera es relativa se devuelve solo su ruta.
 */
function describeLocation(header: string | null | undefined, secrets: readonly string[]): string | undefined {
  const raw = header?.trim();
  if (!raw) return undefined;
  let shown: string;
  try {
    const url = new URL(raw);
    shown = `${url.protocol}//${url.host}${url.pathname}`;
  } catch {
    shown = raw.split(/[?#]/)[0] ?? "";
  }
  shown = redactSecrets(shown, secrets).slice(0, 300);
  return shown === "" ? undefined : shown;
}

function buildApiErrorMessage(
  status: number,
  detail: string | undefined,
  retryAfterSeconds: number | undefined,
  location?: string,
): string {
  // Proactivanet responde 302 a genericException.paw cuando el header Authorization trae un
  // token que no puede validar (caducado, revocado, de otro entorno o mal copiado). Sin header
  // responde 401. No es un problema de host ni de ruta.
  if (status >= 300 && status < 400 && location && /\/genericException\.paw$/i.test(location)) {
    return `Token rechazado por Proactivanet (${status} a la página de error genérico): revise el token de esta instancia (caducado, revocado, de otro entorno o con espacios al copiarlo) y PROACTIVANET_TOKEN_PREFIX.`;
  }
  const parts = [describeStatus(status)];
  if (location) parts.push(`El servidor redirige a: ${location}`);
  if (status === 429 || status === 503) {
    parts.push(
      retryAfterSeconds !== undefined
        ? `Espere al menos ${retryAfterSeconds} s antes de reintentar (Retry-After).`
        : "El servidor no indicó Retry-After; no reintente de inmediato.",
    );
  }
  if (detail) parts.push(`Detalle del servidor: ${detail}`);
  return parts.join(" ");
}

/**
 * Construye un ProactivanetApiError a partir de una respuesta no exitosa.
 * `secrets` son los valores que deben redactarse del cuerpo (token y token con prefijo).
 */
export function createApiError(args: {
  status: number;
  rawBody: string;
  retryAfterHeader: string | null;
  secrets: readonly string[];
  /** Cabecera Location de una respuesta 3xx (se muestra sin query ni fragmento). */
  locationHeader?: string | null;
}): ProactivanetApiError {
  const safeBody = redactSecrets(args.rawBody, args.secrets).slice(0, MAX_RAW_BODY_LENGTH);
  const retryAfterSeconds = parseRetryAfter(args.retryAfterHeader);
  const detail = extractDetail(safeBody);
  const location = describeLocation(args.locationHeader, args.secrets);
  return new ProactivanetApiError({
    status: args.status,
    message: buildApiErrorMessage(args.status, detail, retryAfterSeconds, location),
    retryAfterSeconds,
    rawBody: safeBody === "" ? undefined : safeBody,
  });
}
