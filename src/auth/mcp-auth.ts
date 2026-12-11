/**
 * Login propio de los endpoints MCP en modo HTTP (/mcp y /mcp/<id>): token Bearer.
 *
 * El cliente MCP debe enviar la cabecera `Authorization: Bearer <token>`. Sin ella, o con un token
 * que no coincide, el servidor responde 401 ANTES de crear el Server MCP o tocar Proactivanet.
 *
 * Variables:
 * - MCP_AUTH_TOKEN: token(s) para todas las rutas /mcp*. Admite varios separados por comas, para
 *   poder rotarlos sin corte (se añade el nuevo, se reparte, se quita el viejo).
 * - PROACTIVANET_<ID>_MCP_AUTH_TOKEN: opcional, token(s) solo para /mcp/<id> (instancias de
 *   PROACTIVANET_INSTANCES o dadas de alta en /admin). Si existe, SUSTITUYE al MCP_AUTH_TOKEN
 *   genérico para esa ruta (así un cliente con el token de "demo" no entra en "prod").
 *
 * Si una ruta no tiene ningún token aplicable, queda SIN login (comportamiento anterior a este
 * módulo) y el servidor lo avisa al arrancar. Cada token debe tener al menos MIN_TOKEN_LENGTH
 * caracteres: si no, el proceso no arranca (evita tokens débiles por descuido).
 *
 * Este token es DISTINTO del PROACTIVANET_TOKEN: es la credencial del cliente MCP frente a este
 * servidor, no la del servidor frente a Proactivanet. Solo se guardan digests SHA-256 en memoria y
 * la comparación es de tiempo constante. /health no requiere login (no devuelve datos sensibles).
 *
 * AVISO: el Bearer viaja en claro salvo que haya TLS delante (Nginx Proxy Manager, nginx, IIS).
 */

import { createHash, timingSafeEqual } from "node:crypto";

type Env = Readonly<Record<string, string | undefined>>;

export const MIN_TOKEN_LENGTH = 32;

const GLOBAL_VAR = "MCP_AUTH_TOKEN";

function sha256(value: string): Buffer {
  return createHash("sha256").update(value, "utf8").digest();
}

/** Nombre de la variable de token específica de una instancia ("demo-2" -> PROACTIVANET_DEMO_2_MCP_AUTH_TOKEN). */
export function instanceAuthVar(id: string): string {
  return `PROACTIVANET_${id.toUpperCase().replace(/-/g, "_")}_MCP_AUTH_TOKEN`;
}

/** Parte una lista de tokens separada por comas. Lanza si alguno es demasiado corto. */
function parseTokens(raw: string | undefined, varName: string): Buffer[] {
  const trimmed = raw?.trim();
  if (!trimmed) return [];
  const tokens = trimmed.split(",").map((t) => t.trim()).filter((t) => t !== "");
  for (const token of tokens) {
    if (token.length < MIN_TOKEN_LENGTH) {
      throw new Error(
        `${varName} contiene un token de menos de ${MIN_TOKEN_LENGTH} caracteres. ` +
          "Genere uno largo y aleatorio, p. ej.: openssl rand -hex 32",
      );
    }
    if (/\s/.test(token)) {
      throw new Error(`${varName} contiene un token con espacios: no es válido como Bearer.`);
    }
  }
  return tokens.map(sha256);
}

export class McpAuth {
  private readonly globalDigests: Buffer[];
  private readonly perInstance = new Map<string, Buffer[]>();

  private constructor(private readonly env: Env) {
    this.globalDigests = parseTokens(env[GLOBAL_VAR], GLOBAL_VAR);
  }

  /**
   * Lee MCP_AUTH_TOKEN y valida de inmediato los PROACTIVANET_<ID>_MCP_AUTH_TOKEN de los ids
   * conocidos al arrancar (para fallar pronto si alguno es débil). Las instancias dadas de alta
   * después desde /admin se resuelven bajo demanda.
   */
  static load(env: Env, knownInstanceIds: Iterable<string> = []): McpAuth {
    const auth = new McpAuth(env);
    for (const id of knownInstanceIds) auth.digestsFor(id);
    return auth;
  }

  /** Digests aplicables a una ruta: los de la instancia si existen, si no los globales. */
  private digestsFor(instanceId: string | undefined): Buffer[] {
    if (instanceId === undefined) return this.globalDigests;
    let own = this.perInstance.get(instanceId);
    if (own === undefined) {
      const varName = instanceAuthVar(instanceId);
      own = parseTokens(this.env[varName], varName);
      this.perInstance.set(instanceId, own);
    }
    return own.length > 0 ? own : this.globalDigests;
  }

  /** true si la ruta (/mcp si instanceId es undefined, /mcp/<id> si no) exige token. */
  isRequired(instanceId?: string): boolean {
    return this.digestsFor(instanceId).length > 0;
  }

  /** true si la cabecera trae un token estático (MCP_AUTH_TOKEN) válido para la ruta. false si no hay ninguno configurado. */
  matchesStatic(header: string | undefined, instanceId?: string): boolean {
    return this.isRequired(instanceId) && this.isAuthorized(header, instanceId);
  }

  /** true si la petición puede pasar: la ruta no exige token, o la cabecera trae uno válido. */
  isAuthorized(header: string | undefined, instanceId?: string): boolean {
    const digests = this.digestsFor(instanceId);
    if (digests.length === 0) return true;
    const match = header === undefined ? null : /^bearer\s+(\S+)\s*$/i.exec(header);
    if (!match) return false;
    const candidate = sha256(match[1] as string);
    // Se recorren todos los digests sin cortocircuito, para no revelar cuál coincidió.
    let ok = false;
    for (const digest of digests) {
      if (timingSafeEqual(candidate, digest)) ok = true;
    }
    return ok;
  }
}

/** Respuesta 401 estándar para Bearer (RFC 6750), con cuerpo JSON-RPC para clientes MCP. */
export const UNAUTHORIZED_HEADERS = {
  "Content-Type": "application/json",
  "WWW-Authenticate": 'Bearer realm="mcp-proactivanet"',
  "Cache-Control": "no-store",
} as const;

/** Extrae el token de "Authorization: Bearer <token>", o null. */
export function bearerToken(header: string | undefined): string | null {
  const match = header === undefined ? null : /^bearer\s+(\S+)\s*$/i.exec(header);
  return match ? (match[1] as string) : null;
}

export const UNAUTHORIZED_BODY = JSON.stringify({
  jsonrpc: "2.0",
  error: { code: -32001, message: "No autorizado: falta o no es válido el token Bearer (MCP_AUTH_TOKEN)." },
  id: null,
});
