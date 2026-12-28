import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";

import { handleDashboardRequest, loadDashboardAuth, type DashboardInstanceLogin } from "./dashboard.js";

async function start(tokens: Record<string, string>): Promise<{ base: string; server: Server }> {
  const auth = loadDashboardAuth({ DASHBOARD_USER: "admin", DASHBOARD_PASSWORD: "clave-admin-larga" });
  const login: DashboardInstanceLogin = {
    verify: (id, pw) => tokens[id] !== undefined && tokens[id] === pw.trim(),
    tag: (id) => (tokens[id] ? createHash("sha256").update(tokens[id] as string).digest("hex") : undefined),
  };
  const server = createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://localhost");
    if (!handleDashboardRequest(req, res, url, auth, () => null, login, "198.51.100.7")) res.writeHead(404).end();
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  return { base: `http://127.0.0.1:${(server.address() as AddressInfo).port}`, server };
}

async function login(base: string, username: string, password: string): Promise<Response> {
  return fetch(`${base}/dashboard/login`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ username, password }).toString(),
    redirect: "manual",
  });
}

function cookieOf(res: Response): string {
  return (res.headers.get("set-cookie") ?? "").split(";")[0] ?? "";
}

test("dashboard: sin sesión redirige al login y la API da 401 sin pedir Basic al navegador", async () => {
  const { base, server } = await start({});
  try {
    const page = await fetch(`${base}/dashboard`, { redirect: "manual" });
    assert.equal(page.status, 303);
    assert.equal(page.headers.get("location"), "/dashboard/login");
    const api = await fetch(`${base}/dashboard/api/summary`);
    assert.equal(api.status, 401);
    assert.equal(api.headers.get("www-authenticate"), null);
    assert.match(await (await fetch(`${base}/dashboard/login`)).text(), /name="password"/);
  } finally {
    server.close();
  }
});

test("dashboard: login de instancia ve solo su instancia, cerrar sesión la invalida y rotar el token la corta", async () => {
  const tokens: Record<string, string> = { cadm: "token-cadm-aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" };
  const { base, server } = await start(tokens);
  try {
    assert.equal((await login(base, "cadm", "mala")).status, 401);
    const ok = await login(base, "cadm", tokens.cadm as string);
    assert.equal(ok.status, 303);
    const cookie = cookieOf(ok);
    assert.match(ok.headers.get("set-cookie") ?? "", /HttpOnly; SameSite=Lax/);

    const summary = await (await fetch(`${base}/dashboard/api/summary?instance=otra`, { headers: { Cookie: cookie } })).json() as { scope: string; instances: string[] };
    assert.equal(summary.scope, "cadm");
    assert.deepEqual(summary.instances, ["cadm"]);
    assert.equal((await fetch(`${base}/dashboard/api/cache/clear`, { method: "POST", headers: { Cookie: cookie, "X-Dashboard-Action": "clear-cache" } })).status, 403);

    // Cerrar sesión: exige la cabecera propia; después la cookie ya no vale.
    assert.equal((await fetch(`${base}/dashboard/logout`, { method: "POST", headers: { Cookie: cookie } })).status, 403);
    const out = await fetch(`${base}/dashboard/logout`, { method: "POST", headers: { Cookie: cookie, "X-Dashboard-Action": "logout" } });
    assert.equal(out.status, 204);
    assert.match(out.headers.get("set-cookie") ?? "", /Max-Age=0/);
    assert.equal((await fetch(`${base}/dashboard/api/summary`, { headers: { Cookie: cookie } })).status, 401);

    // Rotar el token corta una sesión abierta.
    const again = cookieOf(await login(base, "cadm", tokens.cadm as string));
    assert.equal((await fetch(`${base}/dashboard/api/summary`, { headers: { Cookie: again } })).status, 200);
    tokens.cadm = "token-rotado-bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb";
    assert.equal((await fetch(`${base}/dashboard/api/summary`, { headers: { Cookie: again } })).status, 401);
  } finally {
    server.close();
  }
});

test("dashboard: el usuario general ve todo y Basic sigue valiendo para scripts", async () => {
  const { base, server } = await start({});
  try {
    const cookie = cookieOf(await login(base, "admin", "clave-admin-larga"));
    const summary = await (await fetch(`${base}/dashboard/api/summary`, { headers: { Cookie: cookie } })).json() as { scope: string | null };
    assert.equal(summary.scope, null);
    const basic = await fetch(`${base}/dashboard/api/summary`, { headers: { Authorization: `Basic ${Buffer.from("admin:clave-admin-larga").toString("base64")}` } });
    assert.equal(basic.status, 200);
  } finally {
    server.close();
  }
});

test("dashboard: el formulario del navegador puede entrar y otra web no", async () => {
  const { base, server } = await start({});
  const post = (origin: string): Promise<Response> => fetch(`${base}/dashboard/login`, {
    method: "POST",
    headers: { Origin: origin },
    body: new URLSearchParams({ username: "admin", password: "clave-admin-larga" }),
    redirect: "manual",
  });
  try {
    // Con "no-referrer" los navegadores mandan "Origin: null" al enviar el formulario y el login daría 403.
    assert.equal((await fetch(`${base}/dashboard/login`)).headers.get("referrer-policy"), "same-origin");
    assert.equal((await login(base, "admin", "mala")).headers.get("referrer-policy"), "same-origin");
    assert.equal((await post(base)).status, 303);
    assert.equal((await post("null")).status, 403);
    assert.equal((await post("https://otra-web.example")).status, 403);
  } finally {
    server.close();
  }
});
