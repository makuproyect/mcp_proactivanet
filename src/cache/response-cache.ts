/**
 * Caché opcional en memoria de las respuestas GET de Proactivanet.
 *
 * Desactivada por defecto. Se activa con CACHE_TTL_SECONDS > 0 (p. ej. 60): una misma consulta
 * (misma instancia, mismo endpoint, mismos parámetros) repetida dentro de su plazo se responde
 * desde memoria sin llamar a la API.
 *
 * El plazo depende de cuánto cambia cada tipo de elemento (tag del swagger, ver CACHE_CLASSES):
 * - operativo (incidencias, problemas, cambios, tareas...): CACHE_TTL_SECONDS.
 * - inventario (PCs, dispositivos, software, CIs, usuarios...; cambian con cada inventario):
 *   CACHE_TTL_INVENTORY_SECONDS (default 300).
 * - catálogo (tipos, estados, prioridades, categorías, campos personalizados, ubicaciones...;
 *   configuración que casi nunca cambia): CACHE_TTL_CATALOG_SECONDS (default 1800).
 * - CACHE_TTL_OVERRIDES="Incidents=15,Pcs=900,Auth=0": segundos por tag; 0 = no cachear ese tag.
 * Con CACHE_TTL_SECONDS=0 (o sin definir) la caché está apagada entera, sean cuales sean las demás.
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
  readonly ttlSeconds: number;
  readonly cacheClass: string;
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
  ttlSeconds: number;
  cacheClass: string;
  storedAt: number;
  expiresAt: number;
  hits: number;
  lastHitAt: number | null;
  bytes: number;
}

export interface CacheStats {
  enabled: boolean;
  ttlSeconds: number;
  ttlByClass: { operativo: number; inventario: number; catalogo: number; overrides: Record<string, number> };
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

export type CacheClass = "operativo" | "inventario" | "catalogo" | "sin cache";

/** Tags (recursos del swagger) por clase. Los que no aparecen son "operativo". */
const CACHE_CLASSES: Readonly<Record<string, CacheClass>> = Object.fromEntries([
  ...[
    "AvailabilityViews", "CapacityViews", "Calendars", "Categories", "Classifications", "CITypes",
    "CMDBRelationTypes", "CMDBStatus", "ComputerModels", "Config", "ContractTypes", "ContractsCriticalities",
    "ContractsCurrencies", "ContractsPayModes", "ContractsPayPeriods", "CustomFields", "DeviceModels",
    "DeviceTypes", "Domains", "Groups", "HardwareClassificationRules", "HardwareClassifications",
    "HardwareStatus", "Impacts", "IncidentActionTypes", "InventoryEventsTypes", "LocationRules", "Locations",
    "OS", "OSFamilies", "OUs", "Priorities", "ProblemsSources", "RFCsCABs", "RFCsSources", "Roles",
    "Rotations", "RuleSets", "SLAs", "SoftwareCategories", "Sources", "Status", "SuppliersCriticalities",
    "SuppliersTypes", "Table", "TasksMilestonesStatus", "Types", "Urgencies", "Vendors", "Workflows",
  ].map((tag) => [tag, "catalogo" as const]),
  ...[
    "CIs", "Clusters", "CloudAvailabilityZones", "CloudInstances", "CloudRegions", "CloudVPCs", "Contracts",
    "Customers", "DBMS", "Devices", "DRPs", "InventoryEvents", "Kbs", "Logins", "Mobiles", "MobilesPolicies",
    "MTAs", "NetDiscover", "Networks", "Pcs", "Portfolio", "Processors", "Risks", "SDPackages", "Software",
    "Suppliers", "Technicians", "Threats", "Users", "WindowsKBs", "WindowsUpdates",
  ].map((tag) => [tag, "inventario" as const]),
  ["Auth", "sin cache" as const],
]);

export function cacheClassOf(tag: string): CacheClass {
  return CACHE_CLASSES[tag] ?? "operativo";
}

function parseOverrides(raw: string | undefined): Map<string, number> {
  const out = new Map<string, number>();
  for (const part of (raw ?? "").split(",")) {
    const item = part.trim();
    if (!item) continue;
    const match = /^([A-Za-z0-9_]+)\s*=\s*(\d+)$/.exec(item);
    if (!match) throw new Error(`CACHE_TTL_OVERRIDES: "${item}" no es Tag=segundos (p. ej. Incidents=15).`);
    out.set((match[1] as string).toLowerCase(), Number(match[2]));
  }
  return out;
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
    /** TTL de la clase "operativo" (CACHE_TTL_SECONDS). 0 = caché apagada. */
    readonly ttlSeconds: number,
    readonly maxEntries = 500,
    readonly maxBytes = 20 * 1024 * 1024,
    private readonly now: () => number = Date.now,
    readonly inventoryTtlSeconds = 300,
    readonly catalogTtlSeconds = 1800,
    private readonly overrides: ReadonlyMap<string, number> = new Map(),
  ) {}

  /** TTL en segundos para un tag (recurso) y su clase. 0 = no se cachea. */
  ttlFor(tag: string): { seconds: number; cacheClass: CacheClass | "ajuste" } {
    if (!this.enabled) return { seconds: 0, cacheClass: cacheClassOf(tag) };
    const override = this.overrides.get(tag.toLowerCase());
    if (override !== undefined) return { seconds: override, cacheClass: "ajuste" };
    const cacheClass = cacheClassOf(tag);
    const seconds = cacheClass === "catalogo" ? this.catalogTtlSeconds
      : cacheClass === "inventario" ? this.inventoryTtlSeconds
        : cacheClass === "sin cache" ? 0
          : this.ttlSeconds;
    return { seconds, cacheClass };
  }

  /** Resumen de TTL por clase y ajustes, para el log de arranque y el dashboard. */
  ttlSummary(): { operativo: number; inventario: number; catalogo: number; overrides: Record<string, number> } {
    return {
      operativo: this.ttlSeconds,
      inventario: this.inventoryTtlSeconds,
      catalogo: this.catalogTtlSeconds,
      overrides: Object.fromEntries(this.overrides),
    };
  }

  /** Lanza si las variables no son números válidos. ttl 0 = desactivada. */
  static fromEnv(env: Env): ResponseCache {
    const ttl = positiveInt(env.CACHE_TTL_SECONDS, 0, "CACHE_TTL_SECONDS");
    const maxEntries = Math.max(1, positiveInt(env.CACHE_MAX_ENTRIES, 500, "CACHE_MAX_ENTRIES"));
    const maxMb = Math.max(1, positiveInt(env.CACHE_MAX_MB, 20, "CACHE_MAX_MB"));
    const inventory = positiveInt(env.CACHE_TTL_INVENTORY_SECONDS, 300, "CACHE_TTL_INVENTORY_SECONDS");
    const catalog = positiveInt(env.CACHE_TTL_CATALOG_SECONDS, 1800, "CACHE_TTL_CATALOG_SECONDS");
    return new ResponseCache(ttl, maxEntries, maxMb * 1024 * 1024, Date.now, inventory, catalog, parseOverrides(env.CACHE_TTL_OVERRIDES));
  }

  get enabled(): boolean {
    return this.ttlSeconds > 0;
  }

  static key(instance: string, endpoint: string): string {
    return `${instance}\u0000${endpoint}`;
  }

  /** Devuelve la respuesta guardada (y su antigüedad en ms) o undefined. Cuenta hit/miss. */
  get(instance: string, endpoint: string): { response: CachedResponse; ageMs: number; ttlSeconds: number } | undefined {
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
    return { response: entry.response, ageMs: now - entry.storedAt, ttlSeconds: entry.ttlSeconds };
  }

  /** `tag`: recurso del swagger (decide el TTL, ver ttlFor). */
  set(instance: string, tool: string, endpoint: string, response: CachedResponse, tag = ""): void {
    if (!this.enabled) return;
    const { seconds, cacheClass } = this.ttlFor(tag);
    if (seconds <= 0) return;
    const bytes = Buffer.byteLength(JSON.stringify(response.data ?? null), "utf8") + endpoint.length;
    if (bytes > this.maxBytes / 4) return; // una sola respuesta enorme no debe vaciar el resto
    const key = ResponseCache.key(instance, endpoint);
    const previous = this.entries.get(key);
    if (previous) this.delete(key, previous);
    const now = this.now();
    this.entries.set(key, {
      instance, tool, endpoint, response, bytes, ttlSeconds: seconds, cacheClass,
      storedAt: now,
      expiresAt: now + seconds * 1000,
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
        ttlSeconds: e.ttlSeconds, cacheClass: e.cacheClass,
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
      ttlByClass: this.ttlSummary(),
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
