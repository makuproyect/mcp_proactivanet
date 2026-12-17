/**
 * Persistencia del servidor OAuth (clientes registrados y tokens). Ver src/oauth/oauth.ts.
 *
 * - Los tokens (access y refresh) NUNCA se guardan en claro: la clave es su SHA-256. Quien lea el
 *   fichero no puede usarlos. Los secretos de cliente, igual.
 * - Los códigos de autorización viven solo en memoria (caducan en 60 s y son de un solo uso).
 * - Se guarda en OAUTH_STORE_PATH (default data/oauth.json) con permisos 0600 (directorio 0700),
 *   para que los tokens sobrevivan a los reinicios del servicio (p. ej. el actualizador automático).
 */

import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { chmod, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

export type ClientAuthMethod = "none" | "client_secret_post" | "client_secret_basic";

export interface OAuthClient {
  readonly clientId: string;
  /** SHA-256 hex del secreto; ausente en clientes públicos ("none"). */
  readonly secretHash?: string;
  readonly authMethod: ClientAuthMethod;
  readonly redirectUris: readonly string[];
  readonly clientName?: string;
  readonly createdAt: number;
}

export interface TokenGrant {
  readonly clientId: string;
  /** Recurso (RFC 8707) al que queda ligado el token; undefined = cualquier ruta de este servidor. */
  readonly resource?: string;
  readonly scope?: string;
  readonly expiresAt: number;
  /**
   * Solo en logins de una instancia (usuario = id, contraseña = su token MCP): "<id>:<huella>" del
   * token con el que se entró. Si el token se rota, la huella cambia y la sesión deja de valer.
   */
  readonly credential?: string;
}

export interface AuthorizationCode extends TokenGrant {
  readonly redirectUri: string;
  readonly codeChallenge: string;
}

interface Snapshot {
  version: 1;
  clients: OAuthClient[];
  accessTokens: Record<string, TokenGrant>;
  refreshTokens: Record<string, TokenGrant>;
}

/** Tope de clientes registrados: el registro dinámico es abierto y no debe poder llenar el disco. */
export const MAX_CLIENTS = 200;

export function sha256Hex(value: string): string {
  return createHash("sha256").update(value, "utf8").digest("hex");
}

export function randomToken(prefix: string): string {
  return `${prefix}${randomBytes(32).toString("base64url")}`;
}

/** Comparación de tiempo constante entre un valor en claro y un hash guardado. */
export function matchesHash(value: string, expectedHex: string): boolean {
  const actual = Buffer.from(sha256Hex(value), "hex");
  const expected = Buffer.from(expectedHex, "hex");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export class OAuthStore {
  private clients = new Map<string, OAuthClient>();
  private accessTokens = new Map<string, TokenGrant>();
  private refreshTokens = new Map<string, TokenGrant>();
  private codes = new Map<string, AuthorizationCode>();
  private writeQueue: Promise<void> = Promise.resolve();

  private constructor(private readonly path: string | null) {}

  /** path null = solo memoria (tests). Un fichero corrupto o ilegible arranca vacío con aviso. */
  static async load(path: string | null): Promise<OAuthStore> {
    const store = new OAuthStore(path === null ? null : resolve(path));
    if (store.path === null) return store;
    try {
      const raw = JSON.parse(await readFile(store.path, "utf8")) as Partial<Snapshot>;
      const now = Date.now();
      for (const client of raw.clients ?? []) {
        if (client && typeof client.clientId === "string" && Array.isArray(client.redirectUris)) {
          store.clients.set(client.clientId, client);
        }
      }
      for (const [hash, grant] of Object.entries(raw.accessTokens ?? {})) {
        if (grant && grant.expiresAt > now) store.accessTokens.set(hash, grant);
      }
      for (const [hash, grant] of Object.entries(raw.refreshTokens ?? {})) {
        if (grant && grant.expiresAt > now) store.refreshTokens.set(hash, grant);
      }
    } catch (err) {
      const code = (err as { code?: string }).code;
      if (code !== "ENOENT") {
        console.error(`OAuth: no se pudo leer ${store.path} (${err instanceof Error ? err.message : "error"}); se empieza vacío.`);
      }
    }
    return store;
  }

  // --- Clientes -------------------------------------------------------------------------------

  get clientCount(): number {
    return this.clients.size;
  }

  getClient(clientId: string): OAuthClient | undefined {
    return this.clients.get(clientId);
  }

  async addClient(client: OAuthClient): Promise<void> {
    this.clients.set(client.clientId, client);
    await this.persist();
  }

  // --- Códigos (solo memoria) -----------------------------------------------------------------

  saveCode(code: string, data: AuthorizationCode): void {
    this.pruneCodes();
    this.codes.set(sha256Hex(code), data);
  }

  /** Devuelve y BORRA el código (un solo uso). undefined si no existe o caducó. */
  takeCode(code: string): AuthorizationCode | undefined {
    const key = sha256Hex(code);
    const data = this.codes.get(key);
    this.codes.delete(key);
    if (!data || data.expiresAt <= Date.now()) return undefined;
    return data;
  }

  private pruneCodes(): void {
    const now = Date.now();
    for (const [key, data] of this.codes) if (data.expiresAt <= now) this.codes.delete(key);
  }

  // --- Tokens ---------------------------------------------------------------------------------

  async saveTokens(accessToken: string, access: TokenGrant, refreshToken: string, refresh: TokenGrant): Promise<void> {
    this.pruneTokens();
    this.accessTokens.set(sha256Hex(accessToken), access);
    this.refreshTokens.set(sha256Hex(refreshToken), refresh);
    await this.persist();
  }

  getAccessToken(token: string): TokenGrant | undefined {
    const grant = this.accessTokens.get(sha256Hex(token));
    return grant && grant.expiresAt > Date.now() ? grant : undefined;
  }

  /** Devuelve y BORRA el refresh token (rotación: cada uso emite uno nuevo). */
  async takeRefreshToken(token: string): Promise<TokenGrant | undefined> {
    const key = sha256Hex(token);
    const grant = this.refreshTokens.get(key);
    if (!grant) return undefined;
    this.refreshTokens.delete(key);
    await this.persist();
    return grant.expiresAt > Date.now() ? grant : undefined;
  }

  /** Revoca (RFC 7009) un access o refresh token. Idempotente. */
  async revoke(token: string): Promise<void> {
    const key = sha256Hex(token);
    const removed = this.accessTokens.delete(key) || this.refreshTokens.delete(key);
    if (removed) await this.persist();
  }

  private pruneTokens(): void {
    const now = Date.now();
    for (const [key, grant] of this.accessTokens) if (grant.expiresAt <= now) this.accessTokens.delete(key);
    for (const [key, grant] of this.refreshTokens) if (grant.expiresAt <= now) this.refreshTokens.delete(key);
  }

  // --- Disco ----------------------------------------------------------------------------------

  private persist(): Promise<void> {
    const path = this.path;
    if (path === null) return Promise.resolve();
    const snapshot: Snapshot = {
      version: 1,
      clients: [...this.clients.values()],
      accessTokens: Object.fromEntries(this.accessTokens),
      refreshTokens: Object.fromEntries(this.refreshTokens),
    };
    this.writeQueue = this.writeQueue
      .then(async () => {
        await mkdir(dirname(path), { recursive: true, mode: 0o700 });
        await chmod(dirname(path), 0o700).catch(() => undefined);
        await writeFile(path, JSON.stringify(snapshot, null, 2), { encoding: "utf8", mode: 0o600 });
        await chmod(path, 0o600).catch(() => undefined);
      })
      .catch((err: unknown) => {
        console.error(`OAuth: no se pudo guardar ${path}: ${err instanceof Error ? err.message : "error"}`);
      });
    return this.writeQueue;
  }
}
