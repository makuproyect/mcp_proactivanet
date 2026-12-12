import { test } from "node:test";
import assert from "node:assert/strict";
import { changedFields, exactTextFilters, fitToSize, flatToOperations, isFlatPatchBody, stripNoise, writeSummary } from "./response-shaping.js";
import type { ToolDefinition } from "./types.js";

test("stripNoise quita Links y nulos y los cuenta", () => {
  const r = stripNoise([{ Id: "a", Name: "PC", Links: [{ href: "x" }], Notes: null, Sub: { Links: [], X: 1 } }]);
  assert.deepEqual(r.data, [{ Id: "a", Name: "PC", Sub: { X: 1 } }]);
  assert.equal(r.linksRemoved, 2);
  assert.equal(r.nullsRemoved, 1);
});

test("resumen de escritura: Id, nombre y campos modificados", () => {
  const fields = changedFields("patch", { operations: [{ op: "replace", path: "/PanLocations_id", value: "x" }, { op: "replace", path: "/Notes/0" }] });
  assert.deepEqual(fields, ["PanLocations_id", "Notes"]);
  const s = writeSummary({ Id: "1", Name: "PC-01", PanLocations_id: "x", Notes: "n", Big: "y".repeat(1000) }, fields);
  assert.deepEqual(s, { Id: "1", Name: "PC-01", PanLocations_id: "x", Notes: "n" });
  assert.deepEqual(changedFields("put", { Name: "a", Code: 2 }), ["Name", "Code"]);
  assert.equal(writeSummary([1, 2], ["x"]), undefined);
});

test("fitToSize recorta listados por registros completos", () => {
  const data = Array.from({ length: 100 }, (_, i) => ({ Id: i, Text: "x".repeat(100) }));
  const r = fitToSize(data, 2000);
  assert.ok(r.text.length <= 2000);
  assert.equal(r.total, 100);
  assert.equal(JSON.parse(r.text).length, r.shown);
  assert.equal(fitToSize({ a: 1 }, 2000).shown, undefined);
  assert.equal(fitToSize({ a: "x".repeat(5000) }, 2000).cut, true);
});

const patchTool = {
  name: "pcs_patch_by_id", method: "patch", tag: "Pcs", path: "/api/Pcs/{entity_id}", description: "", contentType: "application/json", parameters: [],
  inputSchema: { properties: { body: { $ref: "#/$defs/PatchDocumentJSON" }, entity_id: { type: "string" } } },
} as unknown as ToolDefinition;

test("PATCH {Campo: valor} se convierte a operations", () => {
  assert.equal(isFlatPatchBody(patchTool, { Name: "x" }), true);
  assert.equal(isFlatPatchBody(patchTool, { operations: [] }), false);
  assert.deepEqual(flatToOperations({ Name: "x" }), { operations: [{ op: "replace", path: "/Name", value: "x" }] });
});

test("detecta filtros de texto exactos sin %", () => {
  const listTool = { inputSchema: { properties: { Name: { description: "Nombre. Filtro de texto: coincidencia EXACTA." }, Code: { description: "otro" } } } } as unknown as ToolDefinition;
  assert.deepEqual(exactTextFilters(listTool, { Name: "Java", Code: "x" }), ["Name"]);
  assert.deepEqual(exactTextFilters(listTool, { Name: "%Java%" }), []);
});
