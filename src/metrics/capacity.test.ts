import { test } from "node:test";
import assert from "node:assert/strict";

import { MAX_CAPACITY, MIN_CAPACITY, computeMetricsCapacity } from "./capacity.js";

const MB = 1024 * 1024;
const GB = 1024 * MB;

test("capacidad: METRICS_MEMORY_CAPACITY manda sobre el cálculo", () => {
  const d = computeMetricsCapacity({ METRICS_MEMORY_CAPACITY: "50000" }, { totalBytes: 1 * GB, heapLimitBytes: 1 * GB });
  assert.deepEqual([d.capacity, d.source], [50000, "env"]);
});

test("capacidad: usa el límite del contenedor y reserva para el sistema", () => {
  // Contenedor de 1 GB: reserva 512 MB, quedan 512 MB; 5 % = 25,6 MB -> 26.214 eventos.
  const d = computeMetricsCapacity({}, { totalBytes: 64 * GB, constrainedBytes: 1 * GB, heapLimitBytes: 4 * GB });
  assert.equal(d.source, "auto");
  assert.equal(d.capacity, Math.floor((512 * MB * 0.05) / 1024));
  assert.match(d.detail, /contenedor 1024 MB/);
});

test("capacidad: no pasa del heap de Node ni del tope", () => {
  const big = computeMetricsCapacity({}, { totalBytes: 256 * GB, heapLimitBytes: 64 * GB });
  assert.equal(big.capacity, MAX_CAPACITY);
  // Heap de 512 MB en una máquina enorme: manda el heap (5 % de 512 MB).
  const heapBound = computeMetricsCapacity({}, { totalBytes: 64 * GB, heapLimitBytes: 512 * MB });
  assert.equal(heapBound.capacity, Math.floor((512 * MB * 0.05) / 1024));
});

test("capacidad: con poca memoria se queda en el mínimo", () => {
  const d = computeMetricsCapacity({}, { totalBytes: 520 * MB, heapLimitBytes: 4 * GB });
  assert.equal(d.capacity, MIN_CAPACITY);
});

test("capacidad: reserva y porcentaje configurables", () => {
  // 8 GB - 1 GB de reserva = 7 GB; 0,5 % = 35,8 MB -> 36.700 eventos.
  const d = computeMetricsCapacity(
    { METRICS_MEMORY_RESERVE_MB: "1024", METRICS_MEMORY_PERCENT: "0.5" },
    { totalBytes: 8 * GB, heapLimitBytes: 16 * GB },
  );
  assert.equal(d.capacity, Math.floor((7 * GB * 0.005) / 1024));
});
