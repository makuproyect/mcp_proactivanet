/**
 * Tipos compartidos de las definiciones de tools MCP.
 * Este fichero es manual; los ficheros de src/tools/generated/ se generan a partir de spec/swagger.json.
 */

export type HttpMethod = "get" | "post" | "put" | "patch" | "delete";

/** Ubicación de un parámetro en la petición HTTP original. */
export type ParameterLocation = "path" | "query" | "body" | "formData";

/** JSON Schema (draft 2020-12) usado como inputSchema de una tool. */
export type JsonSchema = Record<string, unknown>;

export interface ToolParameter {
  /**
   * Nombre de la propiedad en inputSchema.properties. Coincide con el nombre del parámetro en el
   * swagger, salvo "body" y los nombres que no son válidos como propiedad para los clientes MCP
   * (p. ej. "$sort" -> "sort"): en ese caso el nombre real va en `apiName`.
   */
  name: string;
  /** Nombre real del parámetro en la API, solo si difiere de `name` (p. ej. "$sort"). */
  apiName?: string;
  /** Dónde debe colocar el cliente HTTP el valor. */
  in: ParameterLocation;
  required: boolean;
  /** Solo para parámetros de tipo array en query: el swagger usa CSV (collectionFormat "csv"). */
  collectionFormat?: "csv";
}

export interface ToolDefinition {
  /** Nombre único de la tool (snake_case). */
  name: string;
  /** Descripción para el LLM (summary del swagger, con description si existe). */
  description: string;
  /** Tag de swagger al que pertenece la operación (entidad de Proactivanet). */
  tag: string;
  method: HttpMethod;
  /** Path tal cual en el swagger, con placeholders como {entity_id}. */
  path: string;
  inputSchema: JsonSchema;
  /** Mapa de cada propiedad de inputSchema a su ubicación HTTP. */
  parameters: ToolParameter[];
  /** "multipart/form-data" si la operación sube ficheros; "application/json" en el resto. */
  contentType: "application/json" | "multipart/form-data";
}
