import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { flushPendingWrites, initMetrics, recordCall } from "./store.js";

// En archivo aparte (no store.test.ts): initMetrics() cambia estado de módulo (logPath, límites
// de rotación) y node:test ejecuta cada fichero de test en un proceso propio, así que esto no
// afecta a las pruebas que ya corren con el store por defecto (sin fichero en disco).

test("el fichero de métricas rota al superar METRICS_LOG_MAX_BYTES y respeta METRICS_LOG_MAX_FILES", async () => {
  const dir = await mkdtemp(join(tmpdir(), "mcp-metrics-rotation-"));
  const logPath = join(dir, "metrics.jsonl");
  try {
    // METRICS_LOG_MAX_BYTES tiene un piso de 64 KiB (MIN_LOG_MAX_BYTES en store.ts): un valor
    // menor se redondearía a ese piso y la rotación nunca se dispararía con pocas líneas.
    await initMetrics({
      METRICS_LOG_PATH: logPath,
      METRICS_LOG_MAX_BYTES: "65536",
      METRICS_LOG_MAX_FILES: "2",
    });

    const base = { method: "GET", path: "/api/Incidents", durationMs: 1, outcome: "ok" as const };
    // Cada línea JSON ronda ~130-140 bytes: con un límite de 64 KiB hacen falta ~1500 líneas
    // para forzar varias rotaciones y ejercitar de verdad el tope de METRICS_LOG_MAX_FILES.
    for (let i = 0; i < 1500; i++) {
      recordCall({ ...base, ts: Date.now(), tool: "rotation_test", instance: "zz-rotacion" });
    }

    await flushPendingWrites();

    const files = await readdir(dir);
    assert.ok(files.includes("metrics.jsonl"), "debe seguir existiendo el fichero activo");
    assert.ok(files.includes("metrics.jsonl.1"), "debe existir al menos un fichero rotado");
    assert.equal(files.includes("metrics.jsonl.3"), false, "no debe guardar más rotados que METRICS_LOG_MAX_FILES");
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
