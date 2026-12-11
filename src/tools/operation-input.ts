/**
 * Reparto de los argumentos de una tool en la petición HTTP (path, query, body, multipart).
 * Separado de server.ts para poder probarlo sin arrancar el servidor.
 */

import type { MultipartBody, QueryValue } from "../client/proactivanet-client.js";
import type { ToolDefinition } from "./types.js";

/** Argumentos de una llamada a tool que no cumplen el inputSchema. */
export class InvalidArgumentsError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidArgumentsError";
  }
}

export type ToolArguments = Record<string, unknown>;

export interface OperationInput {
  pathParams: Record<string, string | number>;
  query: Record<string, QueryValue>;
  body: unknown;
  multipart?: MultipartBody;
}

/** custom_field_filters [{customFieldId, by, filter}] -> query cf.<id>.value|view = filter. */
function expandCustomFieldFilters(name: string, value: unknown, query: Record<string, QueryValue>): void {
  if (!Array.isArray(value)) throw new InvalidArgumentsError(`"${name}" debe ser una lista de {customFieldId, by, filter}.`);
  for (const item of value) {
    const { customFieldId, by, filter } = (item ?? {}) as Record<string, unknown>;
    if (typeof customFieldId !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(customFieldId)) {
      throw new InvalidArgumentsError(`"${name}": customFieldId debe ser el uuid del campo (CustomField_id).`);
    }
    if (by !== "value" && by !== "view") throw new InvalidArgumentsError(`"${name}": by debe ser "value" o "view".`);
    if (typeof filter !== "string" && typeof filter !== "number" && typeof filter !== "boolean") {
      throw new InvalidArgumentsError(`"${name}": filter debe ser un texto o un número.`);
    }
    query[`cf.${customFieldId}.${by}`] = filter;
  }
}

function scalarPathValue(name: string, value: unknown): string | number {
  if (typeof value === "string" || typeof value === "number") return value;
  throw new InvalidArgumentsError(`El parámetro de ruta "${name}" debe ser un texto o un número.`);
}

function queryValue(name: string, value: unknown): QueryValue {
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return value;
  }
  if (Array.isArray(value) && value.every((v) => typeof v === "string" || typeof v === "number" || typeof v === "boolean")) {
    return value as QueryValue;
  }
  throw new InvalidArgumentsError(
    `El parámetro "${name}" debe ser un valor simple o una lista de valores simples.`,
  );
}

/**
 * Reparte los argumentos de la tool entre path, query y body según `tool.parameters`.
 * - in "path"     -> pathParams
 * - in "query"    -> query
 * - in "body"     -> body (el generador lo deja como propiedad "body" con el objeto JSON completo)
 * - in "formData" -> si la tool es multipart/form-data, partes del multipart (los ficheros, role
 *   "file", en base64 con su nombre en el parámetro role "fileName"); si no, un objeto body.
 * - role "customFieldFilters" -> se expande a los parámetros cf.<id>.value / cf.<id>.view.
 */
export function buildOperationInput(tool: ToolDefinition, args: ToolArguments): OperationInput {
  const pathParams: Record<string, string | number> = {};
  const query: Record<string, QueryValue> = {};
  const formFields: Record<string, unknown> = {};
  const files: MultipartBody["files"] = [];
  let body: unknown = undefined;

  for (const param of tool.parameters) {
    const value = args[param.name];
    if (value === undefined || value === null) {
      if (param.required) {
        throw new InvalidArgumentsError(`Falta el parámetro obligatorio "${param.name}".`);
      }
      continue;
    }
    if (param.role === "customFieldFilters") {
      expandCustomFieldFilters(param.name, value, query);
      continue;
    }
    if (param.role === "fileName") continue; // se usa junto a su fichero
    if (param.role === "file") {
      if (typeof value !== "string") throw new InvalidArgumentsError(`"${param.name}" debe ser el contenido del fichero en base64.`);
      const nameParam = tool.parameters.find((p) => p.role === "fileName" && p.apiName === (param.apiName ?? param.name));
      const fileName = nameParam ? args[nameParam.name] : undefined;
      if (typeof fileName !== "string" || fileName.trim() === "") {
        throw new InvalidArgumentsError(`Falta el nombre del fichero ("${nameParam?.name ?? `${param.name}_name`}").`);
      }
      files.push({ field: param.apiName ?? param.name, fileName: fileName.trim(), base64: value });
      continue;
    }
    switch (param.in) {
      case "path":
        pathParams[param.apiName ?? param.name] = scalarPathValue(param.name, value);
        break;
      case "query":
        query[param.apiName ?? param.name] = queryValue(param.name, value);
        break;
      case "body":
        body = value;
        break;
      case "formData":
        formFields[param.apiName ?? param.name] = value;
        break;
    }
  }

  if (tool.contentType === "multipart/form-data" && (files.length > 0 || Object.keys(formFields).length > 0)) {
    return { pathParams, query, body: undefined, multipart: { fields: formFields, files } };
  }
  if (Object.keys(formFields).length > 0) {
    body = formFields;
  }

  return { pathParams, query, body };
}
