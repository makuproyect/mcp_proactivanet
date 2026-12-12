import { test } from "node:test";
import assert from "node:assert/strict";

import { ProactivanetApiError } from "../client/errors.js";
import type { CallOperationParams } from "../client/proactivanet-client.js";
import { allTools } from "./generated/index.js";
import { callWithPatchFallback, wrappedPatchOperations } from "./patch-document.js";

const ops = [{ op: "replace", path: "/EndDate", value: "2027-12-31T00:00:00" }];
const patch: CallOperationParams = { method: "PATCH", path: "/api/Contracts/{entity_id}", pathParams: { entity_id: "x" }, body: { operations: ops } };
const formatError = new ProactivanetApiError({ status: 400, message: "Error de validación (400): Could not find member 'operations' on object of type 'PatchDocumentJSON'." });

test("las tools PATCH exponen operations (op/path/value) en el body", () => {
  const tool = allTools.find((t) => t.name === "contracts_patch_by_id");
  assert.ok(tool);
  const defs = (tool.inputSchema as { $defs: Record<string, { required?: string[]; properties?: Record<string, unknown> }> }).$defs;
  assert.deepEqual(defs.PatchDocumentJSON?.required, ["operations"]);
  assert.ok(defs.PatchDocumentJSON?.properties?.operations);
});

test("wrappedPatchOperations solo reconoce PATCH con { operations: [...] }", () => {
  assert.deepEqual(wrappedPatchOperations(patch), ops);
  assert.equal(wrappedPatchOperations({ ...patch, method: "PUT" }), undefined);
  assert.equal(wrappedPatchOperations({ ...patch, body: ops }), undefined);
  assert.equal(wrappedPatchOperations({ ...patch, body: { operations: ops, extra: 1 } }), undefined);
});

test("PATCH aceptado a la primera: una sola llamada con el objeto", async () => {
  const bodies: unknown[] = [];
  const result = await callWithPatchFallback(async (p) => { bodies.push(p.body); return "ok"; }, patch);
  assert.equal(result, "ok");
  assert.deepEqual(bodies, [{ operations: ops }]);
});

test("400 de formato: reintenta una vez con el array sin envolver", async () => {
  const bodies: unknown[] = [];
  let reported: boolean | undefined;
  const result = await callWithPatchFallback(async (p) => {
    bodies.push(p.body);
    if (!Array.isArray(p.body)) throw formatError;
    return "ok";
  }, patch, (worked) => { reported = worked; });
  assert.equal(result, "ok");
  assert.deepEqual(bodies, [{ operations: ops }, ops]);
  assert.equal(reported, true);
});

test("sin reintento ante otros errores (validación de datos, 500, otros métodos)", async () => {
  let calls = 0;
  const dataError = new ProactivanetApiError({ status: 400, message: "La fecha de fin es anterior a la de inicio." });
  await assert.rejects(callWithPatchFallback(async () => { calls++; throw dataError; }, patch), dataError);
  const serverError = new ProactivanetApiError({ status: 500, message: "PatchDocumentJSON" });
  await assert.rejects(callWithPatchFallback(async () => { calls++; throw serverError; }, patch), serverError);
  await assert.rejects(callWithPatchFallback(async () => { calls++; throw formatError; }, { ...patch, method: "POST" }), formatError);
  assert.equal(calls, 3);
});

test("si el array también falla por formato, se devuelve el primer error", async () => {
  const arrayError = new ProactivanetApiError({ status: 400, message: "Cannot deserialize the current JSON array" });
  await assert.rejects(
    callWithPatchFallback(async (p) => { throw Array.isArray(p.body) ? arrayError : formatError; }, patch),
    formatError,
  );
});

test("pistas para errores de negocio conocidos (móviles y stacks)", async () => {
  const { hintForApiError } = await import("./error-hints.js");
  assert.match(hintForApiError('["Can not modify mobile devices"]') ?? "", /mobiles_patch_by_id/);
  assert.match(hintForApiError('["Can not modify stack device"]') ?? "", /pila/);
  assert.match(hintForApiError("No data found on Mobiles with PATCH") ?? "", /ningún elemento en Mobiles/);
  assert.match(hintForApiError('["ElementAssociated_id must have value if AssociatedTo has value"]') ?? "", /MISMA operación/);
  assert.match(hintForApiError('["Can not modify mobile devices"]') ?? "", /mobiles_get filtrando/);
  assert.equal(hintForApiError("Otro error"), undefined);
});

test("pistas para el ciclo de vida y las categorías de Portfolio", async () => {
  const { hintForApiError } = await import("./error-hints.js");
  assert.match(hintForApiError(`["Portfolio does not exists or it's status is incompatible with the action"]`) ?? "", /portfolio_pipeline.*portfolio_construction.*portfolio_production/s);
  assert.match(hintForApiError('["There are at least two categories located within the same route"]') ?? "", /misma rama/);
  assert.match(hintForApiError('["value.PadCategories_id - PadCategories_id: Field value does not exists or is not valid for current status"]') ?? "", /categories_get/);
  assert.match(hintForApiError(`["Portfolio does not exists or it's status is incompatible with the action"]`) ?? "", /SetAsDefault/);
  assert.match(hintForApiError("Internal server error on Incidents -> GET: El objeto que acepta valores Null debe tener un valor.") ?? "", /DESCONOCIDO/);
  assert.match(hintForApiError('["Status not compatible with the CI type"]') ?? "", /cmdbstatus_get/);
  assert.match(hintForApiError('["If ManualWarranty is true, is mandatory set value in WarrantyEndDate"]') ?? "", /otra hora/);
  assert.match(hintForApiError('["Path not found"]') ?? "", /no se puede modificar/);
});
