import { test } from "node:test";
import assert from "node:assert/strict";
import { Script } from "node:vm";
import { DASHBOARD_HTML } from "./dashboard-page.js";

// DASHBOARD_HTML es un template literal de TypeScript (ver el aviso en la cabecera de
// dashboard-page.ts): una barra invertida dentro de él no llega literal a la página servida,
// la interpreta el propio compilador (p. ej. "\n" se vuelve un salto de línea real y puede
// romper una cadena de JS en mitad de la frase). Ese bug ya ocurrió una vez (commit 99429a4) y
// tumbó el dashboard entero sin avisar en el build; estas pruebas lo detectan antes del deploy.

test("DASHBOARD_HTML no contiene barras invertidas", () => {
  assert.equal(DASHBOARD_HTML.includes("\\"), false);
});

function extractScript(html: string): string {
  const open = html.indexOf("<script>");
  const close = html.indexOf("</script>");
  assert.notEqual(open, -1, "No se encontró <script> en DASHBOARD_HTML");
  assert.notEqual(close, -1, "No se encontró </script> en DASHBOARD_HTML");
  assert.ok(close > open, "</script> aparece antes que <script>");
  return html.slice(open + "<script>".length, close);
}

test("el <script> embebido del dashboard es JS válido (sin errores de sintaxis)", () => {
  const script = extractScript(DASHBOARD_HTML);
  assert.ok(script.trim().length > 0, "El <script> del dashboard está vacío");
  // new Script() solo compila/parsea, no ejecuta: no hace falta un DOM ni simular fetch/document.
  assert.doesNotThrow(() => new Script(script, { filename: "dashboard-inline-script.js" }));
});
