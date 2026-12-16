/**
 * Métricas de las llamadas a tools MCP.
 *
 * Por cada llamada se guardan SOLO metadatos (ver MetricEvent). Nunca se registran el token de
 * Proactivanet, el header Authorization ni el cuerpo de la petición o de la respuesta.
 * Defensa en capas:
 * - quien llama a recordCall() solo pasa esos campos;
 * - recordCall() copia únicamente los campos permitidos (lista blanca) y sanea el texto del error
 *   (quita patrones tipo "Bearer x" / "token=x" y trunca), por si un mensaje trajera credenciales.
 *
 * Almacenamiento:
 * - Buffer en memoria (anillo) con los últimos eventos. Su capacidad se decide en initMetrics()
 *   según la memoria disponible (ver capacity.ts; 2000 hasta entonces). Todas las agregaciones
 *   (getSummary, getTimeSeries, ...) se calculan sobre este buffer.
 * - Fichero JSONL (METRICS_LOG_PATH, default data/metrics.jsonl): cada evento se AÑADE con
 *   appendFile, nunca se reescribe. Al arrancar, initMetrics() carga las últimas
 *   líneas que quepan en el buffer.
 * - Rotación: antes de cada escritura se comprueba el tamaño del fichero (ver rotateIfNeeded());
 *   al superar METRICS_LOG_MAX_BYTES (default 20 MiB) se renombra en cadena metrics.jsonl.1,
 *   .2, ... hasta METRICS_LOG_MAX_FILES (default 5) y se empieza un fichero nuevo. El más
 *   antiguo de la cadena se borra. La comprobación va en la misma cola (writeQueue) que las
 *   escrituras, así que nunca compite con un append en marcha. Solo rota el fichero activo: los
 *   ya rotados (.1, .2, ...) no se vuelven a tocar ni se cargan al arrancar (initMetrics() solo
 *   lee metrics.jsonl).
 *
 * AVISO: el fichero contiene IPs de clientes (en modo HTTP), que son datos personales. Protéjalo
 * en disco. La rotación limita el espacio en disco (METRICS_LOG_MAX_BYTES x METRICS_LOG_MAX_FILES
 * como cota superior) pero no borra los ficheros rotados por antigüedad: si se necesita una
 * retención por tiempo, hay que limpiarlos aparte (p. ej. un cron con find -mtime).
 */

import { appendFile, chmod, mkdir, readFile, rename, stat, unlink } from "node:fs/promises";
import { dirname, resolve } from "node:path";

import { MIN_CAPACITY, computeMetricsCapacity, type CapacityDecision } from "./capacity.js";

export type CallOutcome = "ok" | "error";

export interface MetricEvent {
  /** Epoch en ms del inicio de la llamada. */
  ts: number;
  /** Nombre de la tool MCP, p. ej. "get_incidents". */
  tool: string;
  method: string;
  /** Plantilla de la ruta de la operación, p. ej. "/api/incidents/{incidentId}". Nunca la URL con valores. */
  path: string;
  durationMs: number;
  outcome: CallOutcome;
  httpStatus?: number;
  /** Mensaje de error ya saneado. Nunca el cuerpo de la respuesta. */
  errorMessage?: string;
  /** IP del cliente en modo HTTP; null en stdio. */
  clientIp?: string | null;
  /** Id de instancia (modo multi-instancia, PROACTIVANET_INSTANCES); undefined en modo instancia única o stdio. */
  instance?: string;
  /** true si se respondió desde la caché de consultas (sin llamar a Proactivanet). */
  cached?: boolean;
  /**
   * Ruta real llamada, con los valores de los parámetros de ruta pero SIN querystring
   * (p. ej. "/api/Incidents/7c1e.../sources"). Sirve para saber qué registro falla. Los ids de
   * Proactivanet son GUID; los filtros de búsqueda (que pueden llevar nombres) no se guardan.
   */
  target?: string;
  /** Solo si cached: lo que tardó la llamada real que se evitó (estimación del tiempo ahorrado). */
  savedMs?: number;
  /** Registros devueltos (longitud de la lista, o 1 si es un objeto). Solo llamadas correctas. */
  items?: number;
  /** Tamaño de la respuesta en bytes (JSON). Solo llamadas correctas. */
  bytes?: number;
}

export interface MetricsInitResult {
  /** Fichero donde se añaden los eventos, o null si solo se guarda en memoria. */
  logPath: string | null;
  /** Eventos cargados desde el fichero al arrancar. */
  loaded: number;
  /** Eventos que caben en memoria y cómo se decidió. */
  capacity: CapacityDecision;
}

export interface TimeBucket {
  /** Inicio del bucket, epoch en ms. */
  ts: number;
  calls: number;
  errors: number;
  /** Respondidas desde caché (sin llamar a Proactivanet). */
  cached: number;
  /** Llamadas por método HTTP (GET, POST, PUT, PATCH, DELETE). */
  byMethod: Record<string, number>;
  /** Latencia media de las llamadas del bucket (null si no hubo). */
  avgMs: number | null;
  /** Latencia p95 del bucket (null si no hubo). */
  p95Ms: number | null;
}

export interface TimeSeries {
  bucketMinutes: number;
  windowMinutes: number;
  buckets: TimeBucket[];
}

export interface MetricsSummary {
  /** ts del evento más antiguo del buffer; null si no hay eventos. */
  windowStartTs: number | null;
  /** Estado del buffer en memoria: eventos guardados, máximo y si ya descarta los más antiguos. */
  memory: { stored: number; capacity: number; full: boolean; oldestTs: number | null };
  totalCalls: number;
  errorCount: number;
  /** Fracción entre 0 y 1. */
  errorRate: number;
  p50Ms: number | null;
  p95Ms: number | null;
  /** IPs distintas (solo modo HTTP). */
  uniqueIps: number;
  /** Top 10 de tools por número de llamadas. */
  callsByTool: { tool: string; count: number }[];
  /** Llamadas por instancia (modo multi-instancia); [] si no se usa PROACTIVANET_INSTANCES. */
  callsByInstance: { instance: string; count: number }[];
}

export interface IpActivity {
  ip: string;
  calls: number;
  errors: number;
  /** ts de la última llamada de esa IP. */
  lastTs: number;
}

const DEFAULT_LOG_PATH = "data/metrics.jsonl";
const DEFAULT_LOG_MAX_BYTES = 20 * 1024 * 1024; // 20 MiB
const MIN_LOG_MAX_BYTES = 64 * 1024; // 64 KiB: evita rotar en casi cada escritura por un valor absurdo
const DEFAULT_LOG_MAX_FILES = 5;
const MIN_LOG_MAX_FILES = 1;
const MAX_LOG_MAX_FILES = 50;
const MAX_ERROR_MESSAGE_LENGTH = 300;
const MAX_TOOL_LENGTH = 128;
const MAX_PATH_LENGTH = 256;
const MAX_METHOD_LENGTH = 16;
const MAX_IP_LENGTH = 64;
const MAX_INSTANCE_LENGTH = 40;
const REDACTED = "[REDACTED]";

/** Segunda capa de saneado: credenciales que pudieran colarse en un texto. */
const SENSITIVE_PATTERNS: readonly RegExp[] = [
  /\bbearer\s+[^\s"',;]+/gi,
  /\bauthorization\b\s*[:=]?\s*[^\s"',;]+/gi,
  /\b(?:token|password|passwd|secret|api[_-]?key)\b\s*[:=]\s*[^\s"',;]+/gi,
];

class RingBuffer<T> {
  private readonly slots: (T | undefined)[];
  private nextIndex = 0;
  private count = 0;

  constructor(private readonly capacity: number) {
    this.slots = new Array<T | undefined>(capacity).fill(undefined);
  }

  push(item: T): void {
    this.slots[this.nextIndex] = item;
    this.nextIndex = (this.nextIndex + 1) % this.capacity;
    if (this.count < this.capacity) this.count++;
  }

  get size(): number { return this.count; }
  get max(): number { return this.capacity; }

  /** El elemento más antiguo, o undefined si está vacío. */
  oldest(): T | undefined {
    return this.count === 0 ? undefined : this.slots[this.count < this.capacity ? 0 : this.nextIndex];
  }

  /** Elementos del más antiguo al más reciente. */
  toArray(): T[] {
    const start = this.count < this.capacity ? 0 : this.nextIndex;
    const out: T[] = [];
    for (let i = 0; i < this.count; i++) {
      const item = this.slots[(start + i) % this.capacity];
      if (item !== undefined) out.push(item);
    }
    return out;
  }
}

let buffer = new RingBuffer<MetricEvent>(MIN_CAPACITY);
let logPath: string | null = null;
let logMaxBytes = DEFAULT_LOG_MAX_BYTES;
let logMaxFiles = DEFAULT_LOG_MAX_FILES;
let writeQueue: Promise<void> = Promise.resolve();

function messageOf(err: unknown): string {
  return err instanceof Error ? err.message : "error desconocido";
}

function sanitizeText(text: string, maxLength: number): string {
  let result = text.replace(/\s+/g, " ").trim();
  for (const pattern of SENSITIVE_PATTERNS) {
    result = result.replace(pattern, REDACTED);
  }
  return result.length > maxLength ? `${result.slice(0, maxLength - 3)}...` : result;
}

function finiteOr(value: number, fallback: number): number {
  return Number.isFinite(value) ? value : fallback;
}

/** Copia solo los campos permitidos y los sanea. Cualquier otra propiedad se descarta. */
function toStoredEvent(input: MetricEvent): MetricEvent {
  const event: MetricEvent = {
    ts: Math.trunc(finiteOr(input.ts, 0)),
    tool: sanitizeText(String(input.tool), MAX_TOOL_LENGTH),
    method: sanitizeText(String(input.method), MAX_METHOD_LENGTH),
    path: sanitizeText(String(input.path), MAX_PATH_LENGTH),
    durationMs: Math.max(0, Math.round(finiteOr(input.durationMs, 0) * 10) / 10),
    outcome: input.outcome === "error" ? "error" : "ok",
  };
  if (input.httpStatus !== undefined) {
    event.httpStatus = Math.trunc(finiteOr(input.httpStatus, 0));
  }
  if (input.errorMessage !== undefined) {
    event.errorMessage = sanitizeText(String(input.errorMessage), MAX_ERROR_MESSAGE_LENGTH);
  }
  if (input.clientIp !== undefined) {
    event.clientIp = input.clientIp === null ? null : sanitizeText(String(input.clientIp), MAX_IP_LENGTH);
  }
  if (input.instance !== undefined) {
    event.instance = sanitizeText(String(input.instance), MAX_INSTANCE_LENGTH);
  }
  if (input.cached === true) event.cached = true;
  if (input.target !== undefined) event.target = sanitizeText(String(input.target), MAX_PATH_LENGTH);
  if (input.cached === true && input.savedMs !== undefined && Number.isFinite(input.savedMs)) {
    event.savedMs = Math.max(0, Math.round(input.savedMs * 10) / 10);
  }
  if (input.items !== undefined && Number.isFinite(input.items)) event.items = Math.max(0, Math.trunc(input.items));
  if (input.bytes !== undefined && Number.isFinite(input.bytes)) event.bytes = Math.max(0, Math.trunc(input.bytes));
  return event;
}

function isMetricLike(value: unknown): value is MetricEvent {
  if (value === null || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.ts === "number" &&
    typeof v.tool === "string" &&
    typeof v.durationMs === "number" &&
    (v.outcome === "ok" || v.outcome === "error")
  );
}

/**
 * Si `path` ya alcanza `maxBytes`, lo rota: borra `path.<maxFiles>` (el más antiguo), desplaza
 * `path.<i>` a `path.<i+1>` en cadena y renombra `path` a `path.1`, dejando sitio para que
 * appendFile cree un fichero nuevo. Nunca lanza (solo registra el error): si la rotación falla,
 * se sigue escribiendo en el fichero actual, que simplemente queda más grande de lo deseado.
 */
async function rotateIfNeeded(path: string, maxBytes: number, maxFiles: number): Promise<void> {
  let size: number;
  try {
    size = (await stat(path)).size;
  } catch {
    return; // Aún no existe: nada que rotar.
  }
  if (size < maxBytes) return;

  try {
    await unlink(`${path}.${maxFiles}`).catch(() => undefined);
    for (let i = maxFiles - 1; i >= 1; i--) {
      await rename(`${path}.${i}`, `${path}.${i + 1}`).catch(() => undefined);
    }
    await rename(path, `${path}.1`);
  } catch (err) {
    console.error(`No se pudo rotar el fichero de métricas (${path}): ${messageOf(err)}`);
  }
}

/**
 * Añade una línea al fichero, en serie para mantener el orden (misma cola que la rotación, así
 * nunca compiten). Nunca lanza.
 * mode 0o600 en la creación (el fichero contiene IPs, dato personal): solo el usuario del
 * proceso debe poder leerlo. appendFile solo aplica `mode` si el fichero no existía.
 */
function persist(event: MetricEvent, path: string): void {
  const line = `${JSON.stringify(event)}\n`;
  writeQueue = writeQueue
    .then(() => rotateIfNeeded(path, logMaxBytes, logMaxFiles))
    .then(() => appendFile(path, line, { encoding: "utf8", mode: 0o600 }))
    .catch((err: unknown) => {
      console.error(`No se pudo escribir en el fichero de métricas: ${messageOf(err)}`);
    });
}

/** Solo para tests: espera a que la cola de escritura/rotación a disco esté vacía. */
export async function flushPendingWrites(): Promise<void> {
  await writeQueue;
}

/**
 * Prepara el almacén: dimensiona el buffer según la memoria (ver capacity.ts), fija el fichero de
 * métricas (METRICS_LOG_PATH) y carga en memoria las últimas líneas que quepan si el fichero existe. Nunca lanza: si no se puede crear el
 * directorio, las métricas quedan solo en memoria.
 */
export async function initMetrics(
  env: Readonly<Record<string, string | undefined>> = process.env,
): Promise<MetricsInitResult> {
  const capacity = computeMetricsCapacity(env);
  if (capacity.capacity !== buffer.max) {
    const previous = buffer.toArray();
    buffer = new RingBuffer<MetricEvent>(capacity.capacity);
    for (const e of previous) buffer.push(e);
  }

  const configured = env.METRICS_LOG_PATH?.trim();
  const path = resolve(configured && configured !== "" ? configured : DEFAULT_LOG_PATH);
  logMaxBytes = clampInt(
    envNumber(env.METRICS_LOG_MAX_BYTES),
    MIN_LOG_MAX_BYTES,
    Number.MAX_SAFE_INTEGER,
    DEFAULT_LOG_MAX_BYTES,
  );
  logMaxFiles = clampInt(
    envNumber(env.METRICS_LOG_MAX_FILES),
    MIN_LOG_MAX_FILES,
    MAX_LOG_MAX_FILES,
    DEFAULT_LOG_MAX_FILES,
  );

  try {
    // mode 0o700: el fichero contiene IPs (dato personal); solo el usuario del proceso
    // debe poder listar/entrar al directorio. `mode` en mkdir solo se aplica si el
    // directorio se crea aquí; si ya existía con permisos más laxos, se endurece debajo.
    await mkdir(dirname(path), { recursive: true, mode: 0o700 });
    await chmod(dirname(path), 0o700).catch(() => undefined);
    logPath = path;
  } catch (err) {
    logPath = null;
    console.error(
      `No se pudo crear el directorio de métricas (${dirname(path)}): ${messageOf(err)}. Las métricas solo se guardan en memoria.`,
    );
  }

  let loaded = 0;
  try {
    // Igual que con el directorio: si el fichero ya existía de una ejecución anterior con
    // permisos más laxos, se endurece aquí (appendFile solo fija `mode` al crearlo).
    await chmod(path, 0o600).catch(() => undefined);
    const text = await readFile(path, "utf8");
    const lines = text.split("\n").filter((line) => line.trim() !== "").slice(-buffer.max);
    for (const line of lines) {
      try {
        const parsed: unknown = JSON.parse(line);
        if (isMetricLike(parsed)) {
          buffer.push(toStoredEvent(parsed));
          loaded++;
        }
      } catch {
        // Línea corrupta (p. ej. escritura interrumpida): se omite.
      }
    }
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code !== "ENOENT") {
      console.error(`No se pudo leer el histórico de métricas: ${messageOf(err)}`);
    }
  }

  return { logPath, loaded, capacity };
}

/** Registra una llamada a tool. Nunca lanza. */
export function recordCall(input: MetricEvent): void {
  const event = toStoredEvent(input);
  buffer.push(event);
  if (logPath !== null) persist(event, logPath);
}

function clampInt(value: number, min: number, max: number, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, Math.trunc(value)));
}

/** NaN si la variable no está definida o está en blanco, para que clampInt aplique el fallback. */
function envNumber(raw: string | undefined): number {
  const trimmed = raw?.trim();
  return trimmed && trimmed !== "" ? Number(trimmed) : NaN;
}

function percentile(sorted: readonly number[], p: number): number | null {
  const n = sorted.length;
  if (n === 0) return null;
  const rank = Math.ceil((p / 100) * n);
  const index = Math.min(Math.max(rank - 1, 0), n - 1);
  return sorted[index] ?? null;
}

/**
 * Eventos del buffer, opcionalmente solo los iniciados en o después de `sinceTs` (epoch ms).
 * Lo usa el filtro "Desde" del dashboard (p. ej. para ver si un error deja de aparecer tras un cambio).
 */
function eventsSince(sinceTs?: number, instance?: string): MetricEvent[] {
  const all = buffer.toArray();
  if (sinceTs === undefined && instance === undefined) return all;
  return all.filter((e) => (sinceTs === undefined || e.ts >= sinceTs) && (instance === undefined || e.instance === instance));
}

/** Instancias con llamadas en memoria (para el filtro del dashboard), ordenadas. */
export function getKnownInstances(): string[] {
  const set = new Set<string>();
  for (const e of buffer.toArray()) if (e.instance) set.add(e.instance);
  return [...set].sort();
}

/** Consultas que no llegaron a Proactivanet (caché o error repetido), en total y por tool. */
export interface AvoidedSummary {
  /** Total de llamadas resueltas sin consultar la API. */
  total: number;
  /** Respondidas desde la caché de consultas. */
  fromCache: number;
  /** Errores 5xx repetidos devueltos sin volver a llamar. */
  repeatedErrors: number;
  /** Suma de la duración de las llamadas reales evitadas (estimación del tiempo ahorrado). */
  savedMs: number;
  /** Fracción de las llamadas a tools que se evitaron (0..1). */
  rate: number;
  byTool: { tool: string; avoided: number; savedMs: number }[];
}

function summarizeAvoided(all: readonly MetricEvent[]): AvoidedSummary {
  let fromCache = 0;
  let repeatedErrors = 0;
  let savedMs = 0;
  const perTool = new Map<string, { avoided: number; savedMs: number }>();
  for (const e of all) {
    if (!e.cached) continue;
    if (e.outcome === "ok") fromCache++;
    else repeatedErrors++;
    savedMs += e.savedMs ?? 0;
    const row = perTool.get(e.tool) ?? { avoided: 0, savedMs: 0 };
    row.avoided++;
    row.savedMs += e.savedMs ?? 0;
    perTool.set(e.tool, row);
  }
  const total = fromCache + repeatedErrors;
  return {
    total,
    fromCache,
    repeatedErrors,
    savedMs: Math.round(savedMs),
    rate: all.length === 0 ? 0 : total / all.length,
    byTool: [...perTool.entries()]
      .map(([tool, r]) => ({ tool, avoided: r.avoided, savedMs: Math.round(r.savedMs) }))
      .sort((a, b) => b.avoided - a.avoided || a.tool.localeCompare(b.tool))
      .slice(0, 10),
  };
}

/** Rendimiento y volumen por método, código, recurso y tool, para el dashboard. */
export interface PerformanceSummary {
  avgMs: number | null;
  p99Ms: number | null;
  maxMs: number | null;
  /** Llamadas que llegaron a Proactivanet (no respondidas desde caché ni error repetido). */
  apiCalls: number;
  /** Latencias solo de las llamadas reales a la API. */
  apiP50Ms: number | null;
  apiP95Ms: number | null;
  itemsReturned: number;
  bytesReturned: number;
  byMethod: { method: string; calls: number; errors: number; cached: number; avgMs: number | null; p95Ms: number | null; items: number }[];
  byStatus: { group: string; count: number }[];
  byResource: { resource: string; calls: number; errors: number; avgMs: number | null; items: number }[];
  toolStats: { tool: string; calls: number; errors: number; avgMs: number | null; p95Ms: number | null; items: number }[];
  /** Histograma de latencias de las llamadas reales a la API. */
  latencyBuckets: { label: string; count: number }[];
}

const METHOD_ORDER = ["GET", "POST", "PUT", "PATCH", "DELETE"];
const LATENCY_EDGES: ReadonlyArray<[number, string]> = [
  [100, "< 100 ms"], [300, "100–300 ms"], [1000, "0,3–1 s"], [3000, "1–3 s"], [Infinity, "> 3 s"],
];

function avg(values: readonly number[]): number | null {
  return values.length === 0 ? null : Math.round(values.reduce((a, b) => a + b, 0) / values.length);
}

/** "/api/Pcs/{entity_id}/logins" -> "Pcs". */
function resourceOf(path: string): string {
  const parts = path.split("/").filter(Boolean);
  return (parts[0] === "api" ? parts[1] : parts[0]) ?? "—";
}

function summarizePerformance(all: readonly MetricEvent[]): PerformanceSummary {
  const durations = all.map((e) => e.durationMs).sort((a, b) => a - b);
  const api = all.filter((e) => !e.cached);
  const apiDurations = api.map((e) => e.durationMs).sort((a, b) => a - b);

  type Acc = { calls: number; errors: number; cached: number; items: number; durations: number[] };
  const group = (key: (e: MetricEvent) => string): Map<string, Acc> => {
    const map = new Map<string, Acc>();
    for (const e of all) {
      const k = key(e);
      const row = map.get(k) ?? { calls: 0, errors: 0, cached: 0, items: 0, durations: [] };
      row.calls++;
      if (e.outcome === "error") row.errors++;
      if (e.cached) row.cached++;
      row.items += e.items ?? 0;
      if (!e.cached) row.durations.push(e.durationMs);
      map.set(k, row);
    }
    return map;
  };
  const p95 = (d: number[]) => percentile([...d].sort((a, b) => a - b), 95);

  const byMethod = [...group((e) => e.method.toUpperCase()).entries()]
    .map(([method, r]) => ({ method, calls: r.calls, errors: r.errors, cached: r.cached, avgMs: avg(r.durations), p95Ms: p95(r.durations), items: r.items }))
    .sort((a, b) => {
      const ia = METHOD_ORDER.indexOf(a.method), ib = METHOD_ORDER.indexOf(b.method);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.method.localeCompare(b.method);
    });

  const statusCount = new Map<string, number>();
  for (const e of all) {
    const g = e.cached ? (e.outcome === "ok" ? "caché" : "error repetido")
      : e.httpStatus === undefined ? (e.outcome === "ok" ? "2xx" : "sin respuesta")
        : `${Math.floor(e.httpStatus / 100)}xx`;
    statusCount.set(g, (statusCount.get(g) ?? 0) + 1);
  }
  const statusOrder = ["2xx", "caché", "4xx", "5xx", "error repetido", "sin respuesta"];
  const byStatus = [...statusCount.entries()]
    .map(([g, count]) => ({ group: g, count }))
    .sort((a, b) => {
      const rank = (g: string) => (statusOrder.includes(g) ? statusOrder.indexOf(g) : 99);
      return rank(a.group) - rank(b.group) || a.group.localeCompare(b.group);
    });

  const byResource = [...group((e) => resourceOf(e.path)).entries()]
    .map(([resource, r]) => ({ resource, calls: r.calls, errors: r.errors, avgMs: avg(r.durations), items: r.items }))
    .sort((a, b) => b.calls - a.calls || a.resource.localeCompare(b.resource))
    .slice(0, 12);

  const toolStats = [...group((e) => e.tool).entries()]
    .map(([tool, r]) => ({ tool, calls: r.calls, errors: r.errors, avgMs: avg(r.durations), p95Ms: p95(r.durations), items: r.items }))
    .sort((a, b) => b.calls - a.calls || a.tool.localeCompare(b.tool))
    .slice(0, 50);

  const latencyBuckets = LATENCY_EDGES.map(([, label]) => ({ label, count: 0 }));
  for (const d of apiDurations) {
    const i = LATENCY_EDGES.findIndex(([edge]) => d < edge);
    const bucket = latencyBuckets[i < 0 ? latencyBuckets.length - 1 : i];
    if (bucket) bucket.count++;
  }

  return {
    avgMs: avg(durations),
    p99Ms: percentile(durations, 99),
    maxMs: durations.length === 0 ? null : (durations[durations.length - 1] ?? null),
    apiCalls: api.length,
    apiP50Ms: percentile(apiDurations, 50),
    apiP95Ms: percentile(apiDurations, 95),
    itemsReturned: all.reduce((s, e) => s + (e.items ?? 0), 0),
    bytesReturned: all.reduce((s, e) => s + (e.bytes ?? 0), 0),
    byMethod,
    byStatus,
    byResource,
    toolStats,
    latencyBuckets,
  };
}

export function getSummary(sinceTs?: number, instance?: string): MetricsSummary & { cachedCalls: number; avoided: AvoidedSummary; performance: PerformanceSummary } {
  const all = eventsSince(sinceTs, instance);
  const durations = all.map((e) => e.durationMs).sort((a, b) => a - b);
  const errorCount = all.filter((e) => e.outcome === "error").length;
  const perTool = new Map<string, number>();
  const perInstance = new Map<string, number>();
  const ips = new Set<string>();
  for (const e of all) {
    perTool.set(e.tool, (perTool.get(e.tool) ?? 0) + 1);
    if (e.clientIp) ips.add(e.clientIp);
    if (e.instance) perInstance.set(e.instance, (perInstance.get(e.instance) ?? 0) + 1);
  }
  const callsByTool = [...perTool.entries()]
    .map(([tool, count]) => ({ tool, count }))
    .sort((a, b) => b.count - a.count || a.tool.localeCompare(b.tool))
    .slice(0, 10);
  const callsByInstance = [...perInstance.entries()]
    .map(([instance, count]) => ({ instance, count }))
    .sort((a, b) => b.count - a.count || a.instance.localeCompare(b.instance));

  return {
    windowStartTs: all[0]?.ts ?? null,
    memory: { stored: buffer.size, capacity: buffer.max, full: buffer.size >= buffer.max, oldestTs: buffer.oldest()?.ts ?? null },
    totalCalls: all.length,
    errorCount,
    errorRate: all.length === 0 ? 0 : errorCount / all.length,
    p50Ms: percentile(durations, 50),
    p95Ms: percentile(durations, 95),
    uniqueIps: ips.size,
    callsByTool,
    callsByInstance,
    cachedCalls: all.filter((e) => e.cached && e.outcome === "ok").length,
    avoided: summarizeAvoided(all),
    performance: summarizePerformance(all),
  };
}

/**
 * Serie temporal para graficar: buckets alineados al reloj de `bucketMinutes` minutos que cubren
 * los últimos `windowMinutes` minutos (incluido el bucket en curso). Los buckets sin llamadas
 * aparecen con 0. Valores fuera de rango se acotan (bucket 1..60, ventana bucket..1440).
 */
export function getTimeSeries(bucketMinutes = 1, windowMinutes = 60, nowMs: number = Date.now(), instance?: string): TimeSeries {
  const bucket = clampInt(bucketMinutes, 1, 60, 1);
  const window = clampInt(windowMinutes, bucket, 24 * 60, 60);
  const bucketMs = bucket * 60_000;
  const count = Math.ceil(window / bucket);
  const end = (Math.floor(nowMs / bucketMs) + 1) * bucketMs;
  const start = end - count * bucketMs;

  const buckets: TimeBucket[] = Array.from({ length: count }, (_, i) => ({
    ts: start + i * bucketMs,
    calls: 0,
    errors: 0,
    cached: 0,
    byMethod: {},
    avgMs: null,
    p95Ms: null,
  }));
  const durations: number[][] = buckets.map(() => []);
  for (const e of buffer.toArray()) {
    if (e.ts < start || e.ts >= end) continue;
    if (instance !== undefined && e.instance !== instance) continue;
    const index = Math.floor((e.ts - start) / bucketMs);
    const target = buckets[index];
    if (!target) continue;
    target.calls++;
    if (e.outcome === "error") target.errors++;
    if (e.cached) target.cached++;
    else durations[index]?.push(e.durationMs);
    const method = e.method.toUpperCase();
    target.byMethod[method] = (target.byMethod[method] ?? 0) + 1;
  }
  buckets.forEach((b, i) => {
    const d = (durations[i] ?? []).sort((x, y) => x - y);
    b.avgMs = avg(d);
    b.p95Ms = percentile(d, 95);
  });
  return { bucketMinutes: bucket, windowMinutes: window, buckets };
}

/** Llamadas más lentas, de mayor a menor duración. */
export function getSlowestCalls(limit = 20, sinceTs?: number, instance?: string): MetricEvent[] {
  return eventsSince(sinceTs, instance)
    .sort((a, b) => b.durationMs - a.durationMs)
    .slice(0, clampInt(limit, 1, 500, 20));
}

/** Errores más recientes primero. */
export function getRecentErrors(limit = 50, sinceTs?: number, instance?: string): MetricEvent[] {
  const max = clampInt(limit, 1, 500, 50);
  const all = eventsSince(sinceTs, instance);
  const out: MetricEvent[] = [];
  for (let i = all.length - 1; i >= 0 && out.length < max; i--) {
    const e = all[i];
    if (e && e.outcome === "error") out.push(e);
  }
  return out;
}

/** IPs que más han llamado (solo modo HTTP; en stdio no hay IP). */
export function getTopIps(limit = 10, sinceTs?: number, instance?: string): IpActivity[] {
  const byIp = new Map<string, IpActivity>();
  for (const e of eventsSince(sinceTs, instance)) {
    if (!e.clientIp) continue;
    let row = byIp.get(e.clientIp);
    if (!row) {
      row = { ip: e.clientIp, calls: 0, errors: 0, lastTs: e.ts };
      byIp.set(e.clientIp, row);
    }
    row.calls++;
    if (e.outcome === "error") row.errors++;
    if (e.ts > row.lastTs) row.lastTs = e.ts;
  }
  return [...byIp.values()]
    .sort((a, b) => b.calls - a.calls || b.lastTs - a.lastTs)
    .slice(0, clampInt(limit, 1, 500, 10));
}

/** Registro cronológico de llamadas (la más reciente primero), opcionalmente solo errores. */
export function getRecentCalls(limit = 100, sinceTs?: number, onlyErrors = false, instance?: string): MetricEvent[] {
  const max = clampInt(limit, 1, 500, 100);
  const all = eventsSince(sinceTs, instance);
  const out: MetricEvent[] = [];
  for (let i = all.length - 1; i >= 0 && out.length < max; i--) {
    const e = all[i];
    if (e && (!onlyErrors || e.outcome === "error")) out.push(e);
  }
  return out;
}
