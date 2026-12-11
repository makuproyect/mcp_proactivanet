import { test } from "node:test";
import assert from "node:assert/strict";

import { allTools } from "./generated/index.js";

// La API de Claude (y otros clientes MCP) descarta la tool entera si alguna propiedad de su
// inputSchema no cumple este patrón. Pasó con "$sort"/"$limit"/... en 361 tools de consulta.
const VALID_PROPERTY_NAME = /^[a-zA-Z0-9_.-]{1,64}$/;

function invalidPropertyNames(schema: unknown, path: string, out: string[]): void {
  if (Array.isArray(schema)) {
    schema.forEach((item, i) => invalidPropertyNames(item, `${path}[${i}]`, out));
    return;
  }
  if (schema === null || typeof schema !== "object") return;
  const record = schema as Record<string, unknown>;
  const props = record.properties;
  if (props && typeof props === "object" && !Array.isArray(props)) {
    for (const key of Object.keys(props)) {
      if (!VALID_PROPERTY_NAME.test(key)) out.push(`${path}.properties["${key}"]`);
    }
  }
  for (const [key, value] of Object.entries(record)) invalidPropertyNames(value, `${path}.${key}`, out);
}

test("todas las propiedades de los inputSchema tienen nombres válidos para clientes MCP", () => {
  const bad: string[] = [];
  for (const tool of allTools) invalidPropertyNames(tool.inputSchema, tool.name, bad);
  assert.deepEqual(bad.slice(0, 10), [], `${bad.length} propiedades inválidas`);
});

test("cada parámetro corresponde a una propiedad del inputSchema", () => {
  for (const tool of allTools) {
    const props = (tool.inputSchema.properties ?? {}) as Record<string, unknown>;
    for (const param of tool.parameters) {
      assert.ok(param.name in props, `${tool.name}: falta la propiedad "${param.name}"`);
      if (param.apiName !== undefined) assert.notEqual(param.apiName, param.name);
    }
  }
});

test("las consultas exponen sort/limit/offset/fields y conservan el nombre real ($sort, ...)", () => {
  const withLimit = allTools.filter((t) => t.parameters.some((p) => p.apiName === "$limit"));
  assert.ok(withLimit.length > 200, `solo ${withLimit.length} tools con $limit`);
  for (const tool of withLimit) {
    const param = tool.parameters.find((p) => p.apiName === "$limit");
    assert.equal(param?.name, "limit", tool.name);
  }
});
