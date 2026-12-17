import { test } from "node:test";
import assert from "node:assert/strict";

import { createHash } from "node:crypto";

import { McpAuth, generateInstanceMcpAuthToken, instanceAuthVar, panelMcpAuthDigest, sha256Hex } from "./mcp-auth.js";

const A = "a".repeat(40);
const B = "b".repeat(40);
const C = "c".repeat(40);

test("sin MCP_AUTH_TOKEN, /mcp no exige login (comportamiento anterior)", () => {
  const auth = McpAuth.load({});
  assert.equal(auth.isRequired(), false);
  assert.equal(auth.isAuthorized(undefined), true);
});

test("con MCP_AUTH_TOKEN, exige Bearer correcto", () => {
  const auth = McpAuth.load({ MCP_AUTH_TOKEN: A });
  assert.equal(auth.isRequired(), true);
  assert.equal(auth.isAuthorized(undefined), false);
  assert.equal(auth.isAuthorized(`Bearer ${B}`), false);
  assert.equal(auth.isAuthorized(`Basic ${A}`), false);
  assert.equal(auth.isAuthorized(A), false);
  assert.equal(auth.isAuthorized(`Bearer ${A}`), true);
  assert.equal(auth.isAuthorized(`bearer   ${A}`), true);
});

test("varios tokens separados por comas (rotación)", () => {
  const auth = McpAuth.load({ MCP_AUTH_TOKEN: ` ${A} , ${B} ` });
  assert.equal(auth.isAuthorized(`Bearer ${A}`), true);
  assert.equal(auth.isAuthorized(`Bearer ${B}`), true);
  assert.equal(auth.isAuthorized(`Bearer ${C}`), false);
});

test("token por instancia sustituye al genérico solo en esa instancia", () => {
  const auth = McpAuth.load({ MCP_AUTH_TOKEN: A, [instanceAuthVar("prod")]: B }, ["prod", "demo"]);
  assert.equal(auth.isAuthorized(`Bearer ${B}`, "prod"), true);
  assert.equal(auth.isAuthorized(`Bearer ${A}`, "prod"), false);
  assert.equal(auth.isAuthorized(`Bearer ${A}`, "demo"), true);
  assert.equal(auth.isAuthorized(`Bearer ${A}`), true);
  assert.equal(auth.isAuthorized(`Bearer ${B}`), false);
});

test("nombre de la variable por instancia", () => {
  assert.equal(instanceAuthVar("demo-2"), "PROACTIVANET_DEMO_2_MCP_AUTH_TOKEN");
});

test("token demasiado corto: no arranca", () => {
  assert.throws(() => McpAuth.load({ MCP_AUTH_TOKEN: "corto" }), /MCP_AUTH_TOKEN/);
  assert.throws(
    () => McpAuth.load({ [instanceAuthVar("demo")]: "corto" }, ["demo"]),
    /PROACTIVANET_DEMO_MCP_AUTH_TOKEN/,
  );
});

test("sha256Hex calcula el mismo digest que node:crypto", () => {
  assert.equal(sha256Hex("hola"), createHash("sha256").update("hola", "utf8").digest("hex"));
});

test("generateInstanceMcpAuthToken da tokens distintos, largos y sin caracteres de URL/base64 inseguros", () => {
  const a = generateInstanceMcpAuthToken();
  const b = generateInstanceMcpAuthToken();
  assert.notEqual(a, b);
  assert.ok(a.length >= 40);
  assert.doesNotMatch(a, /[+/=]/);
});

test("el digest del panel sustituye a las variables de entorno para esa instancia, y se consulta en vivo", () => {
  const panelToken = generateInstanceMcpAuthToken();
  const panelHash = sha256Hex(panelToken);
  let currentHash: string | undefined = panelHash;

  const auth = McpAuth.load({ MCP_AUTH_TOKEN: A, [instanceAuthVar("demo")]: B }, ["demo"], (id) =>
    id === "demo" ? currentHash : undefined,
  );

  // El del panel manda sobre PROACTIVANET_DEMO_MCP_AUTH_TOKEN (B) y sobre el genérico (A).
  assert.equal(auth.isAuthorized(`Bearer ${panelToken}`, "demo"), true);
  assert.equal(auth.isAuthorized(`Bearer ${B}`, "demo"), false);
  assert.equal(auth.isAuthorized(`Bearer ${A}`, "demo"), false);
  // Otra instancia sin digest de panel sigue con las variables de entorno de siempre.
  assert.equal(auth.isAuthorized(`Bearer ${A}`, "otra"), true);

  // Rotación sin reiniciar: una vez cambia el digest "en disco", la siguiente comprobación lo nota.
  const rotatedToken = generateInstanceMcpAuthToken();
  currentHash = sha256Hex(rotatedToken);
  assert.equal(auth.isAuthorized(`Bearer ${panelToken}`, "demo"), false);
  assert.equal(auth.isAuthorized(`Bearer ${rotatedToken}`, "demo"), true);
});

test("panelMcpAuthDigest: el token guardado manda, el hash antiguo vale solo si está bien formado", () => {
  const token = generateInstanceMcpAuthToken();
  assert.equal(panelMcpAuthDigest({ mcpAuthToken: token, mcpAuthTokenHash: sha256Hex("otro") }), sha256Hex(token));
  assert.equal(panelMcpAuthDigest({ mcpAuthTokenHash: sha256Hex(token).toUpperCase() }), sha256Hex(token));
  assert.equal(panelMcpAuthDigest({ mcpAuthTokenHash: "" }), undefined);
  assert.equal(panelMcpAuthDigest({ mcpAuthTokenHash: "abc" }), undefined);
  assert.equal(panelMcpAuthDigest(undefined), undefined);

  const auth = McpAuth.load({}, ["demo"], (id) => panelMcpAuthDigest(id === "demo" ? { mcpAuthTokenHash: "zz" } : undefined));
  assert.equal(auth.isAuthorized(`Bearer ${token}`, "demo"), true, "un hash corrupto no debe lanzar ni bloquear");
});

test("verifyInstanceLogin usa solo el token propio de la instancia, nunca el global", () => {
  const panel = generateInstanceMcpAuthToken();
  const auth = McpAuth.load({ MCP_AUTH_TOKEN: A, [instanceAuthVar("envi")]: B }, ["envi", "sola"], (id) =>
    id === "panel" ? sha256Hex(panel) : undefined,
  );
  assert.equal(auth.verifyInstanceLogin("panel", panel), true);
  assert.equal(auth.verifyInstanceLogin("panel", A), false);
  assert.equal(auth.verifyInstanceLogin("envi", B), true);
  assert.equal(auth.verifyInstanceLogin("sola", A), false, "sin token propio no hay login, aunque exista el global");
  assert.equal(auth.verifyInstanceLogin("inventada", A), false);
  assert.equal(auth.instanceCredentialTag("sola"), undefined);
  assert.notEqual(auth.instanceCredentialTag("panel"), auth.instanceCredentialTag("envi"));
});
