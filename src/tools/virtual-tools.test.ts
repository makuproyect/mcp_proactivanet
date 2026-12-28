import { test } from "node:test";
import assert from "node:assert/strict";
import { runBatchPatch, runCountBy, type InternalRunner } from "./virtual-tools.js";
import type { ToolDefinition } from "./types.js";

const def = (name: string, method: string, params: { name: string; apiName?: string }[]): ToolDefinition =>
  ({ name, method, tag: "Pcs", path: "/x", description: "", contentType: "application/json", inputSchema: {}, parameters: params.map((p) => ({ ...p, in: "query", required: false })) }) as unknown as ToolDefinition;
const tools = new Map([
  ["pcs_patch_by_id", def("pcs_patch_by_id", "patch", [{ name: "entity_id" }])],
  ["pcs_get_by_id", def("pcs_get_by_id", "get", [{ name: "entity_id" }])],
  ["pcs_get", def("pcs_get", "get", [{ name: "limit", apiName: "$limit" }, { name: "offset", apiName: "$offset" }, { name: "fields", apiName: "$fields" }])],
]);

test("batch_patch resume correctos y fallidos por motivo", async () => {
  const run: InternalRunner = async (_t, args) => (args.entity_id === "b" ? { ok: false, message: "Can not modify mobile devices" } : { ok: true, data: {} });
  const out = await runBatchPatch({ tool: "pcs_patch_by_id", ids: ["a", "b", "c"], operations: [{ op: "replace", path: "/Name", value: "x" }] }, tools, run);
  assert.equal(out.correctos, 2);
  assert.equal(out.fallidos, 1);
  assert.deepEqual(out.motivos, { "Can not modify mobile devices": 1 });
});

test("batch_patch dry_run lee el valor actual sin modificar", async () => {
  const calls: string[] = [];
  const run: InternalRunner = async (t, args) => { calls.push(t.name); return { ok: true, data: { Name: `PC-${String(args.entity_id)}`, Notes: "n" } }; };
  const out = await runBatchPatch({ tool: "pcs_patch_by_id", ids: ["a"], operations: [{ op: "replace", path: "/Notes", value: "x" }], dry_run: true }, tools, run);
  assert.deepEqual(calls, ["pcs_get_by_id"]);
  assert.deepEqual((out.estado_actual as { actual: unknown }[])[0]?.actual, { Notes: "n" });
});

test("count_by pagina y agrupa", async () => {
  const all = Array.from({ length: 2500 }, (_, i) => ({ OsName: i % 3 === 0 ? "Windows 11" : i % 3 === 1 ? "Windows 10" : null }));
  const run: InternalRunner = async (_t, args) => ({ ok: true, data: all.slice(args.offset as number, (args.offset as number) + (args.limit as number)) });
  const out = await runCountBy({ tool: "pcs_get", field: "OsName" }, tools, run);
  assert.equal(out.registros_contados, 2500);
  assert.equal(out.completo, true);
  assert.deepEqual(out.recuento, { "Windows 11": 834, "Windows 10": 833, "(vacío)": 833 });
});

test("batch_patch se detiene si la API no admite más y devuelve los pendientes", async () => {
  let calls = 0;
  const limited: InternalRunner = async () => (++calls <= 3 ? { ok: true, data: {} } : { ok: false, message: "Límite de uso superado (429)", notProcessed: true });
  const ids = Array.from({ length: 20 }, (_, i) => `id${i}`);
  const out = await runBatchPatch({ tool: "pcs_patch_by_id", ids, operations: [{ op: "replace", path: "/Name", value: "x" }] }, tools, limited);
  assert.equal(out.correctos, 3);
  assert.equal(out.fallidos, 0);
  assert.equal((out.pendientes as string[]).length, 17);
  assert.ok(calls <= 5, `no debe seguir llamando: ${calls}`);
  assert.match(String(out.aviso), /429/);
});
