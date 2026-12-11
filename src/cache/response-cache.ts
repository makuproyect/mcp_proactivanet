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
 *   CACHE_TTL_INVENTORY_SECONDS (default 900). Incluye la vista completa de PCs y dispositivos.
 * - catálogo (tipos, estados, prioridades, categorías, campos personalizados, ubicaciones...;
 *   configuración que casi nunca cambia): CACHE_TTL_CATALOG_SECONDS (default 1800).
 * - histórico: listados de tickets archivados (Archived=true) o solo en estados finales
 *   (Status=Closed, Rejected...): CACHE_TTL_HISTORY_SECONDS (default 3600). Lo archivado además
 *   sobrevive a las escrituras de su ámbito (solo cae si la escritura lleva su id); las listas
 *   de cerrados sí se invalidan (cerrar un ticket desde el MCP las cambia).
 * - CACHE_TTL_OVERRIDES="Incidents=15,Pcs=900,Auth=0": segundos por tag; 0 = no cachear ese tag.
 * Con CACHE_TTL_SECONDS=0 (o sin definir) la caché está apagada entera, sean cuales sean las demás.
 *
 * Reglas:
 * - Solo GET con respuesta correcta. Los errores nunca se guardan.
 * - Una escritura correcta (POST/PUT/PATCH/DELETE) desde el MCP borra (ver invalidateForWrite):
 *   las entradas de su recurso, las de los recursos de su mismo ámbito (WRITE_SCOPES) y cualquier
 *   entrada cuya ruta contenga el id escrito. Los catálogos de otros recursos se conservan. Una
 *   escritura en un catálogo o en un recurso sin ámbito vacía la instancia entera. Así no se sirve
 *   nada que el propio MCP haya podido cambiar. Los cambios hechos por otros (consola, otros
 *   usuarios) pueden tardar hasta el TTL en verse.
 * - Cada fallo de caché se clasifica (nueva, caducada, invalidada, otros parámetros) para el
 *   dashboard: explica por qué una consulta fue a la API.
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
  readonly tag: string;
  /** Método + ruta con valores + query, para mostrar (p. ej. "GET /api/Pcs?$limit=1"). */
  readonly endpoint: string;
  readonly response: CachedResponse;
  readonly ttlSeconds: number;
  readonly cacheClass: string;
  /** Archivado: no lo borran las escrituras del ámbito, solo las que llevan su id. */
  readonly durable: boolean;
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
  ttlByClass: { operativo: number; inventario: number; catalogo: number; historico: number; overrides: Record<string, number> };
  maxEntries: number;
  maxBytes: number;
  entries: number;
  bytes: number;
  hits: number;
  misses: number;
  /** Fallos por motivo: por qué la consulta tuvo que ir a la API. */
  missReasons: Record<MissReason, number>;
  /** Entradas borradas por escrituras en la instancia. */
  invalidations: number;
  /** Vaciados manuales desde el dashboard. */
  clears: number;
  sinceTs: number;
}

export type CacheClass = "operativo" | "inventario" | "catalogo" | "histórico" | "sin cache";

/** Estados finales de incidencias, problemas y cambios (filtro Status). */
const FINAL_STATUSES = new Set(["closed", "rejected", "closedandsolved", "closednotsolved"]);

/**
 * Consulta de histórico: "archivado" (Archived=true) o "cerrados" (Status solo con estados
 * finales y sin pedir archivados=false explícito). undefined si no lo es.
 */
export function historyKind(endpoint: string): "archivado" | "cerrados" | undefined {
  const q = endpoint.indexOf("?");
  if (!endpoint.startsWith("GET ") || q < 0) return undefined;
  const params = new URLSearchParams(endpoint.slice(q + 1));
  if ((params.get("Archived") ?? "").toLowerCase() === "true") return "archivado";
  const status = params.get("Status");
  if (status) {
    const values = status.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
    if (values.length > 0 && values.every((v) => FINAL_STATUSES.has(v))) return "cerrados";
  }
  return undefined;
}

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

/**
 * Ámbitos de escritura: una escritura en un recurso invalida también los recursos de sus ámbitos,
 * porque sus respuestas incluyen datos relacionados (p. ej. las incidencias de un usuario, el
 * software de un PC). Conservador: ante la duda, el recurso va en el ámbito.
 */
const WRITE_SCOPES: ReadonlyArray<readonly string[]> = [
  // Tickets y conocimiento
  ["Incidents", "Problems", "RFCs", "TasksMilestones", "QuickIssues", "Kbs", "Users", "Technicians", "Groups", "Customers"],
  // Inventario de hardware y software
  ["Pcs", "Devices", "Mobiles", "Software", "SoftwareCategories", "HardwareClassifications", "WindowsKBs",
    "WindowsUpdates", "Logins", "InventoryEvents", "NetDiscover", "SDPackages", "Users", "CIs", "DBMS", "Clusters", "Suppliers", "Locations"],
  // CMDB, servicios, contratos y riesgos
  ["CIs", "Portfolio", "Classifications", "Categories", "Contracts", "Suppliers", "Customers", "Risks", "Threats",
    "MTAs", "DRPs", "AvailabilityViews", "CapacityViews", "Pcs", "Devices", "Mobiles"],
];

/** Recursos cuya caché invalida una escritura en `tag`, o null = toda la instancia. */
export function tagsInvalidatedBy(tag: string): Set<string> | null {
  const scopes = WRITE_SCOPES.filter((scope) => scope.includes(tag));
  if (scopes.length === 0 || cacheClassOf(tag) === "catalogo") return null;
  return new Set(scopes.flat());
}

export type MissReason = "nueva" | "caducada" | "invalidada por escritura" | "otros parámetros";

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
  private readonly missReasons: Record<MissReason, number> = {
    "nueva": 0, "caducada": 0, "invalidada por escritura": 0, "otros parámetros": 0,
  };
  /** Claves borradas por escrituras (para clasificar el siguiente fallo). Acotado. */
  private readonly invalidatedKeys = new Set<string>();
  /** Claves que caducaron (idem). Acotado. */
  private readonly expiredKeys = new Set<string>();
  /** "instancia + método + ruta sin query" de lo guardado: detecta "otros parámetros". */
  private readonly seenPaths = new Set<string>();
  private invalidations = 0;
  private clears = 0;
  private readonly sinceTs = Date.now();

  constructor(
    /** TTL de la clase "operativo" (CACHE_TTL_SECONDS). 0 = caché apagada. */
    readonly ttlSeconds: number,
    readonly maxEntries = 500,
    readonly maxBytes = 50 * 1024 * 1024,
    private readonly now: () => number = Date.now,
    readonly inventoryTtlSeconds = 900,
    readonly catalogTtlSeconds = 1800,
    private readonly overrides: ReadonlyMap<string, number> = new Map(),
    readonly historyTtlSeconds = 3600,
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
  ttlSummary(): { operativo: number; inventario: number; catalogo: number; historico: number; overrides: Record<string, number> } {
    return {
      operativo: this.ttlSeconds,
      inventario: this.inventoryTtlSeconds,
      catalogo: this.catalogTtlSeconds,
      historico: this.historyTtlSeconds,
      overrides: Object.fromEntries(this.overrides),
    };
  }

  /** Lanza si las variables no son números válidos. ttl 0 = desactivada. */
  static fromEnv(env: Env): ResponseCache {
    const ttl = positiveInt(env.CACHE_TTL_SECONDS, 0, "CACHE_TTL_SECONDS");
    const maxEntries = Math.max(1, positiveInt(env.CACHE_MAX_ENTRIES, 500, "CACHE_MAX_ENTRIES"));
    const maxMb = Math.max(1, positiveInt(env.CACHE_MAX_MB, 50, "CACHE_MAX_MB"));
    const inventory = positiveInt(env.CACHE_TTL_INVENTORY_SECONDS, 900, "CACHE_TTL_INVENTORY_SECONDS");
    const catalog = positiveInt(env.CACHE_TTL_CATALOG_SECONDS, 1800, "CACHE_TTL_CATALOG_SECONDS");
    const history = positiveInt(env.CACHE_TTL_HISTORY_SECONDS, 3600, "CACHE_TTL_HISTORY_SECONDS");
    return new ResponseCache(ttl, maxEntries, maxMb * 1024 * 1024, Date.now, inventory, catalog, parseOverrides(env.CACHE_TTL_OVERRIDES), history);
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
      if (entry) {
        this.delete(key, entry);
        remember(this.expiredKeys, key);
      }
      this.misses++;
      this.missReasons[this.missReason(instance, endpoint, key)]++;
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
  private missReason(instance: string, endpoint: string, key: string): MissReason {
    if (this.invalidatedKeys.delete(key)) return "invalidada por escritura";
    if (this.expiredKeys.delete(key)) return "caducada";
    if (this.seenPaths.has(pathKey(instance, endpoint))) return "otros parámetros";
    return "nueva";
  }

  set(instance: string, tool: string, endpoint: string, response: CachedResponse, tag = ""): void {
    if (!this.enabled) return;
    let { seconds, cacheClass } = this.ttlFor(tag) as { seconds: number; cacheClass: string };
    if (seconds <= 0) return; // recurso sin caché (Auth o ajuste a 0)
    const history = historyKind(endpoint);
    if (history && this.historyTtlSeconds > 0) {
      seconds = this.historyTtlSeconds;
      cacheClass = `histórico (${history})`;
    }
    const bytes = Buffer.byteLength(JSON.stringify(response.data ?? null), "utf8") + endpoint.length;
    // Una sola respuesta enorme no debe ocupar más de la mitad (p. ej. una página de 1000 PCs con
    // todos sus campos cabe con el límite por defecto de 50 MB).
    if (bytes > this.maxBytes / 2) return;
    const key = ResponseCache.key(instance, endpoint);
    const previous = this.entries.get(key);
    if (previous) this.delete(key, previous);
    const now = this.now();
    this.entries.set(key, {
      instance, tool, tag, endpoint, response, bytes, ttlSeconds: seconds, cacheClass, durable: history === "archivado",
      storedAt: now,
      expiresAt: now + seconds * 1000,
      hits: 0,
      lastHitAt: null,
    });
    this.totalBytes += bytes;
    this.invalidatedKeys.delete(key);
    this.expiredKeys.delete(key);
    remember(this.seenPaths, pathKey(instance, endpoint));
    this.evict();
  }

  /** Vacía las entradas de una instancia (tras una escritura). Devuelve cuántas borró. */
  invalidateInstance(instance: string): number {
    return this.invalidateWhere((entry) => entry.instance === instance);
  }

  /**
   * Tras una escritura correcta en `tag` con los ids de su ruta: borra las entradas de los recursos
   * de su ámbito (tagsInvalidatedBy) y las que contienen alguno de esos ids. Devuelve cuántas borró.
   */
  invalidateForWrite(instance: string, tag: string, ids: ReadonlyArray<string | number>): number {
    const tags = tagsInvalidatedBy(tag);
    if (tags === null) return this.invalidateInstance(instance);
    const idTexts = ids.map((id) => encodeURIComponent(String(id)).toLowerCase()).filter((id) => id.length >= 8);
    return this.invalidateWhere((entry) => entry.instance === instance && (
      ((tags.has(entry.tag) || entry.tag === "") && !entry.durable) ||
      idTexts.some((id) => entry.endpoint.toLowerCase().includes(id))
    ));
  }

  private invalidateWhere(match: (entry: Entry) => boolean): number {
    let removed = 0;
    for (const [key, entry] of this.entries) {
      if (match(entry)) {
        this.delete(key, entry);
        remember(this.invalidatedKeys, key);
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
      missReasons: { ...this.missReasons },
      invalidations: this.invalidations,
      clears: this.clears,
      sinceTs: this.sinceTs,
    };
  }
}

const MAX_TRACKED_KEYS = 2000;

/** Añade a un Set acotado (descarta los más antiguos). */
function remember(set: Set<string>, key: string): void {
  set.delete(key);
  set.add(key);
  if (set.size > MAX_TRACKED_KEYS) {
    const oldest = set.values().next().value;
    if (oldest !== undefined) set.delete(oldest);
  }
}

/** "instancia + GET /api/Pcs" sin query: identifica el endpoint con independencia de los parámetros. */
function pathKey(instance: string, endpoint: string): string {
  const q = endpoint.indexOf("?");
  return `${instance}\u0000${q >= 0 ? endpoint.slice(0, q) : endpoint}`;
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
