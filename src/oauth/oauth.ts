/**
 * Servidor OAuth 2.1 integrado, para que los conectores personalizados de Claude (claude.ai,
 * app de escritorio y móvil), que no permiten añadir cabeceras, puedan usar /mcp con login.
 *
 * Sigue la especificación de autorización de MCP:
 * - Protected Resource Metadata (RFC 9728): /.well-known/oauth-protected-resource[/mcp[/<id>]].
 *   El 401 de /mcp indica su URL en WWW-Authenticate (resource_metadata=...).
 * - Authorization Server Metadata (RFC 8414): /.well-known/oauth-authorization-server (y el
 *   alias /.well-known/openid-configuration, que algunos clientes consultan).
 * - Registro dinámico de clientes (RFC 7591): POST /oauth/register.
 * - Código de autorización + PKCE S256 obligatorio: GET/POST /oauth/authorize (pantalla de login
 *   con OAUTH_USER/OAUTH_PASSWORD), POST /oauth/token (también refresh_token, con rotación).
 * - Indicadores de recurso (RFC 8707): el token queda ligado a /mcp/<id> si el cliente lo pide.
 * - Revocación (RFC 7009): POST /oauth/revoke.
 *
 * Se activa solo si OAUTH_ISSUER, OAUTH_USER y OAUTH_PASSWORD están definidas (modo http).
 * Seguridad:
 * - Solo se aceptan redirect_uri en hosts permitidos (OAUTH_ALLOWED_REDIRECT_HOSTS, por defecto
 *   claude.ai, claude.com y localhost): así nadie puede registrar un cliente propio y engañar al
 *   usuario para que le entregue un token tras hacer login.
 * - Bloqueo por IP tras varios intentos de login fallidos (además de fail2ban en el proxy).
 * - Tokens opacos aleatorios, guardados solo como SHA-256 (ver store.ts). Access 1 h, refresh 30 días.
 */

import { createHash, timingSafeEqual } from "node:crypto";
import type { IncomingMessage, ServerResponse } from "node:http";

import { renderLoginPage, renderErrorPage } from "./login-page.js";
import {
  MAX_CLIENTS,
  OAuthStore,
  matchesHash,
  randomToken,
  sha256Hex,
  type ClientAuthMethod,
  type OAuthClient,
  type TokenGrant,
} from "./store.js";

type Env = Readonly<Record<string, string | undefined>>;

const ACCESS_TTL_SECONDS = 3600;
const REFRESH_TTL_SECONDS = 30 * 24 * 3600;
const CODE_TTL_MS = 60_000;
const MAX_BODY_BYTES = 65536;
const LOGIN_MAX_FAILS = 5;
const LOGIN_WINDOW_MS = 15 * 60_000;
const DEFAULT_REDIRECT_HOSTS = ["claude.ai", "claude.com", "localhost", "127.0.0.1", "[::1]"];

export interface OAuthConfig {
  /** URL pública base, sin barra final (p. ej. https://mcp.example.com). Es el "issuer". */
  readonly issuer: string;
  /** Solo para el log de arranque (nunca la contraseña). */
  readonly user: string;
  readonly userDigest: Buffer;
  readonly passwordDigest: Buffer;
  readonly storePath: string;
  readonly allowedRedirectHosts: readonly string[];
}

function sha256(value: string): Buffer {
  return createHash("sha256").update(value, "utf8").digest();
}

function isLoopbackHost(hostname: string): boolean {
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]" || hostname === "::1";
}

/** null si OAuth no está configurado. Lanza si la configuración es incompleta o insegura. */
export function loadOAuthConfig(env: Env): OAuthConfig | null {
  const issuerRaw = env.OAUTH_ISSUER?.trim();
  // trim: un espacio o \r al final de la línea del fichero de entorno haría imposible el login.
  const user = env.OAUTH_USER?.trim();
  const password = env.OAUTH_PASSWORD?.trim();
  if (!issuerRaw && !user && !password) return null;
  if (!issuerRaw || !user || !password) {
    throw new Error("OAuth: defina las tres variables OAUTH_ISSUER, OAUTH_USER y OAUTH_PASSWORD (o ninguna).");
  }
  let issuerUrl: URL;
  try {
    issuerUrl = new URL(issuerRaw);
  } catch {
    throw new Error(`OAUTH_ISSUER no es una URL válida: "${issuerRaw}".`);
  }
  if (issuerUrl.protocol !== "https:" && !(issuerUrl.protocol === "http:" && isLoopbackHost(issuerUrl.hostname))) {
    throw new Error("OAUTH_ISSUER debe ser https:// (solo se admite http:// para localhost, en pruebas).");
  }
  if (issuerUrl.pathname !== "/" || issuerUrl.search || issuerUrl.hash) {
    throw new Error("OAUTH_ISSUER debe ser solo esquema y host, sin ruta (p. ej. https://mcp.example.com).");
  }
  if (password.length < 12) {
    throw new Error("OAUTH_PASSWORD debe tener al menos 12 caracteres.");
  }
  const hosts = env.OAUTH_ALLOWED_REDIRECT_HOSTS?.trim();
  return {
    issuer: issuerUrl.origin,
    user,
    userDigest: sha256(user),
    passwordDigest: sha256(password),
    storePath: env.OAUTH_STORE_PATH?.trim() || "data/oauth.json",
    allowedRedirectHosts: hosts
      ? hosts.split(",").map((h) => h.trim().toLowerCase()).filter((h) => h !== "")
      : DEFAULT_REDIRECT_HOSTS,
  };
}

/** Login por instancia: usuario = id de la instancia, contraseña = su token MCP propio. */
export interface InstanceLogin {
  verify(instanceId: string, password: string): boolean;
  /** Huella actual del token de la instancia (cambia al rotarlo), o undefined si no tiene. */
  tag(instanceId: string): string | undefined;
}

export interface OAuthContext {
  /** true si la ruta (/mcp o /mcp/<id>) existe ahora mismo en el servidor. */
  resourcePathExists(path: string): boolean;
  instanceLogin?: InstanceLogin;
}

const INSTANCE_ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,31}$/;

// ---------------------------------------------------------------------------------------------
// Utilidades HTTP

const COMMON_HEADERS = {
  "Cache-Control": "no-store",
  Pragma: "no-cache",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
};

/** Metadatos, registro y token no usan cookies: CORS abierto para clientes de navegador (MCP Inspector). */
const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Authorization, Content-Type, MCP-Protocol-Version",
  "Access-Control-Max-Age": "600",
};

/**
 * CSP de las páginas. `formTarget`: URL a la que se redirige tras enviar el formulario de login
 * (el redirect_uri, ya validado contra OAUTH_ALLOWED_REDIRECT_HOSTS). Hace falta en form-action:
 * Chrome aplica form-action también a la redirección que sigue al POST y, sin ese origen, la
 * bloquea en silencio (el botón "Permitir" parece no hacer nada).
 */
function pageCsp(formTarget?: string): string {
  let formAction = "'self'";
  if (formTarget) {
    try {
      const origin = new URL(formTarget).origin;
      if (origin !== "null") formAction += ` ${origin}`;
    } catch {
      // URL inválida: se queda solo 'self'.
    }
  }
  return `default-src 'none'; style-src 'unsafe-inline'; img-src data:; form-action ${formAction}; base-uri 'none'; frame-ancestors 'none'`;
}

function sendJson(res: ServerResponse, status: number, body: unknown, extra: Record<string, string> = {}): void {
  res
    .writeHead(status, { ...COMMON_HEADERS, ...CORS_HEADERS, "Content-Type": "application/json; charset=utf-8", ...extra })
    .end(JSON.stringify(body));
}

function sendOAuthError(res: ServerResponse, status: number, error: string, description?: string, extra: Record<string, string> = {}): void {
  sendJson(res, status, description ? { error, error_description: description } : { error }, extra);
}

function sendPage(res: ServerResponse, status: number, html: string, formTarget?: string): void {
  res
    .writeHead(status, {
      ...COMMON_HEADERS,
      "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy": pageCsp(formTarget),
      "X-Frame-Options": "DENY",
    })
    .end(html);
}

function redirect(res: ServerResponse, location: string): void {
  res.writeHead(302, { ...COMMON_HEADERS, Location: location }).end();
}

async function readBody(req: IncomingMessage): Promise<string> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    const buf = chunk as Buffer;
    size += buf.length;
    if (size > MAX_BODY_BYTES) throw new Error("body demasiado grande");
    chunks.push(buf);
  }
  return Buffer.concat(chunks).toString("utf8");
}

async function readForm(req: IncomingMessage): Promise<URLSearchParams> {
  return new URLSearchParams(await readBody(req));
}

// ---------------------------------------------------------------------------------------------
// Servidor OAuth

interface AuthorizeParams {
  clientId: string;
  redirectUri: string;
  state?: string;
  codeChallenge: string;
  resource?: string;
  scope?: string;
}

export class OAuthServer {
  private readonly loginFails = new Map<string, { count: number; firstAt: number }>();

  private constructor(
    readonly config: OAuthConfig,
    private readonly store: OAuthStore,
    private readonly ctx: OAuthContext,
  ) {}

  static async create(config: OAuthConfig, ctx: OAuthContext, storePath: string | null = config.storePath): Promise<OAuthServer> {
    return new OAuthServer(config, await OAuthStore.load(storePath), ctx);
  }

  /** URL de los metadatos de recurso protegido para una ruta MCP (va en el WWW-Authenticate del 401). */
  resourceMetadataUrl(resourcePath: string): string {
    return `${this.config.issuer}/.well-known/oauth-protected-resource${resourcePath}`;
  }

  /** true si `token` es un access token vigente válido para la ruta MCP indicada. */
  verifyAccessToken(token: string, resourcePath: string): boolean {
    const grant = this.store.getAccessToken(token);
    if (!grant) return false;
    return this.resourceMatches(grant.resource, resourcePath) && this.credentialStillValid(grant.credential);
  }

  /** Una sesión de login de instancia vale mientras el token de esa instancia no se haya rotado. */
  private credentialStillValid(credential: string | undefined): boolean {
    if (credential === undefined) return true;
    const sep = credential.indexOf(":");
    if (sep < 0) return false;
    const tag = this.ctx.instanceLogin?.tag(credential.slice(0, sep));
    return tag !== undefined && tag === credential.slice(sep + 1);
  }

  /** Id de instancia si `resource` es exactamente <issuer>/mcp/<id>; si no, undefined. */
  private instanceIdOf(resource: string | undefined): string | undefined {
    const prefix = `${this.config.issuer}/mcp/`;
    if (resource === undefined || !resource.startsWith(prefix)) return undefined;
    const id = resource.slice(prefix.length);
    return INSTANCE_ID_PATTERN.test(id) ? id : undefined;
  }

  private resourceMatches(resource: string | undefined, resourcePath: string): boolean {
    if (resource === undefined) return true;
    const normalized = resource.replace(/\/+$/, "");
    return normalized === this.config.issuer || normalized === `${this.config.issuer}${resourcePath}`;
  }

  /**
   * Valida el parámetro `resource` (RFC 8707): debe ser este servidor o una ruta MCP existente.
   * Devuelve el valor normalizado, undefined si no vino, o null si no es válido.
   */
  private normalizeResource(raw: string | null): string | undefined | null {
    if (raw === null || raw === "") return undefined;
    let url: URL;
    try {
      url = new URL(raw);
    } catch {
      return null;
    }
    if (url.origin !== this.config.issuer || url.search || url.hash) return null;
    const path = url.pathname.replace(/\/+$/, "");
    if (path === "") return this.config.issuer;
    return this.ctx.resourcePathExists(path) ? `${this.config.issuer}${path}` : null;
  }

  private isAllowedRedirect(uri: string): boolean {
    let url: URL;
    try {
      url = new URL(uri);
    } catch {
      return false;
    }
    if (url.hash) return false;
    const host = url.hostname.toLowerCase();
    if (url.protocol === "http:") return isLoopbackHost(host) && this.config.allowedRedirectHosts.some((h) => isLoopbackHost(h));
    if (url.protocol !== "https:") return false;
    return this.config.allowedRedirectHosts.some((allowed) => host === allowed || host.endsWith(`.${allowed}`));
  }

  /** Compara la redirect_uri pedida con las registradas (exacta; en loopback se ignora el puerto, RFC 8252). */
  private redirectRegistered(client: OAuthClient, uri: string): boolean {
    if (client.redirectUris.includes(uri)) return true;
    let requested: URL;
    try {
      requested = new URL(uri);
    } catch {
      return false;
    }
    if (requested.protocol !== "http:" || !isLoopbackHost(requested.hostname)) return false;
    return client.redirectUris.some((registered) => {
      try {
        const r = new URL(registered);
        return r.protocol === "http:" && r.hostname === requested.hostname && r.pathname === requested.pathname;
      } catch {
        return false;
      }
    });
  }

  // --- Router -------------------------------------------------------------------------------

  /** Atiende las rutas OAuth. Devuelve false si la ruta no es suya. */
  async handle(req: IncomingMessage, res: ServerResponse, url: URL, clientIp: string | null): Promise<boolean> {
    const path = url.pathname;
    const isOAuthPath = path.startsWith("/.well-known/oauth-") || path === "/.well-known/openid-configuration" || path.startsWith("/oauth/");
    if (!isOAuthPath) return false;

    if (req.method === "OPTIONS") {
      res.writeHead(204, CORS_HEADERS).end();
      return true;
    }

    try {
      if (path === "/.well-known/oauth-authorization-server" || path === "/.well-known/openid-configuration") {
        if (req.method !== "GET") return this.methodNotAllowed(res), true;
        sendJson(res, 200, this.authorizationServerMetadata());
        return true;
      }
      if (path === "/.well-known/oauth-protected-resource" || path.startsWith("/.well-known/oauth-protected-resource/")) {
        if (req.method !== "GET") return this.methodNotAllowed(res), true;
        const resourcePath = path.slice("/.well-known/oauth-protected-resource".length);
        if (resourcePath !== "" && !this.ctx.resourcePathExists(resourcePath)) {
          res.writeHead(404).end();
          return true;
        }
        sendJson(res, 200, {
          resource: `${this.config.issuer}${resourcePath}`,
          authorization_servers: [this.config.issuer],
          bearer_methods_supported: ["header"],
          scopes_supported: ["mcp"],
          resource_name: "Proactivanet MCP",
        });
        return true;
      }
      if (path === "/oauth/register") {
        if (req.method !== "POST") return this.methodNotAllowed(res), true;
        await this.handleRegister(req, res);
        return true;
      }
      if (path === "/oauth/authorize") {
        if (req.method === "GET") this.handleAuthorizeGet(res, url.searchParams);
        else if (req.method === "POST") await this.handleAuthorizePost(req, res, clientIp);
        else this.methodNotAllowed(res);
        return true;
      }
      if (path === "/oauth/token") {
        if (req.method !== "POST") return this.methodNotAllowed(res), true;
        await this.handleToken(req, res);
        return true;
      }
      if (path === "/oauth/revoke") {
        if (req.method !== "POST") return this.methodNotAllowed(res), true;
        const form = await readForm(req);
        const token = form.get("token");
        if (token) await this.store.revoke(token);
        res.writeHead(200, { ...COMMON_HEADERS, ...CORS_HEADERS }).end();
        return true;
      }
    } catch (err) {
      if (err instanceof Error && err.message === "body demasiado grande") {
        sendOAuthError(res, 413, "invalid_request", "Cuerpo demasiado grande.");
        return true;
      }
      throw err;
    }

    res.writeHead(404).end();
    return true;
  }

  private methodNotAllowed(res: ServerResponse): void {
    res.writeHead(405, { ...COMMON_HEADERS, Allow: "GET, POST" }).end();
  }

  authorizationServerMetadata(): Record<string, unknown> {
    const issuer = this.config.issuer;
    return {
      issuer,
      authorization_endpoint: `${issuer}/oauth/authorize`,
      token_endpoint: `${issuer}/oauth/token`,
      registration_endpoint: `${issuer}/oauth/register`,
      revocation_endpoint: `${issuer}/oauth/revoke`,
      response_types_supported: ["code"],
      response_modes_supported: ["query"],
      grant_types_supported: ["authorization_code", "refresh_token"],
      code_challenge_methods_supported: ["S256"],
      token_endpoint_auth_methods_supported: ["none", "client_secret_post", "client_secret_basic"],
      revocation_endpoint_auth_methods_supported: ["none", "client_secret_post", "client_secret_basic"],
      scopes_supported: ["mcp"],
      authorization_response_iss_parameter_supported: true,
    };
  }

  // --- Registro dinámico (RFC 7591) -----------------------------------------------------------

  private async handleRegister(req: IncomingMessage, res: ServerResponse): Promise<void> {
    let body: Record<string, unknown>;
    try {
      const parsed = JSON.parse(await readBody(req)) as unknown;
      if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error();
      body = parsed as Record<string, unknown>;
    } catch {
      sendOAuthError(res, 400, "invalid_client_metadata", "El cuerpo debe ser un objeto JSON.");
      return;
    }

    const redirectUris = body.redirect_uris;
    if (!Array.isArray(redirectUris) || redirectUris.length === 0 || redirectUris.length > 10 ||
        !redirectUris.every((u): u is string => typeof u === "string" && u.length <= 2000)) {
      sendOAuthError(res, 400, "invalid_redirect_uri", "redirect_uris debe ser una lista de URLs.");
      return;
    }
    const rejected = redirectUris.filter((u) => !this.isAllowedRedirect(u));
    if (rejected.length > 0) {
      sendOAuthError(
        res,
        400,
        "invalid_redirect_uri",
        `redirect_uri no permitida: ${rejected.join(", ")}. Hosts permitidos: ${this.config.allowedRedirectHosts.join(", ")} (OAUTH_ALLOWED_REDIRECT_HOSTS).`,
      );
      return;
    }

    const requestedMethod = body.token_endpoint_auth_method ?? "client_secret_basic";
    if (requestedMethod !== "none" && requestedMethod !== "client_secret_post" && requestedMethod !== "client_secret_basic") {
      sendOAuthError(res, 400, "invalid_client_metadata", "token_endpoint_auth_method no soportado.");
      return;
    }
    const grantTypes = body.grant_types ?? ["authorization_code", "refresh_token"];
    if (!Array.isArray(grantTypes) || !grantTypes.every((g) => g === "authorization_code" || g === "refresh_token")) {
      sendOAuthError(res, 400, "invalid_client_metadata", "Solo se admiten authorization_code y refresh_token.");
      return;
    }
    if (this.store.clientCount >= MAX_CLIENTS) {
      sendOAuthError(res, 400, "invalid_client_metadata", "Se alcanzó el máximo de clientes registrados.");
      return;
    }

    const authMethod = requestedMethod as ClientAuthMethod;
    const clientName = typeof body.client_name === "string" ? body.client_name.slice(0, 100) : undefined;
    const clientId = randomToken("mcp_client_");
    const clientSecret = authMethod === "none" ? undefined : randomToken("mcp_secret_");
    const createdAt = Date.now();
    await this.store.addClient({
      clientId,
      secretHash: clientSecret ? sha256Hex(clientSecret) : undefined,
      authMethod,
      redirectUris,
      clientName,
      createdAt,
    });

    sendJson(res, 201, {
      client_id: clientId,
      ...(clientSecret ? { client_secret: clientSecret, client_secret_expires_at: 0 } : {}),
      client_id_issued_at: Math.floor(createdAt / 1000),
      redirect_uris: redirectUris,
      token_endpoint_auth_method: authMethod,
      grant_types: grantTypes,
      response_types: ["code"],
      ...(clientName ? { client_name: clientName } : {}),
    });
  }

  // --- Autorización ---------------------------------------------------------------------------

  /**
   * Valida los parámetros de /oauth/authorize. Si el client_id o la redirect_uri no son válidos,
   * NO se puede redirigir (se mostraría el error al usuario); el resto de errores sí se redirigen.
   */
  private parseAuthorize(params: URLSearchParams):
    | { ok: true; value: AuthorizeParams; client: OAuthClient }
    | { ok: false; page: string }
    | { ok: false; redirectTo: string } {
    const clientId = params.get("client_id") ?? "";
    const client = this.store.getClient(clientId);
    if (!client) {
      return { ok: false, page: "Cliente desconocido. Elimine el conector en Claude y vuelva a añadirlo dejando VACÍOS los campos «OAuth Client ID» y «OAuth Client Secret» de la configuración avanzada: Claude se registra solo (registro dinámico). El id de instancia (p. ej. cadm) va solo en la URL." };
    }
    let redirectUri = params.get("redirect_uri") ?? "";
    if (redirectUri === "" && client.redirectUris.length === 1) redirectUri = client.redirectUris[0] as string;
    if (!this.redirectRegistered(client, redirectUri)) {
      return { ok: false, page: "La redirect_uri no coincide con las registradas para este cliente." };
    }

    const state = params.get("state") ?? undefined;
    const fail = (error: string, description: string): { ok: false; redirectTo: string } => {
      const target = new URL(redirectUri);
      target.searchParams.set("error", error);
      target.searchParams.set("error_description", description);
      if (state !== undefined) target.searchParams.set("state", state);
      target.searchParams.set("iss", this.config.issuer);
      return { ok: false, redirectTo: target.toString() };
    };

    if (params.get("response_type") !== "code") return fail("unsupported_response_type", "Solo se admite response_type=code.");
    const codeChallenge = params.get("code_challenge") ?? "";
    if (!/^[A-Za-z0-9_-]{43,128}$/.test(codeChallenge)) return fail("invalid_request", "Falta code_challenge (PKCE obligatorio).");
    if ((params.get("code_challenge_method") ?? "plain") !== "S256") return fail("invalid_request", "code_challenge_method debe ser S256.");
    const resource = this.normalizeResource(params.get("resource"));
    if (resource === null) return fail("invalid_target", "El parámetro resource no corresponde a este servidor.");

    return {
      ok: true,
      client,
      value: { clientId, redirectUri, state, codeChallenge, resource, scope: params.get("scope") ?? undefined },
    };
  }

  private handleAuthorizeGet(res: ServerResponse, params: URLSearchParams): void {
    const parsed = this.parseAuthorize(params);
    if (!parsed.ok) {
      if ("redirectTo" in parsed) redirect(res, parsed.redirectTo);
      else sendPage(res, 400, renderErrorPage(parsed.page));
      return;
    }
    sendPage(res, 200, renderLoginPage({ params, clientName: parsed.client.clientName, redirectUri: parsed.value.redirectUri, resource: parsed.value.resource }), parsed.value.redirectUri);
  }

  private isLockedOut(ip: string): boolean {
    const entry = this.loginFails.get(ip);
    if (!entry) return false;
    if (Date.now() - entry.firstAt > LOGIN_WINDOW_MS) {
      this.loginFails.delete(ip);
      return false;
    }
    return entry.count >= LOGIN_MAX_FAILS;
  }

  private registerFail(ip: string): void {
    const now = Date.now();
    const entry = this.loginFails.get(ip);
    if (!entry || now - entry.firstAt > LOGIN_WINDOW_MS) this.loginFails.set(ip, { count: 1, firstAt: now });
    else entry.count++;
    if (this.loginFails.size > 10_000) this.loginFails.clear();
  }

  /**
   * null si las credenciales no valen. undefined si son las de OAUTH_USER (acceso a todo). Un
   * texto "<id>:<huella>" si son las de una instancia: solo valen si el cliente pide exactamente
   * el recurso /mcp/<id> (sin recurso, el token valdría para todas las rutas).
   */
  private loginCredential(user: string, password: string, resource: string | undefined): string | undefined | null {
    // trim: espacios al copiar y pegar en el formulario (las contraseñas generadas no los llevan).
    const userOk = timingSafeEqual(sha256(user.trim()), this.config.userDigest);
    const passwordOk = timingSafeEqual(sha256(password.trim()), this.config.passwordDigest);
    if (userOk && passwordOk) return undefined;

    const id = this.instanceIdOf(resource);
    const login = this.ctx.instanceLogin;
    if (id === undefined || login === undefined || user.trim().toLowerCase() !== id) return null;
    if (!login.verify(id, password)) return null;
    const tag = login.tag(id);
    return tag === undefined ? null : `${id}:${tag}`;
  }

  private async handleAuthorizePost(req: IncomingMessage, res: ServerResponse, clientIp: string | null): Promise<void> {
    const form = await readForm(req);
    const parsed = this.parseAuthorize(form);
    if (!parsed.ok) {
      if ("redirectTo" in parsed) redirect(res, parsed.redirectTo);
      else sendPage(res, 400, renderErrorPage(parsed.page));
      return;
    }
    const { value, client } = parsed;

    if (form.get("action") === "deny") {
      const target = new URL(value.redirectUri);
      target.searchParams.set("error", "access_denied");
      if (value.state !== undefined) target.searchParams.set("state", value.state);
      target.searchParams.set("iss", this.config.issuer);
      redirect(res, target.toString());
      return;
    }

    const ip = clientIp ?? "desconocida";
    if (this.isLockedOut(ip)) {
      sendPage(res, 429, renderLoginPage({ params: form, clientName: client.clientName, redirectUri: value.redirectUri, resource: value.resource,
        error: "Demasiados intentos fallidos. Espere 15 minutos." }), value.redirectUri);
      return;
    }
    const credential = this.loginCredential(form.get("username") ?? "", form.get("password") ?? "", value.resource);
    if (credential === null) {
      this.registerFail(ip);
      // 401: lo registra el log del proxy y fail2ban puede banear la IP (ver deploy/npm/fail2ban).
      sendPage(res, 401, renderLoginPage({ params: form, clientName: client.clientName, redirectUri: value.redirectUri, resource: value.resource,
        error: "Usuario o contraseña incorrectos." }), value.redirectUri);
      return;
    }
    this.loginFails.delete(ip);

    const code = randomToken("mcp_code_");
    this.store.saveCode(code, {
      clientId: value.clientId,
      redirectUri: value.redirectUri,
      codeChallenge: value.codeChallenge,
      resource: value.resource,
      scope: value.scope,
      expiresAt: Date.now() + CODE_TTL_MS,
      ...(credential !== undefined ? { credential } : {}),
    });
    const target = new URL(value.redirectUri);
    target.searchParams.set("code", code);
    if (value.state !== undefined) target.searchParams.set("state", value.state);
    target.searchParams.set("iss", this.config.issuer);
    redirect(res, target.toString());
  }

  // --- Token ----------------------------------------------------------------------------------

  /** Autentica al cliente en /oauth/token según su método registrado. */
  private authenticateClient(req: IncomingMessage, form: URLSearchParams): OAuthClient | null {
    let clientId = form.get("client_id") ?? undefined;
    let secret = form.get("client_secret") ?? undefined;
    const header = req.headers.authorization;
    if (header && /^basic\s+/i.test(header)) {
      const decoded = Buffer.from(header.replace(/^basic\s+/i, ""), "base64").toString("utf8");
      const sep = decoded.indexOf(":");
      if (sep < 0) return null;
      clientId = decodeURIComponent(decoded.slice(0, sep));
      secret = decodeURIComponent(decoded.slice(sep + 1));
    }
    if (!clientId) return null;
    const client = this.store.getClient(clientId);
    if (!client) return null;
    if (client.authMethod === "none") return client;
    if (!secret || !client.secretHash || !matchesHash(secret, client.secretHash)) return null;
    return client;
  }

  private async issueTokens(
    res: ServerResponse,
    clientId: string,
    resource: string | undefined,
    scope: string | undefined,
    credential: string | undefined,
  ): Promise<void> {
    const accessToken = randomToken("mcp_at_");
    const refreshToken = randomToken("mcp_rt_");
    const now = Date.now();
    const bound = credential !== undefined ? { credential } : {};
    const access: TokenGrant = { clientId, resource, scope, expiresAt: now + ACCESS_TTL_SECONDS * 1000, ...bound };
    const refresh: TokenGrant = { clientId, resource, scope, expiresAt: now + REFRESH_TTL_SECONDS * 1000, ...bound };
    await this.store.saveTokens(accessToken, access, refreshToken, refresh);
    sendJson(res, 200, {
      access_token: accessToken,
      token_type: "Bearer",
      expires_in: ACCESS_TTL_SECONDS,
      refresh_token: refreshToken,
      ...(scope ? { scope } : {}),
    });
  }

  private async handleToken(req: IncomingMessage, res: ServerResponse): Promise<void> {
    const form = await readForm(req);
    const client = this.authenticateClient(req, form);
    if (!client) {
      sendOAuthError(res, 401, "invalid_client", "Cliente desconocido o credenciales de cliente incorrectas.", {
        "WWW-Authenticate": 'Basic realm="oauth"',
      });
      return;
    }

    const grantType = form.get("grant_type");
    if (grantType === "authorization_code") {
      const code = this.store.takeCode(form.get("code") ?? "");
      if (!code || code.clientId !== client.clientId) {
        sendOAuthError(res, 400, "invalid_grant", "Código inválido, caducado o ya usado.");
        return;
      }
      const redirectUri = form.get("redirect_uri");
      if (redirectUri !== null && redirectUri !== code.redirectUri) {
        sendOAuthError(res, 400, "invalid_grant", "redirect_uri no coincide.");
        return;
      }
      const verifier = form.get("code_verifier") ?? "";
      const challenge = createHash("sha256").update(verifier, "ascii").digest("base64url");
      if (!/^[A-Za-z0-9._~-]{43,128}$/.test(verifier) || challenge !== code.codeChallenge) {
        sendOAuthError(res, 400, "invalid_grant", "PKCE: code_verifier no válido.");
        return;
      }
      const resource = this.normalizeResource(form.get("resource"));
      if (resource === null || (resource !== undefined && code.resource !== undefined && resource !== code.resource)) {
        sendOAuthError(res, 400, "invalid_target", "resource no coincide con el autorizado.");
        return;
      }
      if (!this.credentialStillValid(code.credential)) {
        sendOAuthError(res, 400, "invalid_grant", "El token de la instancia ha cambiado; vuelva a iniciar sesión.");
        return;
      }
      await this.issueTokens(res, client.clientId, code.resource ?? resource, code.scope, code.credential);
      return;
    }

    if (grantType === "refresh_token") {
      const grant = await this.store.takeRefreshToken(form.get("refresh_token") ?? "");
      if (!grant || grant.clientId !== client.clientId) {
        sendOAuthError(res, 400, "invalid_grant", "Refresh token inválido o caducado.");
        return;
      }
      const resource = this.normalizeResource(form.get("resource"));
      if (resource === null || (resource !== undefined && grant.resource !== undefined && resource !== grant.resource)) {
        sendOAuthError(res, 400, "invalid_target", "resource no coincide con el autorizado.");
        return;
      }
      if (!this.credentialStillValid(grant.credential)) {
        sendOAuthError(res, 400, "invalid_grant", "El token de la instancia ha cambiado; vuelva a iniciar sesión.");
        return;
      }
      await this.issueTokens(res, client.clientId, grant.resource, grant.scope, grant.credential);
      return;
    }

    sendOAuthError(res, 400, "unsupported_grant_type", "Use authorization_code o refresh_token.");
  }
}
