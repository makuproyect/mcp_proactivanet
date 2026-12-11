/**
 * Caché opcional en memoria de las respuestas GET de Proactivanet.
 *
 * Desactivada por defecto. Se activa con CACHE_TTL_SECONDS > 0 (p. ej. 60): una misma consulta
 * (misma instancia, mismo endpoint, mismos parámetros) repetida dentro de ese plazo se responde
 * desde memoria sin llamar a la API.
 *
 * Reglas:
 * - Solo GET con respuesta correcta. Los errores nunca se guardan.
 * - Cualquier escritura correcta (POST/PUT/PATCH/DELETE) en una instancia vacía la caché de esa
 *   instancia: así nunca se sirve una lista anterior a un cambio hecho por el propio MCP. Los
 *   cambios hechos por otros (consola de Proactivanet, otros usuarios) pueden tardar hasta el TTL
 *   en verse.
 * - Límites: CACHE_MAX_ENTRIES (default 500) y CACHE_MAX_MB (default 20). Al superarlos se
 *   descartan las entradas usadas hace más tiempo (LRU).
 * - Solo memoria: un reinicio la vacía. Nunca se escribe en disco.
 *
 * El dashboard (/dashboard) muestra qué endpoints hay guardados y permite vaciarla.
 * AVISO: las claves incluyen los valores de los filtros (p. ej. un nombre buscado); solo se
 * muestran en el dashboard, que exige login y no se publica a Internet.
 */

import type { PaginationInfo } from "../client/proactivanet-client.js";

type Env = Readonly<Record<string, string | undefined>>;

export interface CachedResponse {
  readonly status: number;
  readonly data: unknown;
  readonly pagination?: PaginationInfo;
  /** Lo que tardó la llamada real a Proactivanet; sirve para estimar el tiempo ahorrado. */
  readonly originalMs?: number;
}

interface Entry {
  readonly instance: string;
  readonly tool: string;
  /** Método + ruta con valores + query, para mostrar (p. ej. "GET /api/Pcs?$limit=1"). */
  readonly endpoint: string;
  readonly response: CachedResponse;
  readonly bytes: number;
  readonly storedAt: number;
  readonly expiresAt: number;
  hits: number;
  lastHitAt: number | null;
}

export interface CacheEntryView {
  instance: string;
  tool: string;
  endpoint: string;
  status: number;
  storedAt: number;
  expiresAt: number;
  hits: number;
  lastHitAt: number | null;
  bytes: number;
}

export interface CacheStats {
  enabled: boolean;
  ttlSeconds: number;
  maxEntries: number;
  maxBytes: number;
  entries: number;
  bytes: number;
  hits: number;
  misses: number;
  /** Entradas borradas por escrituras en la instancia. */
  invalidations: number;
  /** Vaciados manuales desde el dashboard. */
  clears: number;
  sinceTs: number;
}

function positiveInt(raw: string | undefined, fallback: number, name: string): number {
  const trimmed = raw?.trim();
  if (!trimmed) return fallback;
  if (!/^\d+$/.test(trimmed)) throw new Error(`${name} debe ser un número entero >= 0 (valor: "${trimmed}").`);
  return Number(trimmed);
}

export class ResponseCache {
  private readonly entries = new Map<string, Entry>();
  private totalBytes = 0;
  private hits = 0;
  private misses = 0;
  private invalidations = 0;
  private clears = 0;
  private readonly sinceTs = Date.now();

  constructor(
    readonly ttlSeconds: number,
    readonly maxEntries = 500,
    readonly maxBytes = 20 * 1024 * 1024,
    private readonly now: () => number = Date.now,
  ) {}

  /** Lanza si las variables no son números válidos. ttl 0 = desactivada. */
  static fromEnv(env: Env): ResponseCache {
    const ttl = positiveInt(env.CACHE_TTL_SECONDS, 0, "CACHE_TTL_SECONDS");
    const maxEntries = Math.max(1, positiveInt(env.CACHE_MAX_ENTRIES, 500, "CACHE_MAX_ENTRIES"));
    const maxMb = Math.max(1, positiveInt(env.CACHE_MAX_MB, 20, "CACHE_MAX_MB"));
    return new ResponseCache(ttl, maxEntries, maxMb * 1024 * 1024);
  }

  get enabled(): boolean {
    return this.ttlSeconds > 0;
  }

  static key(instance: string, endpoint: string): string {
    return `${instance}\u0000${endpoint}`;
  }

  /** Devuelve la respuesta guardada (y su antigüedad en ms) o undefined. Cuenta hit/miss. */
  get(instance: string, endpoint: string): { response: CachedResponse; ageMs: number } | undefined {
    if (!this.enabled) return undefined;
    const key = ResponseCache.key(instance, endpoint);
    const entry = this.entries.get(key);
    const now = this.now();
    if (!entry || entry.expiresAt <= now) {
      if (entry) this.delete(key, entry);
      this.misses++;
      return undefined;
    }
    // LRU: reinsertar la mueve al final del orden de inserción del Map.
    this.entries.delete(key);
    this.entries.set(key, entry);
    entry.hits++;
    entry.lastHitAt = now;
    this.hits++;
    return { response: entry.response, ageMs: now - entry.storedAt };
  }

  set(instance: string, tool: string, endpoint: string, response: CachedResponse): void {
    if (!this.enabled) return;
    const bytes = Buffer.byteLength(JSON.stringify(response.data ?? null), "utf8") + endpoint.length;
    if (bytes > this.maxBytes / 4) return; // una sola respuesta enorme no debe vaciar el resto
    const key = ResponseCache.key(instance, endpoint);
    const previous = this.entries.get(key);
    if (previous) this.delete(key, previous);
    const now = this.now();
    this.entries.set(key, {
      instance, tool, endpoint, response, bytes,
      storedAt: now,
      expiresAt: now + this.ttlSeconds * 1000,
      hits: 0,
      lastHitAt: null,
    });
    this.totalBytes += bytes;
    this.evict();
  }

  /** Vacía las entradas de una instancia (tras una escritura). Devuelve cuántas borró. */
  invalidateInstance(instance: string): number {
    let removed = 0;
    for (const [key, entry] of this.entries) {
      if (entry.instance === instance) {
        this.delete(key, entry);
        removed++;
      }
    }
    this.invalidations += removed;
    return removed;
  }

  /** Vaciado manual (dashboard). Devuelve cuántas entradas borró. */
  clear(): number {
    const removed = this.entries.size;
    this.entries.clear();
    this.totalBytes = 0;
    this.clears++;
    return removed;
  }

  private delete(key: string, entry: Entry): void {
    this.entries.delete(key);
    this.totalBytes -= entry.bytes;
  }

  private evict(): void {
    const now = this.now();
    for (const [key, entry] of this.entries) {
      if (entry.expiresAt <= now) this.delete(key, entry);
    }
    for (const [key, entry] of this.entries) {
      if (this.entries.size <= this.maxEntries && this.totalBytes <= this.maxBytes) break;
      this.delete(key, entry);
    }
  }

  /** Entradas vigentes, la más reciente primero. */
  list(): CacheEntryView[] {
    const now = this.now();
    const out: CacheEntryView[] = [];
    for (const e of this.entries.values()) {
      if (e.expiresAt <= now) continue;
      out.push({
        instance: e.instance, tool: e.tool, endpoint: e.endpoint, status: e.response.status,
        storedAt: e.storedAt, expiresAt: e.expiresAt, hits: e.hits, lastHitAt: e.lastHitAt, bytes: e.bytes,
      });
    }
    return out.sort((a, b) => b.storedAt - a.storedAt);
  }

  stats(): CacheStats {
    const live = this.list();
    return {
      enabled: this.enabled,
      ttlSeconds: this.ttlSeconds,
      maxEntries: this.maxEntries,
      maxBytes: this.maxBytes,
      entries: live.length,
      bytes: live.reduce((sum, e) => sum + e.bytes, 0),
      hits: this.hits,
      misses: this.misses,
      invalidations: this.invalidations,
      clears: this.clears,
      sinceTs: this.sinceTs,
    };
  }
}

/** Texto del endpoint con valores, para clave y para mostrar: "GET /api/Pcs/123?$limit=1&$sort=Name". */
export function describeEndpoint(
  method: string,
  path: string,
  pathParams: Readonly<Record<string, string | number>>,
  query: Readonly<Record<string, unknown>>,
): string {
  const filled = path.replace(/\{([^}]+)\}/g, (_, name: string) => {
    const value = pathParams[name];
    return value === undefined ? `{${name}}` : encodeURIComponent(String(value));
  });
  const parts = Object.keys(query)
    .sort()
    .filter((k) => query[k] !== undefined && query[k] !== null)
    .map((k) => {
      const v = query[k];
      return `${k}=${Array.isArray(v) ? v.map(String).join(",") : String(v)}`;
    });
  return `${method.toUpperCase()} ${filled}${parts.length > 0 ? `?${parts.join("&")}` : ""}`;
}
