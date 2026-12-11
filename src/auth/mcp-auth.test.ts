import { test } from "node:test";
import assert from "node:assert/strict";

import { McpAuth, instanceAuthVar } from "./mcp-auth.js";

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
