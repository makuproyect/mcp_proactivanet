import { test } from "node:test";
import assert from "node:assert/strict";
import { getKnownInstances, getRecentCalls, getSummary, getTimeSeries, recordCall } from "./store.js";

test("las métricas se filtran por instancia y la lista de instancias no se filtra", () => {
  const now = Date.now();
  const base = { method: "GET", path: "/api/Incidents", durationMs: 100, outcome: "ok" as const };
  recordCall({ ...base, ts: now - 1000, tool: "incidents_get", instance: "zz-uno" });
  recordCall({ ...base, ts: now - 900, tool: "incidents_get", instance: "zz-uno" });
  recordCall({ ...base, ts: now - 800, tool: "pcs_get", instance: "zz-dos" });

  assert.ok(getKnownInstances().includes("zz-uno"));
  assert.ok(getKnownInstances().includes("zz-dos"));
  assert.equal(getSummary(now - 5000, "zz-uno").totalCalls, 2);
  assert.equal(getSummary(now - 5000, "zz-dos").totalCalls, 1);
  assert.equal(getSummary(now - 5000).totalCalls >= 3, true);
  assert.deepEqual(getRecentCalls(10, now - 5000, false, "zz-dos").map((e) => e.tool), ["pcs_get"]);
  const series = getTimeSeries(1, 60, now, "zz-uno");
  assert.equal(series.buckets.reduce((a, b) => a + b.calls, 0), 2);
});
