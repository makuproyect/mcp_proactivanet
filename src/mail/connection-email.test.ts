import { test } from "node:test";
import assert from "node:assert/strict";
import { buildConnectionEmail } from "./connection-email.js";

const BASE = { instanceId: "demo", baseUrl: "https://mcp.example.com" };

test("incluye solo la sección de token cuando se pide y hay token, no la de oauth", () => {
  const email = buildConnectionEmail({
    ...BASE,
    token: "abc123",
    oauthUser: "admin",
    include: { token: true, oauth: false },
  });
  assert.match(email.subject, /demo/);
  assert.match(email.text, /OPCIÓN AVANZADA/);
  assert.doesNotMatch(email.text, /OPCIÓN RECOMENDADA/);
  assert.match(email.html, /Opción avanzada/);
  assert.doesNotMatch(email.html, /Opción recomendada/);
  assert.match(email.text, /claude mcp add --transport http proactivanet-demo https:\/\/mcp\.example\.com\/mcp\/demo/);
  assert.match(email.text, /%APPDATA%\\Claude\\claude_desktop_config\.json/);
  assert.match(email.text, /~\/Library\/Application Support\/Claude\/claude_desktop_config\.json/);
});

test("incluye solo la sección de oauth cuando se pide y hay oauthUser, no la de token", () => {
  const email = buildConnectionEmail({
    ...BASE,
    token: "abc123",
    oauthUser: "admin",
    include: { token: false, oauth: true },
  });
  assert.match(email.text, /OPCIÓN RECOMENDADA/);
  assert.doesNotMatch(email.text, /OPCIÓN AVANZADA/);
  assert.match(email.text, /Usuario: admin/);
  assert.doesNotMatch(email.text, /abc123/);
  assert.doesNotMatch(email.html, /abc123/);
});

test("omite una sección si se pide pero no hay dato disponible para mostrarla", () => {
  const email = buildConnectionEmail({
    ...BASE,
    token: null,
    oauthUser: null,
    include: { token: true, oauth: true },
  });
  assert.doesNotMatch(email.text, /OPCIÓN AVANZADA/);
  assert.doesNotMatch(email.text, /OPCIÓN RECOMENDADA/);
});

test("escapa HTML del usuario de OAuth y del id de instancia en la versión HTML", () => {
  const email = buildConnectionEmail({
    instanceId: "demo",
    baseUrl: "https://mcp.example.com",
    token: null,
    oauthUser: '<script>alert(1)</script>',
    include: { token: false, oauth: true },
  });
  assert.doesNotMatch(email.html, /<script>alert/);
  assert.match(email.html, /&lt;script&gt;/);
});

test("ambas secciones disponibles: el texto plano recomienda primero la opción oauth", () => {
  const email = buildConnectionEmail({
    ...BASE,
    token: "abc123",
    oauthUser: "admin",
    include: { token: true, oauth: true },
  });
  const oauthIdx = email.text.indexOf("OPCIÓN RECOMENDADA");
  const tokenIdx = email.text.indexOf("OPCIÓN AVANZADA");
  assert.ok(oauthIdx > -1 && tokenIdx > -1 && oauthIdx < tokenIdx);
});

test("añade --allow-http a mcp-remote solo si la URL es http y no es localhost", () => {
  const base = { instanceId: "demo", token: "t".repeat(43), oauthUser: null, include: { token: true, oauth: false } };
  const lan = buildConnectionEmail({ ...base, baseUrl: "http://192.168.3.45:3000" });
  assert.match(lan.text, /"--allow-http"/);
  assert.match(lan.html, /--allow-http/);
  assert.doesNotMatch(buildConnectionEmail({ ...base, baseUrl: "https://mcp.example.com" }).text, /--allow-http/);
  assert.doesNotMatch(buildConnectionEmail({ ...base, baseUrl: "http://localhost:3000" }).text, /--allow-http/);
});

test("con login de instancia el correo lleva usuario, contraseña y el enlace al dashboard", () => {
  const email = buildConnectionEmail({
    instanceId: "cadm", baseUrl: "https://mcp.example.com", token: null, oauthUser: "cadm",
    oauthPassword: "clave-token-xyz", dashboardUrl: "https://mcp.example.com/dashboard",
    include: { token: false, oauth: true },
  });
  assert.match(email.text, /Contraseña: clave-token-xyz/);
  assert.match(email.text, /https:\/\/mcp\.example\.com\/dashboard/);
  assert.doesNotMatch(email.text, /no va en este correo/);
  assert.match(email.html, /clave-token-xyz/);
});
