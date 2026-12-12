import { test } from "node:test";
import assert from "node:assert/strict";

import { AUDIT_PROMPT, auditPromptText, getAuditPrompt } from "./audit-report.js";
import { allTools } from "../tools/generated/index.js";

test("informe_auditoria: metadatos y argumentos opcionales", () => {
  assert.equal(AUDIT_PROMPT.name, "informe_auditoria");
  assert.ok(AUDIT_PROMPT.arguments?.every((a) => a.required === false));
});

test("informe_auditoria: incluye organización y enfoque, y es de solo lectura", () => {
  const text = auditPromptText({ organizacion: "ACME", enfoque: "licencias" });
  assert.match(text, /— ACME/);
  assert.match(text, /Prioriza: licencias/);
  assert.match(text, /SOLO LECTURA/);
  assert.match(text, /Quick wins \(0 a 30 días\)/);
});

test("informe_auditoria: formato página por defecto y documento a petición", () => {
  assert.match(auditPromptText(), /página interactiva/);
  assert.match(auditPromptText({ formato: "documento" }), /Entrega: documento/);
  const result = getAuditPrompt();
  assert.equal(result.messages[0]?.role, "user");
});

test("informe_auditoria: todas las tools que cita existen", () => {
  const names = new Set([...allTools.map((t) => t.name), "count_by"]);
  const cited = auditPromptText().match(/\b[a-z]+(?:_[a-z]+)+\b/g) ?? [];
  const toolLike = cited.filter((n) => /_(get|data|pcs|by_id)$/.test(n) || n === "count_by");
  assert.ok(toolLike.length > 15);
  for (const name of toolLike) assert.ok(names.has(name), `tool inexistente en el prompt: ${name}`);
});
