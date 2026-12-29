import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import type { GetPromptResult } from "@modelcontextprotocol/sdk/types.js";
import { allTools } from "../tools/generated/index.js";
import { getCatalogAnalysisPrompt } from "./catalog-analysis.js";

const textOf = (prompt: GetPromptResult): string => (prompt.messages[0]?.content as { text: string }).text;

test("arquitectura_catalogo usa los valores por defecto y pide confirmar antes de escribir", () => {
  const text = textOf(getCatalogAnalysisPrompt());
  assert.match(text, /últimos 90 días/);
  assert.match(text, /≥ 5 tickets/);
  assert.match(text, /Otros,General,Varios,Sin categorizar,Pendiente/);
  assert.match(text, /count_by/);
  assert.match(text, /pedir confirmación explícita/);
});

test("arquitectura_catalogo respeta los argumentos dados", () => {
  const text = textOf(getCatalogAnalysisPrompt({ dias: "30", umbral: "8", categorias_genericas: "Miscelánea", conector: "panet-demo" }));
  assert.match(text, /últimos 30 días/);
  assert.match(text, /BETWEEN\(hoy-30d, hoy\)/);
  assert.match(text, /≥ 8 tickets/);
  assert.match(text, /panet-demo/);
  assert.doesNotMatch(text, /Otros,General/);
});

test("arquitectura_catalogo solo pide tools y campos que existen", () => {
  const text = textOf(getCatalogAnalysisPrompt());
  const fieldsOf = (name: string): string[] => {
    const tool = allTools.find((t) => t.name === name);
    assert.ok(tool, `no existe la tool ${name}`);
    const props = tool.inputSchema.properties as Record<string, { items?: { enum?: string[] } }>;
    return props.fields?.items?.enum ?? [];
  };
  const requested = [...text.matchAll(/(categories_get|incidents_get)\b[^\n]*?fields=\[([^\]]+)\]/g)];
  assert.deepEqual(requested.map((m) => m[1]), ["categories_get", "incidents_get"]);
  for (const [, tool, fields] of requested) {
    for (const field of (fields as string).split(",")) assert.ok(fieldsOf(tool as string).includes(field), `${tool}: ${field}`);
  }
  for (const tool of ["incidents_get", "problems_get", "rfcs_get"]) assert.ok(fieldsOf(tool).includes("PadCategories_id"), tool);
  fieldsOf("incidents_get_activities_by_id");
});

test("el servidor publica arquitectura_catalogo por MCP", async () => {
  const dir = await mkdtemp(join(tmpdir(), "panet-prompt-"));
  const client = new Client({ name: "test", version: "1.0.0" });
  try {
    await client.connect(new StdioClientTransport({
      command: process.execPath,
      args: ["--import", import.meta.resolve("tsx"), fileURLToPath(new URL("../server.ts", import.meta.url))],
      cwd: dir,
      env: { PATH: process.env.PATH ?? "", PROACTIVANET_TOKEN: "t", PROACTIVANET_HOST: "panet.invalid", METRICS_LOG_PATH: join(dir, "metrics.jsonl") },
      stderr: "ignore",
    }));
    const { prompts } = await client.listPrompts();
    assert.deepEqual(prompts.map((p) => p.name).sort(), ["analisis_kb", "arquitectura_catalogo", "informe_auditoria"]);
    const prompt = await client.getPrompt({ name: "arquitectura_catalogo", arguments: { dias: "45" } });
    assert.match(textOf(prompt), /últimos 45 días/);
  } finally {
    await client.close();
    await rm(dir, { recursive: true, force: true });
  }
});
