import { test } from "node:test";
import assert from "node:assert/strict";

import { buildFormData } from "../client/proactivanet-client.js";
import { allTools } from "./generated/index.js";
import { InvalidArgumentsError, buildOperationInput } from "./operation-input.js";
import { unwrappedPatchBody } from "./patch-document.js";

const tool = (name: string) => {
  const t = allTools.find((x) => x.name === name);
  assert.ok(t, name);
  return t;
};
const CF = "3fa85f64-5717-4562-b3fc-2c963f66afa6";

test("custom_field_filters se expande a cf.<id>.value / cf.<id>.view", () => {
  const { query } = buildOperationInput(tool("cis_get"), {
    custom_field_filters: [{ customFieldId: CF, by: "value", filter: ">=,10" }, { customFieldId: CF, by: "view", filter: "Urgente" }],
  });
  assert.deepEqual(query, { [`cf.${CF}.value`]: ">=,10", [`cf.${CF}.view`]: "Urgente" });
  assert.throws(() => buildOperationInput(tool("cis_get"), { custom_field_filters: [{ customFieldId: "x", by: "value", filter: "1" }] }), InvalidArgumentsError);
  // Ninguna tool expone ya un parámetro con el placeholder literal.
  assert.ok(!allTools.some((t) => t.parameters.some((p) => (p.apiName ?? p.name).includes("{customFieldId}"))));
});

test("adjuntos: multipart con el fichero (base64 + nombre) y los metadatos como JSON", async () => {
  const input = buildOperationInput(tool("cis_post_attachments_by_id"), {
    entity_id: CF, FileData: Buffer.from("hola").toString("base64"), FileData_name: "nota.txt", FormData: { Description: "x" },
  });
  assert.equal(input.body, undefined);
  assert.ok(input.multipart);
  const form = buildFormData(input.multipart);
  const file = form.get("FileData") as File;
  assert.equal(file.name, "nota.txt");
  assert.equal(await file.text(), "hola");
  assert.equal(form.get("FormData"), JSON.stringify({ Description: "x" }));
  assert.throws(() => buildOperationInput(tool("cis_post_attachments_by_id"), { entity_id: CF, FileData: "aG9sYQ==", FormData: {} }), /nombre del fichero/);
  assert.throws(() => buildFormData({ fields: {}, files: [{ field: "FileData", fileName: "a", base64: "no es base64!" }] }), /base64/);
});

test("DELETE con body (relaciones de CI) lleva el body", () => {
  const input = buildOperationInput(tool("cis_delete_relations_by_id_by_child_id"), { entity_id: CF, childId: CF, body: { RelationType: "x" } });
  assert.deepEqual(input.body, { RelationType: "x" });
});

test("PATCH de campos personalizados: Key + Value{operations}, y respaldo sin envolver", () => {
  const t = tool("cis_patch_custom_fields_by_id");
  const defs = (t.inputSchema as { $defs: Record<string, { required?: string[] }> }).$defs;
  assert.deepEqual(Object.values(defs).find((d) => d.required?.includes("Key"))?.required, ["Key", "Value"]);
  const ops = [{ op: "replace", path: "/Value", value: "10" }];
  const body = [{ Key: CF, Value: { operations: ops } }];
  assert.deepEqual(unwrappedPatchBody({ method: "PATCH", path: t.path, body }), [{ Key: CF, Value: ops }]);
});

test("schemas: valor de campo personalizado sin tipo fijo, filtros como texto, límites y sort sin colisión", () => {
  const cfValue = (tool("cis_put_custom_fields_by_id_by_child_id").inputSchema as { $defs: Record<string, { properties: Record<string, Record<string, unknown>> }> })
    .$defs["Models.CustomFieldValueSingleDTO"]?.properties.Value;
  assert.equal(cfValue?.type, undefined);
  const problems = tool("problems_get").inputSchema as { properties: Record<string, Record<string, unknown>> };
  assert.equal(problems.properties.CreationDate?.type, "string");
  assert.match(String(problems.properties.CreationDate?.description), /BETWEEN/);
  const ciDto = (tool("cis_post").inputSchema as { $defs: Record<string, { additionalProperties?: boolean; properties: Record<string, Record<string, unknown>> }> }).$defs["Models.CIDTO"];
  assert.equal(ciDto?.additionalProperties, false);
  assert.equal(ciDto?.properties.Name?.maxLength, 1024);
  const priorities = tool("priorities_get");
  assert.deepEqual(priorities.parameters.find((p) => p.apiName === "$sort")?.name, "q_sort");
});
