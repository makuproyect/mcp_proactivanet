/**
 * Tools propias del MCP (no son operaciones de la API): se apoyan en las tools generadas.
 * - batch_patch: el mismo PATCH sobre una lista de ids, con dry_run y respuesta breve.
 * - count_by: recuento de un listado agrupado por un campo, paginando en el servidor.
 */

import type { Tool } from "@modelcontextprotocol/sdk/types.js";

import type { ToolArguments } from "./operation-input.js";
import { InvalidArgumentsError } from "./operation-input.js";
import type { ToolDefinition } from "./types.js";

/** Resultado de ejecutar una tool generada desde otra tool. */
export interface InternalRun {
  ok: boolean;
  /** Datos de la API (ya sin Links ni nulos) si ok. */
  data?: unknown;
  /** Mensaje de error (con su pista) si !ok. */
  message?: string;
  /** La API no llegó a procesarla (429, o el limitador no la envió): se puede repetir sin riesgo. */
  notProcessed?: boolean;
  cached?: boolean;
}

export type InternalRunner = (tool: ToolDefinition, args: ToolArguments) => Promise<InternalRun>;

export const BATCH_PATCH_MAX_IDS = 200;
const READ_CONCURRENCY = 4;
const WRITE_CONCURRENCY = 2;
/** Pasado este tiempo no se empiezan más elementos: muchos clientes MCP cortan la llamada hacia los 60 s. */
const BATCH_BUDGET_MS = 40_000;
const COUNT_PAGE = 1000;
const COUNT_MAX_RECORDS_DEFAULT = 20_000;
const COUNT_MAX_RECORDS_LIMIT = 100_000;
/** Valores distintos que se listan; el resto se resume en "otros". */
const COUNT_MAX_VALUES = 100;

const OPERATIONS_SCHEMA = {
  type: "array",
  minItems: 1,
  description: "Operaciones a aplicar a cada elemento, igual que en el PATCH individual: [{\"op\":\"replace\",\"path\":\"/PanLocations_id\",\"value\":\"<uuid>\"}].",
  items: {
    type: "object",
    additionalProperties: false,
    required: ["op", "path"],
    properties: {
      op: { type: "string", enum: ["add", "remove", "replace"] },
      path: { type: "string", description: "Propiedad con barra inicial: \"/Name\"." },
      value: { description: "Nuevo valor (se omite con remove)." },
    },
  },
};

export const BATCH_PATCH_TOOL: Tool = {
  name: "batch_patch",
  description:
    "Aplica el MISMO PATCH a varios elementos de un recurso (hasta 200 ids), al ritmo que admite la instancia. Devuelve un resumen breve: " +
    "correctos, fallidos y el motivo de cada fallo. Si no da tiempo a todos (unos 60 por llamada), devuelve en \"pendientes\" los ids " +
    "no enviados: repita la llamada solo con esos ids. Use dry_run=true primero para ver el valor actual de los campos " +
    "que cambiarían sin modificar nada. Recomendado: pruebe antes con un solo id, compruebe el resultado leyendo el " +
    "elemento y después lance el resto. No borra: para borrados use la tool individual y confirme con el usuario.",
  inputSchema: {
    type: "object",
    additionalProperties: false,
    required: ["tool", "ids", "operations"],
    properties: {
      tool: { type: "string", pattern: "_patch_by_id$", description: "Tool de PATCH individual a repetir, p. ej. \"pcs_patch_by_id\" o \"devices_patch_by_id\"." },
      ids: { type: "array", minItems: 1, maxItems: BATCH_PATCH_MAX_IDS, uniqueItems: true, items: { type: "string", format: "uuid" }, description: "Ids (entity_id) de los elementos." },
      operations: OPERATIONS_SCHEMA,
      dry_run: { type: "boolean", description: "true: no modifica; lee cada elemento y muestra el valor actual de los campos afectados." },
    },
  },
  annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true },
};

export const COUNT_BY_TOOL: Tool = {
  name: "count_by",
  description:
    "Cuenta los registros de un listado agrupados por un campo, sin traer el listado al contexto: " +
    "p. ej. PCs por sistema operativo, incidencias por estado, CIs por tipo. Pagina en el servidor (1000 por página) " +
    "pidiendo solo ese campo. Devuelve {valor: total} ordenado de mayor a menor. Acepta los mismos filtros que la " +
    "tool de listado (p. ej. {\"Archived\": false}).",
  inputSchema: {
    type: "object",
    additionalProperties: false,
    required: ["tool", "field"],
    properties: {
      tool: { type: "string", pattern: "_get$", description: "Tool de listado, p. ej. \"pcs_get\", \"incidents_get\", \"cis_get\"." },
      field: { type: "string", description: "Campo por el que agrupar, tal como lo devuelve el listado (p. ej. \"OsName\", \"Status\")." },
      filters: { type: "object", description: "Filtros de la tool de listado (mismos nombres y formatos)." },
      max_records: { type: "integer", minimum: 1, maximum: COUNT_MAX_RECORDS_LIMIT, description: `Máximo de registros a recorrer (por defecto ${COUNT_MAX_RECORDS_DEFAULT}).` },
    },
  },
  annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true },
};

function stringArg(args: ToolArguments, name: string): string {
  const value = args[name];
  if (typeof value !== "string" || value === "") throw new InvalidArgumentsError(`Falta "${name}".`);
  return value;
}

function short(message: string | undefined): string {
  const text = (message ?? "error").replace(/\s+/g, " ").trim();
  return text.length > 300 ? `${text.slice(0, 300)}…` : text;
}

/**
 * Ejecuta fn sobre cada id con simultaneidad limitada. Si la API o el limitador no admiten más
 * (notProcessed), o se agota el tiempo, no empieza ninguno más y devuelve el resto en `pending`.
 */
async function runBatch<R>(
  ids: readonly string[], limit: number, call: (id: string) => Promise<InternalRun>, toRow: (id: string, r: InternalRun) => R,
): Promise<{ rows: R[]; pending: string[]; reason?: string }> {
  const rows = new Map<string, R>();
  const deadline = Date.now() + BATCH_BUDGET_MS;
  let next = 0;
  let reason: string | undefined;
  const worker = async (): Promise<void> => {
    while (next < ids.length && reason === undefined) {
      if (Date.now() >= deadline) { reason = "Tiempo máximo por llamada alcanzado."; return; }
      const id = ids[next++] as string;
      const r = await call(id);
      if (r.notProcessed) reason ??= short(r.message);
      else rows.set(id, toRow(id, r));
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, ids.length) }, worker));
  const pending = ids.filter((id) => !rows.has(id));
  return { rows: ids.filter((id) => rows.has(id)).map((id) => rows.get(id) as R), pending, reason };
}

function pendingInfo(pending: readonly string[], reason: string | undefined): Record<string, unknown> {
  if (pending.length === 0) return {};
  return { pendientes: pending, aviso: `${pending.length} elementos sin procesar: ${reason ?? ""} Repita la llamada solo con los ids de "pendientes".` };
}

function topField(path: string): string {
  return path.replace(/^\//, "").split("/")[0] ?? path;
}

export async function runBatchPatch(args: ToolArguments, toolsByName: ReadonlyMap<string, ToolDefinition>, run: InternalRunner): Promise<Record<string, unknown>> {
  const name = stringArg(args, "tool");
  const patchTool = toolsByName.get(name);
  if (!patchTool || patchTool.method !== "patch" || !name.endsWith("_patch_by_id") || !patchTool.parameters.some((p) => p.name === "entity_id")) {
    throw new InvalidArgumentsError(`"${name}" no es una tool de PATCH individual (…_patch_by_id con entity_id).`);
  }
  const ids = args.ids;
  if (!Array.isArray(ids) || ids.length === 0 || ids.some((id) => typeof id !== "string")) throw new InvalidArgumentsError("\"ids\" debe ser una lista de ids.");
  if (ids.length > BATCH_PATCH_MAX_IDS) throw new InvalidArgumentsError(`Máximo ${BATCH_PATCH_MAX_IDS} ids por llamada.`);
  const uniqueIds = [...new Set(ids as string[])];
  const operations = args.operations;
  if (!Array.isArray(operations) || operations.length === 0) throw new InvalidArgumentsError("\"operations\" debe ser una lista no vacía.");
  const fields = [...new Set(operations.map((op) => topField(String((op as { path?: unknown })?.path ?? ""))))];

  if (args.dry_run === true) {
    const getTool = toolsByName.get(name.replace(/_patch_by_id$/, "_get_by_id"));
    if (!getTool) throw new InvalidArgumentsError(`No hay tool de lectura para ${name}; no se puede hacer dry_run.`);
    const { rows, pending, reason } = await runBatch(uniqueIds, READ_CONCURRENCY, (id) => run(getTool, { entity_id: id }), (id, r) => {
      if (!r.ok) return { id, error: short(r.message) };
      const record = (r.data ?? {}) as Record<string, unknown>;
      const current: Record<string, unknown> = {};
      for (const field of fields) current[field] = field in record ? record[field] : "(no aparece en la ficha)";
      return { id, name: record.Name ?? record.Title ?? record.Code, actual: current };
    });
    return { dry_run: true, tool: name, elementos: uniqueIds.length, cambiaria: operations, estado_actual: rows, ...pendingInfo(pending, reason) };
  }

  const { rows: results, pending, reason } = await runBatch(
    uniqueIds, WRITE_CONCURRENCY, (id) => run(patchTool, { entity_id: id, body: { operations } }),
    (id, r): { id: string; ok: boolean; error?: string } => (r.ok ? { id, ok: true } : { id, ok: false, error: short(r.message) }),
  );
  const failed = results.filter((r) => !r.ok);
  const reasons = new Map<string, number>();
  for (const f of failed) reasons.set(f.error as string, (reasons.get(f.error as string) ?? 0) + 1);
  return {
    tool: name,
    elementos: uniqueIds.length,
    correctos: results.length - failed.length,
    fallidos: failed.length,
    motivos: Object.fromEntries([...reasons.entries()].sort((a, b) => b[1] - a[1])),
    detalle_fallidos: failed.map((f) => ({ id: f.id, error: f.error })),
    ...pendingInfo(pending, reason),
  };
}

export async function runCountBy(args: ToolArguments, toolsByName: ReadonlyMap<string, ToolDefinition>, run: InternalRunner): Promise<Record<string, unknown>> {
  const name = stringArg(args, "tool");
  const field = stringArg(args, "field");
  const listTool = toolsByName.get(name);
  const hasParam = (apiName: string): boolean => listTool?.parameters.some((p) => (p.apiName ?? p.name) === apiName) ?? false;
  if (!listTool || listTool.method !== "get" || !hasParam("$limit") || !hasParam("$offset")) {
    throw new InvalidArgumentsError(`"${name}" no es una tool de listado paginado (…_get con limit y offset).`);
  }
  const filters = args.filters ?? {};
  if (filters === null || typeof filters !== "object" || Array.isArray(filters)) throw new InvalidArgumentsError("\"filters\" debe ser un objeto.");
  const maxRecords = typeof args.max_records === "number" ? Math.min(Math.max(1, Math.trunc(args.max_records)), COUNT_MAX_RECORDS_LIMIT) : COUNT_MAX_RECORDS_DEFAULT;
  const paramName = (apiName: string): string => listTool.parameters.find((p) => (p.apiName ?? p.name) === apiName)?.name ?? apiName;

  const counts = new Map<string, number>();
  let seen = 0;
  let complete = false;
  let missingField = 0;
  let readError: string | undefined;
  for (let offset = 0; seen < maxRecords; offset += COUNT_PAGE) {
    const pageArgs: ToolArguments = { ...(filters as ToolArguments), [paramName("$limit")]: COUNT_PAGE, [paramName("$offset")]: offset };
    if (hasParam("$fields")) pageArgs[paramName("$fields")] = [field];
    const r = await run(listTool, pageArgs);
    if (!r.ok) {
      if (seen === 0) throw new InvalidArgumentsError(r.message ?? "Error al leer el listado.");
      readError = short(r.message);
      break;
    }
    const page = Array.isArray(r.data) ? r.data : [];
    for (const item of page) {
      if (seen >= maxRecords) break;
      seen++;
      const record = (item ?? {}) as Record<string, unknown>;
      if (!(field in record)) missingField++;
      const raw = record[field];
      const key = raw === undefined || raw === null || raw === "" ? "(vacío)" : typeof raw === "object" ? JSON.stringify(raw) : String(raw);
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    if (page.length < COUNT_PAGE) { complete = true; break; }
  }
  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  const result: Record<string, unknown> = {
    tool: name,
    campo: field,
    registros_contados: seen,
    completo: complete,
    valores_distintos: counts.size,
    recuento: Object.fromEntries(sorted.slice(0, COUNT_MAX_VALUES)),
  };
  if (sorted.length > COUNT_MAX_VALUES) {
    result.otros = { valores: sorted.length - COUNT_MAX_VALUES, registros: sorted.slice(COUNT_MAX_VALUES).reduce((s, [, n]) => s + n, 0) };
  }
  if (readError) result.aviso = `Recuento INCOMPLETO: falló la lectura tras ${seen} registros. ${readError}`;
  else if (!complete) result.aviso = `Se pararon en ${seen} registros (max_records). Súbalo o añada filtros para contar el resto.`;
  if (seen > 0 && missingField === seen) {
    result.aviso = `El campo "${field}" no aparece en los registros (todos cuentan como vacío). Revise el nombre exacto con una lectura de 1 registro.`;
  }
  return result;
}
