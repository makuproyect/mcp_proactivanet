import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash, randomBytes } from "node:crypto";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";

import { OAuthServer, loadOAuthConfig, type InstanceLogin } from "./oauth.js";

const USER = "operador";
const PASSWORD = "una-clave-bien-larga";
const CLAUDE_CALLBACK = "https://claude.ai/api/mcp/auth_callback";

async function startServer(instanceLogin?: InstanceLogin): Promise<{ base: string; oauth: OAuthServer; server: Server }> {
  // Primero se reserva el puerto para conocer el issuer (http://127.0.0.1:<puerto>).
  let oauth: OAuthServer | null = null;
  const server = createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://localhost");
    void (async () => {
      if (oauth && (await oauth.handle(req, res, url, "203.0.113.9"))) return;
      res.writeHead(404).end();
    })();
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  const config = loadOAuthConfig({ OAUTH_ISSUER: base, OAUTH_USER: USER, OAUTH_PASSWORD: PASSWORD });
  assert.ok(config);
  oauth = await OAuthServer.create(
    config,
    { resourcePathExists: (p) => p === "/mcp" || p === "/mcp/cadm" || p === "/mcp/paolo", instanceLogin },
    null,
  );
  return { base, oauth, server };
}

function pkce(): { verifier: string; challenge: string } {
  const verifier = randomBytes(32).toString("base64url");
  return { verifier, challenge: createHash("sha256").update(verifier).digest("base64url") };
}

async function register(base: string, body: Record<string, unknown>): Promise<Response> {
  return fetch(`${base}/oauth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

function authorizeForm(clientId: string, challenge: string, extra: Record<string, string> = {}): URLSearchParams {
  return new URLSearchParams({
    response_type: "code",
    client_id: clientId,
    redirect_uri: CLAUDE_CALLBACK,
    state: "estado-123",
    code_challenge: challenge,
    code_challenge_method: "S256",
    resource: "",
    ...extra,
  });
}

async function postForm(url: string, form: URLSearchParams): Promise<Response> {
  return fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: form.toString(),
    redirect: "manual",
  });
}

test("configuración: las tres variables o ninguna, issuer https y contraseña larga", () => {
  assert.equal(loadOAuthConfig({}), null);
  assert.throws(() => loadOAuthConfig({ OAUTH_USER: "a" }), /OAUTH_ISSUER/);
  assert.throws(() => loadOAuthConfig({ OAUTH_ISSUER: "http://mcp.example.com", OAUTH_USER: "a", OAUTH_PASSWORD: PASSWORD }), /https/);
  assert.throws(() => loadOAuthConfig({ OAUTH_ISSUER: "https://mcp.example.com/x", OAUTH_USER: "a", OAUTH_PASSWORD: PASSWORD }), /sin ruta/);
  assert.throws(() => loadOAuthConfig({ OAUTH_ISSUER: "https://mcp.example.com", OAUTH_USER: "a", OAUTH_PASSWORD: "corta" }), /12/);
  assert.equal(loadOAuthConfig({ OAUTH_ISSUER: "https://mcp.example.com/", OAUTH_USER: "a", OAUTH_PASSWORD: PASSWORD })?.issuer, "https://mcp.example.com");
});

test("flujo completo: metadatos, registro, login, código+PKCE, token, refresh con rotación", async () => {
  const { base, oauth, server } = await startServer();
  try {
    // Metadatos del recurso y del servidor de autorización.
    const prm = await (await fetch(`${base}/.well-known/oauth-protected-resource/mcp/cadm`)).json() as Record<string, unknown>;
    assert.equal(prm.resource, `${base}/mcp/cadm`);
    assert.deepEqual(prm.authorization_servers, [base]);
    assert.equal((await fetch(`${base}/.well-known/oauth-protected-resource/mcp/otra`)).status, 404);
    const meta = await (await fetch(`${base}/.well-known/oauth-authorization-server`)).json() as Record<string, unknown>;
    assert.equal(meta.token_endpoint, `${base}/oauth/token`);
    assert.deepEqual(meta.code_challenge_methods_supported, ["S256"]);

    // Registro: redirect de un host no permitido -> rechazado; la de Claude -> OK.
    assert.equal((await register(base, { redirect_uris: ["https://evil.example.com/cb"] })).status, 400);
    const reg = await register(base, { client_name: "Claude", redirect_uris: [CLAUDE_CALLBACK], token_endpoint_auth_method: "none" });
    assert.equal(reg.status, 201);
    const { client_id: clientId } = await reg.json() as { client_id: string };

    const { verifier, challenge } = pkce();
    const resource = `${base}/mcp/cadm`;

    // GET /oauth/authorize muestra el login; sin PKCE redirige con error.
    const page = await fetch(`${base}/oauth/authorize?${authorizeForm(clientId, challenge, { resource })}`);
    assert.equal(page.status, 200);
    assert.match(await page.text(), /Conectar con Proactivanet MCP/);
    // form-action debe incluir el origen del redirect_uri: Chrome aplica form-action a la redirección
    // tras el POST y, si falta, "Permitir" no hace nada (sin error visible).
    assert.match(page.headers.get("content-security-policy") ?? "", new RegExp(`form-action 'self' ${new URL(CLAUDE_CALLBACK).origin}[;]`));
    const noPkce = await fetch(`${base}/oauth/authorize?${authorizeForm(clientId, "", { resource })}`, { redirect: "manual" });
    assert.equal(noPkce.status, 302);
    assert.match(noPkce.headers.get("location") ?? "", /error=invalid_request/);

    // Contraseña incorrecta -> 401 sin código.
    const bad = await postForm(`${base}/oauth/authorize`, new URLSearchParams([...authorizeForm(clientId, challenge, { resource }), ["username", USER], ["password", "mala"], ["action", "allow"]]));
    assert.equal(bad.status, 401);

    // Correcta -> 302 a Claude con code y state.
    const ok = await postForm(`${base}/oauth/authorize`, new URLSearchParams([...authorizeForm(clientId, challenge, { resource }), ["username", USER], ["password", PASSWORD], ["action", "allow"]]));
    assert.equal(ok.status, 302);
    const location = new URL(ok.headers.get("location") ?? "");
    assert.equal(location.origin + location.pathname, CLAUDE_CALLBACK);
    assert.equal(location.searchParams.get("state"), "estado-123");
    assert.equal(location.searchParams.get("iss"), base);
    const code = location.searchParams.get("code") ?? "";

    // PKCE incorrecto -> invalid_grant (y el código queda consumido).
    const tokenForm = (v: string) => new URLSearchParams({ grant_type: "authorization_code", code, redirect_uri: CLAUDE_CALLBACK, client_id: clientId, code_verifier: v, resource });
    const wrong = await postForm(`${base}/oauth/token`, tokenForm(pkce().verifier));
    assert.equal(wrong.status, 400);
    assert.equal((await wrong.json() as { error: string }).error, "invalid_grant");
    assert.equal((await postForm(`${base}/oauth/token`, tokenForm(verifier))).status, 400, "un código no se puede reusar");

    // Nuevo login con PKCE correcto -> tokens.
    const ok2 = await postForm(`${base}/oauth/authorize`, new URLSearchParams([...authorizeForm(clientId, challenge, { resource }), ["username", USER], ["password", PASSWORD], ["action", "allow"]]));
    const code2 = new URL(ok2.headers.get("location") ?? "").searchParams.get("code") ?? "";
    const tokenRes = await postForm(`${base}/oauth/token`, new URLSearchParams({ grant_type: "authorization_code", code: code2, redirect_uri: CLAUDE_CALLBACK, client_id: clientId, code_verifier: verifier }));
    assert.equal(tokenRes.status, 200);
    const tokens = await tokenRes.json() as { access_token: string; refresh_token: string; token_type: string; expires_in: number };
    assert.equal(tokens.token_type, "Bearer");
    assert.equal(tokens.expires_in, 3600);

    // El access token vale para /mcp/cadm (su recurso) y no para /mcp.
    assert.equal(oauth.verifyAccessToken(tokens.access_token, "/mcp/cadm"), true);
    assert.equal(oauth.verifyAccessToken(tokens.access_token, "/mcp"), false);
    assert.equal(oauth.verifyAccessToken("inventado", "/mcp/cadm"), false);

    // Refresh: emite tokens nuevos y el refresh viejo deja de servir (rotación).
    const refresh = (rt: string) => postForm(`${base}/oauth/token`, new URLSearchParams({ grant_type: "refresh_token", refresh_token: rt, client_id: clientId }));
    const r1 = await refresh(tokens.refresh_token);
    assert.equal(r1.status, 200);
    const t2 = await r1.json() as { access_token: string };
    assert.equal(oauth.verifyAccessToken(t2.access_token, "/mcp/cadm"), true);
    assert.equal((await refresh(tokens.refresh_token)).status, 400);

    // Revocación.
    await postForm(`${base}/oauth/revoke`, new URLSearchParams({ token: t2.access_token }));
    assert.equal(oauth.verifyAccessToken(t2.access_token, "/mcp/cadm"), false);
  } finally {
    server.close();
  }
});

test("login: cancelar devuelve access_denied y 5 fallos bloquean la IP", async () => {
  const { base, server } = await startServer();
  try {
    const reg = await register(base, { redirect_uris: [CLAUDE_CALLBACK], token_endpoint_auth_method: "none" });
    const { client_id: clientId } = await reg.json() as { client_id: string };
    const { challenge } = pkce();
    const deny = await postForm(`${base}/oauth/authorize`, new URLSearchParams([...authorizeForm(clientId, challenge), ["action", "deny"]]));
    assert.match(deny.headers.get("location") ?? "", /error=access_denied/);

    for (let i = 0; i < 5; i++) {
      await postForm(`${base}/oauth/authorize`, new URLSearchParams([...authorizeForm(clientId, challenge), ["username", USER], ["password", "mala"], ["action", "allow"]]));
    }
    const locked = await postForm(`${base}/oauth/authorize`, new URLSearchParams([...authorizeForm(clientId, challenge), ["username", USER], ["password", PASSWORD], ["action", "allow"]]));
    assert.equal(locked.status, 429, "bloqueado aunque ahora acierte");
  } finally {
    server.close();
  }
});

test("cliente confidencial: el token exige client_secret", async () => {
  const { base, server } = await startServer();
  try {
    const reg = await register(base, { redirect_uris: [CLAUDE_CALLBACK], token_endpoint_auth_method: "client_secret_post" });
    const { client_id: clientId, client_secret: secret } = await reg.json() as { client_id: string; client_secret: string };
    assert.ok(secret);
    const noSecret = await postForm(`${base}/oauth/token`, new URLSearchParams({ grant_type: "refresh_token", refresh_token: "x", client_id: clientId }));
    assert.equal(noSecret.status, 401);
    const withSecret = await postForm(`${base}/oauth/token`, new URLSearchParams({ grant_type: "refresh_token", refresh_token: "x", client_id: clientId, client_secret: secret }));
    assert.equal(withSecret.status, 400, "cliente autenticado; el refresh inventado es invalid_grant");
  } finally {
    server.close();
  }
});

test("loadOAuthConfig ignora espacios y \\r al final de usuario y contraseña", () => {
  const a = loadOAuthConfig({ OAUTH_ISSUER: "https://mcp.example.com", OAUTH_USER: "cadm ", OAUTH_PASSWORD: "clave-larga-de-prueba\r" });
  const b = loadOAuthConfig({ OAUTH_ISSUER: "https://mcp.example.com", OAUTH_USER: "cadm", OAUTH_PASSWORD: "clave-larga-de-prueba" });
  assert.equal(a?.user, "cadm");
  assert.deepEqual(a?.userDigest, b?.userDigest);
  assert.deepEqual(a?.passwordDigest, b?.passwordDigest);
});

test("login por instancia: usuario = id, contraseña = su token; solo vale para su ruta y cae al rotar", async () => {
  const tokens: Record<string, string> = { cadm: "token-de-cadm-aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", paolo: "token-de-paolo-bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb" };
  const instanceLogin: InstanceLogin = {
    verify: (id, password) => tokens[id] !== undefined && tokens[id] === password.trim(),
    tag: (id) => (tokens[id] !== undefined ? createHash("sha256").update(tokens[id] as string).digest("hex").slice(0, 32) : undefined),
  };
  const { base, oauth, server } = await startServer(instanceLogin);
  try {
    const reg = await register(base, { redirect_uris: [CLAUDE_CALLBACK], token_endpoint_auth_method: "none" });
    const { client_id: clientId } = await reg.json() as { client_id: string };
    const { verifier, challenge } = pkce();
    const login = (user: string, password: string, resource: string) =>
      postForm(`${base}/oauth/authorize`, new URLSearchParams([...authorizeForm(clientId, challenge, { resource }), ["username", user], ["password", password], ["action", "allow"]]));

    const ok = await login("CADM", ` ${tokens.cadm} `, `${base}/mcp/cadm`);
    assert.equal(ok.status, 302, "usuario sin distinguir mayúsculas y contraseña con espacios pegados");
    const code = new URL(ok.headers.get("location") ?? "").searchParams.get("code") ?? "";
    const tokenRes = await postForm(`${base}/oauth/token`, new URLSearchParams({ grant_type: "authorization_code", code, redirect_uri: CLAUDE_CALLBACK, client_id: clientId, code_verifier: verifier }));
    assert.equal(tokenRes.status, 200);
    const t = await tokenRes.json() as { access_token: string; refresh_token: string };
    assert.equal(oauth.verifyAccessToken(t.access_token, "/mcp/cadm"), true);
    assert.equal(oauth.verifyAccessToken(t.access_token, "/mcp/paolo"), false);
    assert.equal(oauth.verifyAccessToken(t.access_token, "/mcp"), false);

    assert.equal((await login("cadm", tokens.cadm as string, `${base}/mcp/paolo`)).status, 401, "las credenciales de cadm no abren paolo");
    assert.equal((await login("paolo", tokens.cadm as string, `${base}/mcp/paolo`)).status, 401, "el token de otra instancia no vale");
    assert.equal((await login("cadm", tokens.cadm as string, "")).status, 401, "sin recurso el token valdría para todo: se rechaza");

    // Rotar el token de cadm corta su sesión: ni el access token ni el refresh siguen valiendo.
    tokens.cadm = "token-rotado-cccccccccccccccccccccccccccccccccccccc";
    assert.equal(oauth.verifyAccessToken(t.access_token, "/mcp/cadm"), false);
    const refreshed = await postForm(`${base}/oauth/token`, new URLSearchParams({ grant_type: "refresh_token", refresh_token: t.refresh_token, client_id: clientId }));
    assert.equal(refreshed.status, 400);
  } finally {
    server.close();
  }
});
