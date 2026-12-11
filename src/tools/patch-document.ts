/**
 * Cuerpo de las operaciones PATCH de Proactivanet (definición `PatchDocumentJSON` del swagger).
 *
 * El swagger lo define como `{ "operations": [ { "op", "path", "value" } ] }`, pero marca
 * `operations` como readOnly, y el generador omite las propiedades readOnly: el schema quedaba
 * vacío y el LLM adivinaba el formato (p. ej. `{ "EndDate": "..." }`), con 400 "Could not find
 * member 'EndDate' on object of type 'PatchDocumentJSON'". Aquí se define el schema completo.
 *
 * El swagger no deja claro si la API espera el objeto `{ operations: [...] }` o el array de
 * operaciones sin envolver (formato JSON Patch, RFC 6902). Se envía tal cual lo da el schema y,
 * si la API rechaza ese formato con 400 al deserializarlo (nada se ha aplicado), se reintenta una
 * vez con el array sin envolver.
 */

import { ProactivanetApiError } from "../client/errors.js";
import type { CallOperationParams } from "../client/proactivanet-client.js";

export const PATCH_DOCUMENT_DEFINITION = "PatchDocumentJSON";

export const PATCH_DOCUMENT_SCHEMA = {
  type: "object",
  description:
    "Operaciones a aplicar (estilo JSON Patch). Ejemplo: " +
    '{"operations":[{"op":"replace","path":"/EndDate","value":"2027-12-31T00:00:00"},' +
    '{"op":"replace","path":"/Description","value":"Texto nuevo"}]}. ' +
    "Los nombres de propiedad son los del modelo que devuelve el GET del mismo recurso.",
  properties: {
    operations: {
      type: "array",
      minItems: 1,
      items: {
        type: "object",
        properties: {
          op: {
            type: "string",
            enum: ["add", "remove", "replace"],
            description: "replace: cambia el valor; add: añade; remove: borra (sin value).",
          },
          path: {
            type: "string",
            description: 'Propiedad a modificar, con barra inicial: "/EndDate", "/Title", "/Status_id".',
          },
          value: {
            description: "Nuevo valor: texto, número, booleano, fecha ISO 8601 o id (uuid). Se omite con remove.",
          },
        },
        required: ["op", "path"],
        additionalProperties: false,
      },
    },
  },
  required: ["operations"],
  additionalProperties: false,
} as const;

/**
 * PATCH de campos personalizados (`PATCH /api/<Recurso>/{id}/customFields`): el body es una lista
 * de `KeyValuePair<Guid,PatchDocumentJSON>`, con Key y Value readOnly en el swagger (quedaban vacíos).
 */
export const CUSTOM_FIELDS_PATCH_DEFINITION = "KeyValuePair<Guid,PatchDocumentJSON>";

export const CUSTOM_FIELDS_PATCH_ITEM_SCHEMA = {
  type: "object",
  description:
    "Un campo personalizado y sus operaciones. Ejemplo: " +
    '{"Key":"<CustomField_id>","Value":{"operations":[{"op":"replace","path":"/Value","value":"10"}]}}.',
  properties: {
    Key: { type: "string", format: "uuid", description: "Id del campo personalizado (CustomField_id en GET /{id}/customFields)." },
    Value: PATCH_DOCUMENT_SCHEMA,
  },
  required: ["Key", "Value"],
  additionalProperties: false,
} as const;

function isWrappedOperations(value: unknown): value is { operations: unknown[] } {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const keys = Object.keys(value);
  return keys.length === 1 && Array.isArray((value as Record<string, unknown>).operations);
}

/**
 * Si `params` es un PATCH cuyo cuerpo contiene `{ operations: [...] }` (directamente o en el Value
 * de cada elemento de una lista de campos personalizados), devuelve el cuerpo con esos objetos
 * sustituidos por el array sin envolver; si no, undefined.
 */
export function unwrappedPatchBody(params: CallOperationParams): unknown | undefined {
  if (params.method !== "PATCH") return undefined;
  const body = params.body;
  if (isWrappedOperations(body)) return body.operations;
  if (Array.isArray(body) && body.some((item) => isWrappedOperations((item as { Value?: unknown } | null)?.Value))) {
    return body.map((item) => {
      const value = (item as { Value?: unknown } | null)?.Value;
      return isWrappedOperations(value) ? { ...(item as object), Value: value.operations } : item;
    });
  }
  return undefined;
}

/** Compatibilidad: el array de operaciones de un PATCH `{ operations: [...] }`. */
export function wrappedPatchOperations(params: CallOperationParams): unknown[] | undefined {
  return params.method === "PATCH" && isWrappedOperations(params.body) ? params.body.operations : undefined;
}

/** 400 de deserialización del cuerpo (la API no aplicó nada): procede reintentar con otro formato. */
export function isPatchFormatError(err: unknown): boolean {
  if (!(err instanceof ProactivanetApiError) || err.status !== 400) return false;
  const text = `${err.message} ${err.rawBody ?? ""}`;
  return /operations|PatchDocumentJSON|deserializ/i.test(text);
}

/**
 * Llama a la API; si es un PATCH `{ operations }` rechazado por formato, reintenta una vez con el
 * array sin envolver. `onFallback` informa del formato que funcionó (para el log).
 */
export async function callWithPatchFallback<T>(
  call: (params: CallOperationParams) => Promise<T>,
  params: CallOperationParams,
  onFallback?: (worked: boolean) => void,
): Promise<T> {
  try {
    return await call(params);
  } catch (err) {
    const unwrapped = unwrappedPatchBody(params);
    if (unwrapped === undefined || !isPatchFormatError(err)) throw err;
    try {
      const result = await call({ ...params, body: unwrapped });
      onFallback?.(true);
      return result;
    } catch (retryErr) {
      onFallback?.(false);
      // Si el array tampoco se acepta por formato, el primer error es el más útil para el LLM.
      throw isPatchFormatError(retryErr) ? err : retryErr;
    }
  }
}
