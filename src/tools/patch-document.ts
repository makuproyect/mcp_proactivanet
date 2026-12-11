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

/** Si `params` es un PATCH con cuerpo `{ operations: [...] }`, devuelve el array; si no, undefined. */
export function wrappedPatchOperations(params: CallOperationParams): unknown[] | undefined {
  if (params.method !== "PATCH") return undefined;
  const body = params.body;
  if (typeof body !== "object" || body === null || Array.isArray(body)) return undefined;
  const keys = Object.keys(body);
  const operations = (body as Record<string, unknown>).operations;
  return keys.length === 1 && Array.isArray(operations) ? operations : undefined;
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
    const operations = wrappedPatchOperations(params);
    if (!operations || !isPatchFormatError(err)) throw err;
    try {
      const result = await call({ ...params, body: operations });
      onFallback?.(true);
      return result;
    } catch (retryErr) {
      onFallback?.(false);
      // Si el array tampoco se acepta por formato, el primer error es el más útil para el LLM.
      throw isPatchFormatError(retryErr) ? err : retryErr;
    }
  }
}
