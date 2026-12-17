import { test } from "node:test";
import assert from "node:assert/strict";
import { Script } from "node:vm";
import { ADMIN_HTML } from "./admin-page.js";

// ADMIN_HTML es un template literal de TypeScript, igual que DASHBOARD_HTML (ver
// src/metrics/dashboard-page.test.ts): una escritura descuidada de "\n" o similar dentro de él
// rompería el <script> servido sin que se note hasta que un navegador lo cargue. A diferencia del
// dashboard, aquí SÍ hay barras invertidas a propósito (p. ej. \\" para una comilla literal), así
// que no se exige "cero barras invertidas": solo que el resultado sea JS válido.

function extractScript(html: string): string {
  const open = html.indexOf("<script>");
  const close = html.indexOf("</script>");
  assert.notEqual(open, -1, "No se encontró <script> en ADMIN_HTML");
  assert.notEqual(close, -1, "No se encontró </script> en ADMIN_HTML");
  assert.ok(close > open, "</script> aparece antes que <script>");
  return html.slice(open + "<script>".length, close);
}

test("el <script> embebido del panel de administración es JS válido (sin errores de sintaxis)", () => {
  const script = extractScript(ADMIN_HTML);
  assert.ok(script.trim().length > 0, "El <script> del panel está vacío");
  assert.doesNotThrow(() => new Script(script, { filename: "admin-inline-script.js" }));
});

test("ADMIN_HTML incluye el diálogo de envío de correo y sus referencias de id coinciden", () => {
  assert.match(ADMIN_HTML, /id="email-dialog"/);
  for (const id of ["email-to", "email-status", "email-submit", "email-cancel", "email-method-oauth", "email-method-token"]) {
    assert.match(ADMIN_HTML, new RegExp(`id="${id}"`), `falta el elemento #${id} referenciado por el script`);
  }
});

test("ADMIN_HTML incluye el formulario de configuración SMTP y sus referencias de id coinciden", () => {
  assert.match(ADMIN_HTML, /id="smtp-form"/);
  for (const id of ["smtp-host", "smtp-port", "smtp-starttls", "smtp-insecure", "smtp-from", "smtp-status", "smtp-submit", "smtp-clear", "smtp-source-note"]) {
    assert.match(ADMIN_HTML, new RegExp(`id="${id}"`), `falta el elemento #${id} referenciado por el script`);
  }
});

test("todo byId(...) del script apunta a un elemento que existe en ADMIN_HTML", () => {
  const script = extractScript(ADMIN_HTML);
  const ids = new Set([...script.matchAll(/byId\("([\w-]+)"\)/g)].map((m) => m[1] as string));
  assert.ok(ids.has("token-copy"), "el diálogo del token MCP debería estar referenciado");
  for (const id of ids) {
    assert.match(ADMIN_HTML, new RegExp(`id="${id}"`), `falta el elemento #${id} referenciado por el script`);
  }
});
