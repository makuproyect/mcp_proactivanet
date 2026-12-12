/**
 * Cuántos eventos de métricas caben en memoria, calculado al arrancar según la memoria de la
 * máquina o del contenedor, dejando una reserva para el sistema operativo y el resto del proceso.
 *
 *   sistema    = límite del contenedor (cgroup, process.constrainedMemory) o, si no hay, RAM total
 *   reserva    = METRICS_MEMORY_RESERVE_MB, o por defecto el mayor de 512 MB y el 25 % del sistema
 *   disponible = sistema − reserva, sin pasar del límite del heap de Node (heap_size_limit)
 *   capacidad  = disponible × METRICS_MEMORY_PERCENT (5 % por defecto) ÷ 1 KB por evento
 *
 * El resultado se acota entre MIN_CAPACITY y MAX_CAPACITY: por debajo, el dashboard no tendría
 * histórico útil; por encima, el coste es de CPU, no de memoria: cada refresco del dashboard
 * (cada 10 s) recalcula los indicadores sobre todo el buffer y bloquea el proceso mientras tanto
 * (medido: ~25 ms con 20.000 eventos, ~50 ms con 50.000, ~300 ms con 200.000).
 * METRICS_MEMORY_CAPACITY fija el número a mano y se salta el cálculo y el tope.
 *
 * 1 KB por evento es conservador: un evento típico ocupa unos 370 bytes en el heap (medido con
 * 100.000 eventos realistas); el resto cubre las copias temporales que hacen las agregaciones.
 */
import { totalmem } from "node:os";
import { getHeapStatistics } from "node:v8";

export const MIN_CAPACITY = 2000;
export const MAX_CAPACITY = 50_000;
export const BYTES_PER_EVENT = 1024;
const MB = 1024 * 1024;
const DEFAULT_MIN_RESERVE = 512 * MB;
const DEFAULT_RESERVE_FRACTION = 0.25;
const DEFAULT_PERCENT = 5;

export interface MemoryProbe {
  /** RAM total de la máquina, en bytes. */
  totalBytes: number;
  /** Límite del contenedor en bytes, o 0/undefined si no hay. */
  constrainedBytes?: number;
  /** Límite del heap de V8, en bytes. */
  heapLimitBytes: number;
}

export interface CapacityDecision {
  capacity: number;
  /** "env": fijada con METRICS_MEMORY_CAPACITY; "auto": calculada con la memoria. */
  source: "env" | "auto";
  /** Explicación de una línea para el log de arranque. */
  detail: string;
}

export function probeMemory(): MemoryProbe {
  const constrained = (process as { constrainedMemory?: () => number | undefined }).constrainedMemory?.();
  return {
    totalBytes: totalmem(),
    constrainedBytes: typeof constrained === "number" ? constrained : undefined,
    heapLimitBytes: getHeapStatistics().heap_size_limit,
  };
}

function positiveNumber(raw: string | undefined): number | undefined {
  if (raw === undefined || raw.trim() === "") return undefined;
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 ? n : undefined;
}

const mb = (bytes: number): string => `${Math.round(bytes / MB)} MB`;

export function computeMetricsCapacity(
  env: Readonly<Record<string, string | undefined>> = process.env,
  probe: MemoryProbe = probeMemory(),
): CapacityDecision {
  const fixed = positiveNumber(env.METRICS_MEMORY_CAPACITY);
  if (fixed !== undefined) {
    const capacity = Math.min(1_000_000, Math.max(100, Math.trunc(fixed)));
    return { capacity, source: "env", detail: `fijada con METRICS_MEMORY_CAPACITY` };
  }

  // Un límite de cgroup mayor que la RAM física significa "sin límite real".
  const constrained = probe.constrainedBytes && probe.constrainedBytes > 0 && probe.constrainedBytes < probe.totalBytes
    ? probe.constrainedBytes
    : undefined;
  const system = constrained ?? probe.totalBytes;
  const reserveMb = positiveNumber(env.METRICS_MEMORY_RESERVE_MB);
  const reserve = reserveMb !== undefined
    ? reserveMb * MB
    : Math.max(DEFAULT_MIN_RESERVE, system * DEFAULT_RESERVE_FRACTION);
  const available = Math.max(0, Math.min(system - reserve, probe.heapLimitBytes));
  const percent = Math.min(50, positiveNumber(env.METRICS_MEMORY_PERCENT) ?? DEFAULT_PERCENT);
  const raw = Math.floor((available * percent) / 100 / BYTES_PER_EVENT);
  const capacity = Math.min(MAX_CAPACITY, Math.max(MIN_CAPACITY, raw));

  const limits = raw > MAX_CAPACITY ? ` (tope ${MAX_CAPACITY})` : raw < MIN_CAPACITY ? ` (mínimo ${MIN_CAPACITY})` : "";
  return {
    capacity,
    source: "auto",
    detail:
      `${constrained ? "contenedor" : "RAM"} ${mb(system)} − reserva ${mb(reserve)}, heap ${mb(probe.heapLimitBytes)}` +
      ` → ${percent} % de ${mb(available)}${limits}`,
  };
}
