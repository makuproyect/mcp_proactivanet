import { test } from "node:test";
import assert from "node:assert/strict";
import { KB_ANALYSIS_PROMPT, getKbAnalysisPrompt } from "./kb-analysis.js";

test("analisis_kb usa los valores por defecto y las reglas de ahorro de tokens", () => {
  const prompt = getKbAnalysisPrompt();
  const text = (prompt.messages[0]?.content as { text: string }).text;
  assert.match(text, /últimos 30 días/);
  assert.match(text, /≥ 3 incidencias/);
  assert.match(text, /count_by/);
  assert.match(text, /kbs_get/);
  assert.match(text, /Síntoma \| Causa Raíz \| Solución/);
});

test("analisis_kb respeta los argumentos dados", () => {
  const prompt = getKbAnalysisPrompt({ dias: "15", umbral: "5", categoria: "Hardware" });
  const text = (prompt.messages[0]?.content as { text: string }).text;
  assert.match(text, /últimos 15 días/);
  assert.match(text, /≥ 5 incidencias/);
  assert.match(text, /Categoría o área a la que limitar el análisis: Hardware/);
  assert.equal(KB_ANALYSIS_PROMPT.name, "analisis_kb");
});
