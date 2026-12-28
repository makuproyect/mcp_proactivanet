/**
 * Limitador de peticiones hacia la API de Proactivanet.
 *
 * Todas las llamadas del MCP (tools individuales, batch_patch, count_by) pasan por aquí antes de
 * salir. Hay UN limitador por Proactivanet de destino (esquema + host + basePath), no por id de
 * instancia: destinos distintos no se afectan entre sí, y dos instancias que apuntan al mismo
 * (o una recreada desde /admin) comparten cupo.
 *
 * Controla simultaneidad, peticiones por minuto (ventana deslizante) y separación mínima entre
 * salidas. Lo que no cabe espera en cola; si no va a salir a tiempo se rechaza SIN enviarlo. Tras un
 * 429 o 503 el destino queda en pausa el tiempo que indique Retry-After. No reintenta nunca.
 *
 * El cupo vive en memoria: es por proceso, y no ve lo que otras aplicaciones envían a la misma API.
 */
import { ProactivanetClientError } from "./errors.js";

type Env = Readonly<Record<string, string | undefined>>;

export interface LimiterConfig {
  maxConcurrent: number;
  maxConcurrentWrites: number;
  maxPerMinute: number;
  maxWritesPerMinute: number;
  /** Espera máxima en cola antes de rechazar sin enviar. */
  maxWaitMs: number;
}

/**
 * Valores medidos el 24-12-2026 (docs/APRENDIZAJES_USO.md): la mitad del ritmo de lectura probado
 * sin errores (600/min) y el ritmo de escritura probado (60/min).
 */
export const DEFAULT_LIMITS: Readonly<LimiterConfig> = Object.freeze({
  maxConcurrent: 5,
  maxConcurrentWrites: 2,
  maxPerMinute: 300,
  maxWritesPerMinute: 60,
  maxWaitMs: 25_000,
});

/** Sufijos de las variables: PROACTIVANET_<sufijo>, o PROACTIVANET_<ID>_<sufijo> por instancia. */
export const LIMIT_ENV_SUFFIXES = [
  "MAX_CONCURRENT", "MAX_CONCURRENT_WRITES", "MAX_PER_MINUTE", "MAX_WRITES_PER_MINUTE", "MAX_QUEUE_SECONDS",
] as const;

/** Un minuto más 1 s de margen: la red puede juntar en el servidor lo que aquí salió separado. */
const WINDOW_MS = 61_000;
/** Separación mínima: como mucho 5 peticiones y 2 escrituras por segundo, salvo límites mayores. */
const MIN_INTERVAL_MS = 200;
const MIN_WRITE_INTERVAL_MS = 500;
const PAUSE_429_MS = 30_000;
const PAUSE_503_MS = 10_000;
/** Una cuota mensual puede dar un Retry-After de días: se vuelve a probar cada 15 min por si la amplían. */
const MAX_PAUSE_MS = 15 * 60_000;

/** La petición no llegó a enviarse: se puede repetir sin riesgo de duplicar nada. */
export class RequestNotSentError extends ProactivanetClientError {
  constructor(message: string) {
    super(message);
    this.name = "RequestNotSentError";
  }
}

export function limitsFromEnv(env: Env): LimiterConfig {
  const read = (suffix: (typeof LIMIT_ENV_SUFFIXES)[number], fallback: number): number => {
    const raw = env[`PROACTIVANET_${suffix}`]?.trim();
    if (!raw) return fallback;
    const n = Number(raw);
    if (!Number.isInteger(n) || n < 1) {
      throw new ProactivanetClientError(`PROACTIVANET_${suffix} debe ser un número entero mayor que 0.`);
    }
    return n;
  };
  return {
    maxConcurrent: read("MAX_CONCURRENT", DEFAULT_LIMITS.maxConcurrent),
    maxConcurrentWrites: read("MAX_CONCURRENT_WRITES", DEFAULT_LIMITS.maxConcurrentWrites),
    maxPerMinute: read("MAX_PER_MINUTE", DEFAULT_LIMITS.maxPerMinute),
    maxWritesPerMinute: read("MAX_WRITES_PER_MINUTE", DEFAULT_LIMITS.maxWritesPerMinute),
    maxWaitMs: read("MAX_QUEUE_SECONDS", DEFAULT_LIMITS.maxWaitMs / 1000) * 1000,
  };
}

interface Waiting {
  write: boolean;
  deadline: number;
  start: () => void;
  reject: (err: Error) => void;
}

/** Cupo de un tipo de petición (todas, o solo escrituras). */
class Quota {
  active = 0;
  private sent: number[] = [];

  /** Momento a partir del cual cabe otra; Infinity si depende de que termine una en curso. */
  availableAt(now: number, maxConcurrent: number, perMinute: number, minInterval: number): number {
    if (this.active >= maxConcurrent) return Infinity;
    while (this.sent.length > 0 && (this.sent[0] as number) <= now - WINDOW_MS) this.sent.shift();
    const last = this.sent.at(-1);
    const bySpacing = last === undefined ? now : last + Math.min(minInterval, WINDOW_MS / perMinute);
    const oldest = this.sent[this.sent.length - perMinute];
    return Math.max(now, bySpacing, oldest === undefined ? now : oldest + WINDOW_MS);
  }

  take(now: number): void {
    this.active++;
    this.sent.push(now);
  }
}

export class RequestLimiter {
  private readonly all = new Quota();
  private readonly writes = new Quota();
  private queue: Waiting[] = [];
  private pausedUntil = 0;
  private pauseStatus = 0;
  private timer: NodeJS.Timeout | undefined;
  private limits: LimiterConfig;

  constructor(limits: LimiterConfig = DEFAULT_LIMITS) {
    this.limits = { ...limits };
  }

  get config(): Readonly<LimiterConfig> {
    return this.limits;
  }

  /** Dos instancias con el mismo destino y límites distintos: se aplica el más estricto de cada uno. */
  tighten(other: LimiterConfig): void {
    for (const key of Object.keys(this.limits) as (keyof LimiterConfig)[]) {
      this.limits[key] = Math.min(this.limits[key], other[key]);
    }
  }

  /** Ejecuta fn cuando haya cupo, o lanza RequestNotSentError sin ejecutarla. */
  async run<T>(write: boolean, fn: () => Promise<T>): Promise<T> {
    await new Promise<void>((start, reject) => {
      this.queue.push({ write, deadline: Date.now() + this.limits.maxWaitMs, start, reject });
      this.pump();
    });
    try {
      return await fn();
    } finally {
      this.all.active--;
      if (write) this.writes.active--;
      this.pump();
    }
  }

  /** Respuesta 429/503 del servidor: nadie más sale hacia este destino hasta que pase la pausa. */
  pause(status: number, retryAfterSeconds: number | undefined): void {
    const fallback = status === 429 ? PAUSE_429_MS : PAUSE_503_MS;
    const ms = Math.min(MAX_PAUSE_MS, retryAfterSeconds === undefined ? fallback : retryAfterSeconds * 1000);
    const until = Date.now() + ms;
    if (until <= this.pausedUntil) return;
    this.pausedUntil = until;
    this.pauseStatus = status;
    this.pump();
  }

  private notSent(now: number): RequestNotSentError {
    const seconds = Math.ceil((this.pausedUntil - now) / 1000);
    const reason = seconds > 0
      ? `Proactivanet respondió ${this.pauseStatus} hace poco y el MCP ha pausado las llamadas a esta instancia. Espere ${seconds} s antes de repetirla.`
      : `el MCP ya está al ritmo máximo configurado para esta instancia (${this.limits.maxPerMinute} peticiones y ` +
        `${this.limits.maxWritesPerMinute} escrituras por minuto). Espere unos 30 s y lance menos llamadas a la vez.`;
    return new RequestNotSentError(`Petición NO enviada (no hay riesgo de duplicado al repetirla): ${reason}`);
  }

  private pump(): void {
    clearTimeout(this.timer);
    this.timer = undefined;
    const now = Date.now();
    let wake = Infinity;
    const keep: Waiting[] = [];
    for (const item of this.queue) {
      const l = this.limits;
      let at = Math.max(this.pausedUntil, this.all.availableAt(now, l.maxConcurrent, l.maxPerMinute, MIN_INTERVAL_MS));
      if (item.write) {
        at = Math.max(at, this.writes.availableAt(now, l.maxConcurrentWrites, l.maxWritesPerMinute, MIN_WRITE_INTERVAL_MS));
      }
      if (now >= item.deadline || this.pausedUntil > item.deadline) {
        item.reject(this.notSent(now));
      } else if (at <= now) {
        this.all.take(now);
        if (item.write) this.writes.take(now);
        item.start();
      } else {
        keep.push(item);
        wake = Math.min(wake, at, item.deadline);
      }
    }
    this.queue = keep;
    if (wake !== Infinity) this.timer = setTimeout(() => this.pump(), Math.max(1, Math.ceil(wake - now)));
  }
}

const shared = new Map<string, RequestLimiter>();

/** Limitador del destino indicado, compartido por todos los clientes de este proceso. */
export function sharedLimiter(baseUrl: string, limits: LimiterConfig): RequestLimiter {
  const key = baseUrl.toLowerCase();
  let limiter = shared.get(key);
  if (limiter) {
    limiter.tighten(limits);
  } else {
    limiter = new RequestLimiter(limits);
    shared.set(key, limiter);
  }
  return limiter;
}
