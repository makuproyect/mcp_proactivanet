import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { initMetrics, recordCall } from "./store.js";

// En archivo aparte (no store.test.ts): initMetrics() cambia estado de módulo (logPath, límites
// de rotación) y node:test ejecuta cada fichero de test en un proceso propio, así que esto no
// afecta a las pruebas que ya corren con el store por defecto (sin fichero en disco).

async function waitUntil(check: () => Promise<boolean>, timeoutMs = 4000, stepMs = 25): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (await check()) return;
    await delay(stepMs);
  }
  throw new Error("Tiempo de espera agotado esperando la rotación del fichero de métricas.");
}

test("el fichero de métricas rota al superar METRICS_LOG_MAX_BYTES y respeta METRICS_LOG_MAX_FILES", async () => {
  const dir = await mkdtemp(join(tmpdir(), "mcp-metrics-rotation-"));
  const logPath = join(dir, "metrics.jsonl");
  try {
    await initMetrics({
      METRICS_LOG_PATH: logPath,
      METRICS_LOG_MAX_BYTES: "300",
      METRICS_LOG_MAX_FILES: "2",
    });

    const base = { method: "GET", path: "/api/Incidents", durationMs: 1, outcome: "ok" as const };
    // Cada línea JSON ronda ~100-120 bytes: con un límite de 300 bytes, unas pocas llamadas ya
    // deben forzar más de una rotación.
    for (let i = 0; i < 40; i++) {
      recordCall({ ...base, ts: Date.now(), tool: "rotation_test", instance: "zz-rotacion" });
    }

    await waitUntil(async () => (await readdir(dir)).includes("metrics.jsonl.1"));

    const files = await readdir(dir);
    assert.ok(files.includes("metrics.jsonl"), "debe seguir existiendo el fichero activo");
    assert.ok(files.includes("metrics.jsonl.1"), "debe existir al menos un fichero rotado");
    assert.equal(files.includes("metrics.jsonl.3"), false, "no debe guardar más rotados que METRICS_LOG_MAX_FILES");
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
