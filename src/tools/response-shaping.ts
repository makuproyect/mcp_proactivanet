/**
 * Ajustes de la respuesta que ve el LLM, para que ocupe menos contexto sin perder información útil:
 * - Se quitan los bloques "Links" (navegación HATEOAS de la API, ~60 % del tamaño de una ficha) y los
 *   campos con valor null, indicándolo en una nota.
 * - Las escrituras (PATCH/PUT) devuelven por defecto solo el Id, un nombre legible y los campos
 *   modificados; con verbose=true, la ficha completa.
 * - Ninguna respuesta pasa de MAX_RESPONSE_CHARS: los listados se recortan por registros completos y
 *   se indica el offset para seguir.
 */

import type { ToolArguments } from "./operation-input.js";
import type { ToolDefinition } from "./types.js";

export const DEFAULT_MAX_RESPONSE_CHARS = 100_000;

export interface StripResult {
  data: unknown;
  linksRemoved: number;
  nullsRemoved: number;
}

/** Quita recursivamente las claves "Links" y las claves de objeto con valor null. */
export function stripNoise(data: unknown): StripResult {
  let linksRemoved = 0;
  let nullsRemoved = 0;
  const walk = (value: unknown): unknown => {
    if (Array.isArray(value)) return value.map(walk);
    if (value === null || typeof value !== "object") return value;
    const out: Record<string, unknown> = {};
    for (const [key, v] of Object.entries(value as Record<string, unknown>)) {
      if (key === "Links") { linksRemoved++; continue; }
      if (v === null) { nullsRemoved++; continue; }
      out[key] = walk(v);
    }
    return out;
  };
  return { data: walk(data), linksRemoved, nullsRemoved };
}

const NAME_KEYS = ["Id", "id", "Code", "Name", "Title", "FullName", "Hostname", "Serial"];

/** Campos de primer nivel que toca una escritura: paths de las operations (PATCH) o claves del body (PUT). */
export function changedFields(method: string, body: unknown): string[] {
  if (body === null || typeof body !== "object") return [];
  if (method === "patch") {
    const ops = Array.isArray(body) ? body : (body as { operations?: unknown }).operations;
    if (!Array.isArray(ops)) return [];
    const names = ops
      .map((op) => (op && typeof op === "object" ? (op as { path?: unknown }).path : undefined))
      .filter((p): p is string => typeof p === "string")
      .map((p) => p.replace(/^\//, "").split("/")[0] ?? "")
      .filter((p) => p !== "");
    return [...new Set(names)];
  }
  if (method === "put" && !Array.isArray(body)) return Object.keys(body as Record<string, unknown>);
  return [];
}

/**
 * Resumen de una escritura correcta: Id, nombre legible y los campos modificados con su valor
 * actual según la API. undefined si la respuesta no es una ficha (objeto) o no hay campos.
 */
export function writeSummary(data: unknown, fields: readonly string[]): Record<string, unknown> | undefined {
  if (data === null || typeof data !== "object" || Array.isArray(data) || fields.length === 0) return undefined;
  const record = data as Record<string, unknown>;
  const lower = new Map(Object.keys(record).map((k) => [k.toLowerCase(), k]));
  const out: Record<string, unknown> = {};
  for (const key of NAME_KEYS) if (key in record) out[key] = record[key];
  for (const field of fields) {
    const real = lower.get(field.toLowerCase());
    if (real !== undefined) out[real] = record[real];
  }
  return out;
}

export interface FittedResponse {
  text: string;
  /** Solo si se recortó un listado: registros mostrados y totales en esta página. */
  shown?: number;
  total?: number;
  /** true si se cortó un texto que no era un listado. */
  cut?: boolean;
}

/** JSON compacto que no supera maxChars: listados por registros completos; el resto, cortado. */
export function fitToSize(data: unknown, maxChars: number): FittedResponse {
  const full = JSON.stringify(data);
  if (full.length <= maxChars) return { text: full };
  if (Array.isArray(data)) {
    let used = 2;
    let count = 0;
    for (const item of data) {
      const len = JSON.stringify(item).length + 1;
      if (used + len > maxChars) break;
      used += len;
      count++;
    }
    return { text: JSON.stringify(data.slice(0, count)), shown: count, total: data.length };
  }
  return { text: full.slice(0, maxChars), cut: true };
}

/**
 * Filtros de texto exactos (sin %) usados en una llamada: si el listado vuelve vacío, conviene
 * sugerir el comodín. Se reconocen por la nota que el generador añade a su descripción.
 */
export function exactTextFilters(tool: ToolDefinition, args: ToolArguments): string[] {
  const properties = (tool.inputSchema.properties ?? {}) as Record<string, { description?: unknown }>;
  return Object.entries(args)
    .filter(([name, value]) => {
      const description = properties[name]?.description;
      return typeof value === "string" && !value.includes("%") && typeof description === "string" && description.includes("coincidencia EXACTA");
    })
    .map(([name]) => name);
}

/** true si el body de un PATCH es {Campo: valor} en vez de {operations: [...]} y se puede convertir. */
export function isFlatPatchBody(tool: ToolDefinition, body: unknown): body is Record<string, unknown> {
  if (tool.method !== "patch" || body === null || typeof body !== "object" || Array.isArray(body)) return false;
  const ref = ((tool.inputSchema.properties ?? {}) as Record<string, { $ref?: unknown }>).body?.$ref;
  if (typeof ref !== "string" || !ref.endsWith("PatchDocumentJSON")) return false;
  const keys = Object.keys(body);
  return keys.length > 0 && !keys.includes("operations");
}

/** {Campo: valor, ...} → {operations: [{op: "replace", path: "/Campo", value}, ...]}. */
export function flatToOperations(body: Record<string, unknown>): { operations: { op: string; path: string; value: unknown }[] } {
  return { operations: Object.entries(body).map(([key, value]) => ({ op: "replace", path: `/${key.replace(/^\//, "")}`, value })) };
}
