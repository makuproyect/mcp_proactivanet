/**
 * Generador de tools MCP a partir de spec/swagger.json (Swagger 2.0 del API REST de Proactivanet).
 *
 * Uso: npm run generate
 *
 * Produce en src/tools/generated/:
 *   - un fichero por tag de swagger (p. ej. CIs.ts, Incidents.ts) que exporta un array ToolDefinition[]
 *   - index.ts que agrega todas las tools en `allTools`
 *
 * Reglas principales:
 *   - name: operationId en snake_case si existe y es único; si no, derivado de tag + método + path.
 *     Los operationId genéricos "*_DefaultAction" (que el exportador repite en 161 operaciones) se tratan como ausentes.
 *   - Se excluyen los headers Authorization y Accept-Language (los gestiona el cliente HTTP).
 *   - Parámetros path/query -> propiedades con su mismo nombre. Body -> propiedad "body".
 *     formData -> propiedades con su nombre; los ficheros (type: file) se expresan como string base64.
 *   - $ref a definitions -> $defs locales de cada inputSchema (sin ciclos en el spec actual, pero el
 *     builder los soporta). Las propiedades readOnly se omiten porque el LLM no debe enviarlas.
 */
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { PATCH_DOCUMENT_DEFINITION, PATCH_DOCUMENT_SCHEMA } from "../tools/patch-document.js";
import type {
  HttpMethod,
  JsonSchema,
  ParameterLocation,
  ToolDefinition,
  ToolParameter,
} from "../tools/types.js";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const SPEC_PATH = join(ROOT, "spec", "swagger.json");
const OUT_DIR = join(ROOT, "src", "tools", "generated");

const HEADER = "// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`";
const HTTP_METHODS: readonly HttpMethod[] = ["get", "post", "put", "patch", "delete"];
const EXCLUDED_HEADERS = new Set(["authorization", "accept-language"]);

// ---------------------------------------------------------------------------
// Tipos mínimos del Swagger 2.0 que usamos
// ---------------------------------------------------------------------------

interface SwaggerSchema {
  $ref?: string;
  type?: string;
  format?: string;
  description?: string;
  enum?: unknown[];
  default?: unknown;
  items?: SwaggerSchema;
  properties?: Record<string, SwaggerSchema>;
  required?: string[];
  additionalProperties?: boolean | SwaggerSchema;
  readOnly?: boolean;
}

interface SwaggerParameter {
  name: string;
  in: "path" | "query" | "header" | "body" | "formData";
  description?: string;
  required?: boolean;
  type?: string;
  format?: string;
  items?: SwaggerSchema;
  enum?: unknown[];
  default?: unknown;
  uniqueItems?: boolean;
  collectionFormat?: string;
  schema?: SwaggerSchema;
}

interface SwaggerOperation {
  operationId?: string;
  summary?: string;
  description?: string;
  tags?: string[];
  parameters?: SwaggerParameter[];
}

interface Swagger {
  paths: Record<string, Partial<Record<HttpMethod, SwaggerOperation>>>;
  definitions?: Record<string, SwaggerSchema>;
}

// ---------------------------------------------------------------------------
// Utilidades de nombres
// ---------------------------------------------------------------------------

/** "AvailabilityViews" -> "availability_views", "CITypes" -> "citypes", "child2Id" -> "child2_id". */
function snake(input: string): string {
  return input
    .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
    .replace(/[^A-Za-z0-9]+/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_|_$/g, "")
    .toLowerCase();
}

function isPlaceholder(segment: string): boolean {
  return /^\{[^}]+\}$/.test(segment);
}

/** Operation IDs genéricos generados por el exportador: no aportan nombre útil. */
function isMeaningfulOperationId(operationId: string | undefined): operationId is string {
  return !!operationId && !/_DefaultAction$/.test(operationId);
}

/** Nombre derivado: <tag>_<método>_<segmentos literales>_by_<placeholders>. */
function deriveName(tag: string, method: HttpMethod, path: string): string {
  const segments = path.split("/").filter(Boolean);
  const tagIndex = segments.findIndex((s) => s.toLowerCase() === tag.toLowerCase());
  const rest = tagIndex >= 0 ? segments.slice(tagIndex + 1) : segments.filter((s) => s !== "api");

  const literals = rest.filter((s) => !isPlaceholder(s)).map(snake);
  const byParams = rest
    .filter(isPlaceholder)
    .map((s) => "by_" + snake(s.slice(1, -1)).replace(/^entity_/, ""));

  return [snake(tag), method, ...literals, ...byParams].filter(Boolean).join("_");
}

// ---------------------------------------------------------------------------
// Conversión de schemas Swagger 2.0 -> JSON Schema con $defs locales
// ---------------------------------------------------------------------------

class SchemaBuilder {
  /** Definiciones referenciadas por esta tool, en formato JSON Schema. */
  readonly defs: Record<string, JsonSchema> = {};
  private readonly safeNameByRaw = new Map<string, string>();
  private readonly rawBySafeName = new Map<string, string>();

  constructor(private readonly definitions: Record<string, SwaggerSchema>) {}

  convert(schema: SwaggerSchema): JsonSchema {
    if (schema.$ref) {
      const ref = this.ref(schema.$ref);
      if (schema.description) ref.description = schema.description;
      return ref;
    }

    const out: JsonSchema = {};
    if (schema.type === "file") {
      out.type = "string";
      out.contentEncoding = "base64";
    } else if (schema.type) {
      out.type = schema.type;
    }
    if (schema.format) out.format = schema.format;
    if (schema.description) out.description = schema.description;
    if (schema.enum) out.enum = schema.enum;
    if (schema.default !== undefined) out.default = schema.default;
    if (schema.items) out.items = this.convert(schema.items);

    if (schema.properties) {
      const properties: Record<string, JsonSchema> = {};
      const required: string[] = [];
      for (const [key, prop] of Object.entries(schema.properties)) {
        if (prop.readOnly) continue; // valores que genera el servidor, no el LLM
        properties[key] = this.convert(prop);
        if (schema.required?.includes(key)) required.push(key);
      }
      out.properties = properties;
      if (required.length > 0) out.required = required;
    }

    if (typeof schema.additionalProperties === "object") {
      out.additionalProperties = this.convert(schema.additionalProperties);
    } else if (typeof schema.additionalProperties === "boolean") {
      out.additionalProperties = schema.additionalProperties;
    }
    return out;
  }

  private ref(rawRef: string): JsonSchema {
    const rawName = rawRef.replace(/^#\/definitions\//, "");
    const safe = this.safeName(rawName);
    if (!(safe in this.defs)) {
      const definition = this.definitions[rawName];
      if (!definition) throw new Error(`Referencia no resuelta en swagger: ${rawRef}`);
      this.defs[safe] = {}; // reserva antes de convertir por si hay ciclos
      // PatchDocumentJSON: su única propiedad es readOnly en el swagger y quedaría vacío (ver patch-document.ts).
      this.defs[safe] = rawName === PATCH_DOCUMENT_DEFINITION
        ? (structuredClone(PATCH_DOCUMENT_SCHEMA) as unknown as JsonSchema)
        : this.convert(definition);
    }
    return { $ref: `#/$defs/${safe}` };
  }

  /** Nombres de $defs válidos en URI fragment: solo [A-Za-z0-9_.-]. */
  private safeName(rawName: string): string {
    const known = this.safeNameByRaw.get(rawName);
    if (known) return known;
    const base = rawName.replace(/[^A-Za-z0-9_.-]/g, "_");
    let candidate = base;
    for (let i = 2; this.rawBySafeName.has(candidate); i++) candidate = `${base}_${i}`;
    this.safeNameByRaw.set(rawName, candidate);
    this.rawBySafeName.set(candidate, rawName);
    return candidate;
  }
}

// ---------------------------------------------------------------------------
// Construcción de tools
// ---------------------------------------------------------------------------

interface Warnings {
  messages: string[];
}

function paramSchema(param: SwaggerParameter, builder: SchemaBuilder): JsonSchema {
  const description = param.description || undefined;

  if (param.type === "array") {
    // Swagger 2 pone el enum sobre el array en vez de en sus items: lo movemos a items.
    const items: JsonSchema = param.items ? builder.convert(param.items) : { type: "string" };
    if (param.enum) items.enum = param.enum;
    const schema: JsonSchema = { type: "array", items };
    if (param.uniqueItems) schema.uniqueItems = true;
    if (description) schema.description = description;
    return schema;
  }

  const schema: JsonSchema = { type: param.type ?? "string" };
  if (param.format) schema.format = param.format;
  if (param.enum) schema.enum = param.enum;
  if (param.default !== undefined) schema.default = param.default;
  if (description) schema.description = description;
  if (param.type === "file") {
    schema.type = "string";
    schema.contentEncoding = "base64";
    schema.description = `${description ?? "Fichero"} (contenido en base64)`;
  }
  return schema;
}

/**
 * Los clientes MCP (la API de Claude, entre otros) solo aceptan nombres de propiedad que cumplan
 * ^[a-zA-Z0-9_.-]{1,64}$: una tool con "$sort" en su inputSchema se descarta entera. Proactivanet
 * usa "$sort", "$limit", "$offset" y "$fields" en todas sus consultas, así que se renombran
 * ("$sort" -> "sort") y el nombre real se guarda en ToolParameter.apiName.
 */
const VALID_PROPERTY_NAME = /^[a-zA-Z0-9_.-]{1,64}$/;

function safePropertyName(apiName: string, taken: ReadonlySet<string>): string {
  if (VALID_PROPERTY_NAME.test(apiName)) return apiName;
  let candidate = apiName
    .replace(/^\$+/, "")
    .replace(/[^a-zA-Z0-9_.-]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 64);
  if (candidate === "" || taken.has(candidate)) candidate = `q_${candidate}`.slice(0, 64);
  if (!VALID_PROPERTY_NAME.test(candidate) || taken.has(candidate)) {
    throw new Error(`No se pudo derivar un nombre de propiedad válido para "${apiName}"`);
  }
  return candidate;
}

function buildTool(
  swagger: Swagger,
  tag: string,
  method: HttpMethod,
  path: string,
  op: SwaggerOperation,
  name: string,
  warnings: Warnings,
): ToolDefinition {
  const builder = new SchemaBuilder(swagger.definitions ?? {});
  const properties: Record<string, JsonSchema> = {};
  const required: string[] = [];
  const parameters: ToolParameter[] = [];
  let hasFormData = false;
  // Nombres originales de todos los parámetros, para que un renombrado no choque con uno real.
  const takenNames = new Set((op.parameters ?? []).map((p) => p.name));

  for (const param of op.parameters ?? []) {
    if (param.in === "header") {
      if (!EXCLUDED_HEADERS.has(param.name.toLowerCase())) {
        warnings.messages.push(`${name}: header no excluido "${param.name}" (se omite)`);
      }
      continue;
    }

    const location: ParameterLocation = param.in;
    const propName = param.in === "body" ? "body" : safePropertyName(param.name, takenNames);
    if (propName in properties) {
      throw new Error(`${name}: propiedad duplicada "${propName}"`);
    }

    if (param.in === "body") {
      if (!param.schema) throw new Error(`${name}: body sin schema`);
      properties[propName] = builder.convert(param.schema);
    } else if (param.in === "formData" && param.schema) {
      hasFormData = true;
      properties[propName] = builder.convert(param.schema);
    } else {
      if (param.in === "formData") hasFormData = true;
      properties[propName] = paramSchema(param, builder);
    }
    // Límites documentados del API (swagger, "Paginación"): $limit máximo 1000 por defecto. Sin
    // esto el LLM pedía $limit mayores y recibía 400 "Maximum value allowed for $limit is 1000".
    if (param.in === "query" && param.name === "$limit") {
      Object.assign(properties[propName] as JsonSchema, { minimum: 1, maximum: 1000 });
    }
    if (param.in === "query" && param.name === "$offset") {
      Object.assign(properties[propName] as JsonSchema, { minimum: 0 });
    }
    if (param.in !== "body" && propName !== param.name) {
      const schema = properties[propName] as JsonSchema;
      const note = `(En la API: "${param.name}")`;
      schema.description = schema.description ? `${schema.description as string} ${note}` : note;
    }

    // Los path params son siempre obligatorios en Swagger 2.
    const isRequired = param.in === "path" ? true : param.required === true;
    if (isRequired) required.push(propName);

    const entry: ToolParameter = { name: propName, in: location, required: isRequired };
    if (param.in !== "body" && propName !== param.name) entry.apiName = param.name;
    if (param.in === "query" && param.type === "array" && param.collectionFormat === "csv") {
      entry.collectionFormat = "csv";
    }
    parameters.push(entry);
  }

  const inputSchema: JsonSchema = {
    type: "object",
    properties,
    required,
    additionalProperties: false,
  };
  if (Object.keys(builder.defs).length > 0) inputSchema.$defs = builder.defs;

  const description = [op.summary, op.description]
    .map((t) => t?.trim())
    .filter((t): t is string => !!t)
    .filter((t, i, arr) => arr.indexOf(t) === i)
    .join("\n\n") || `${method.toUpperCase()} ${path}`;
  const paginated = parameters.some((p) => p.apiName === "$limit");
  const fullDescription = paginated
    ? `${description}\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.`
    : description;

  return {
    name,
    description: fullDescription,
    tag,
    method,
    path,
    inputSchema,
    parameters,
    contentType: hasFormData ? "multipart/form-data" : "application/json",
  };
}

interface Operation {
  method: HttpMethod;
  path: string;
  tag: string;
  op: SwaggerOperation;
}

function collectOperations(swagger: Swagger, warnings: Warnings): Operation[] {
  const operations: Operation[] = [];
  for (const [path, item] of Object.entries(swagger.paths)) {
    for (const method of HTTP_METHODS) {
      const op = item[method];
      if (!op) continue;
      const tag = op.tags?.[0];
      if (!tag) throw new Error(`Operación sin tag: ${method} ${path}`);
      if ((op.tags?.length ?? 0) > 1) {
        warnings.messages.push(`${method} ${path}: varios tags, se usa "${tag}"`);
      }
      operations.push({ method, path, tag, op });
    }
  }
  return operations;
}

/** Asigna nombres únicos: operationId si es significativo y único, si no el derivado. */
function assignNames(operations: Operation[]): string[] {
  const opIdCount = new Map<string, number>();
  for (const { op } of operations) {
    if (isMeaningfulOperationId(op.operationId)) {
      opIdCount.set(op.operationId, (opIdCount.get(op.operationId) ?? 0) + 1);
    }
  }

  const names = operations.map(({ method, path, tag, op }) => {
    const opId = op.operationId;
    if (isMeaningfulOperationId(opId) && opIdCount.get(opId) === 1) return snake(opId);
    return deriveName(tag, method, path);
  });

  const seen = new Map<string, string>();
  names.forEach((name, i) => {
    const prev = seen.get(name);
    if (prev) {
      const { method, path } = operations[i]!;
      throw new Error(`Nombre de tool duplicado "${name}": ${prev} y ${method} ${path}`);
    }
    if (!/^[a-z][a-z0-9_]*$/.test(name)) {
      throw new Error(`Nombre de tool no válido "${name}" (${operations[i]!.method} ${operations[i]!.path})`);
    }
    seen.set(name, `${operations[i]!.method} ${operations[i]!.path}`);
  });
  return names;
}

// ---------------------------------------------------------------------------
// Escritura de ficheros
// ---------------------------------------------------------------------------

function identifierFor(tag: string): string {
  return `${tag.replace(/[^A-Za-z0-9_]/g, "_")}Tools`;
}

function fileNameFor(tag: string): string {
  return `${tag.replace(/[^A-Za-z0-9_-]/g, "_")}.ts`;
}

function renderTagFile(tag: string, tools: ToolDefinition[]): string {
  return [
    HEADER,
    `// Fuente: spec/swagger.json · tag: ${tag} · ${tools.length} operaciones`,
    "",
    'import type { ToolDefinition } from "../types.js";',
    "",
    `export const ${identifierFor(tag)}: ToolDefinition[] = ${JSON.stringify(tools, null, 2)};`,
    "",
  ].join("\n");
}

function renderIndex(tags: string[]): string {
  const imports = tags.map((tag) => {
    const file = fileNameFor(tag).replace(/\.ts$/, ".js");
    return `import { ${identifierFor(tag)} } from "./${file}";`;
  });
  const spread = tags.map((tag) => `  ...${identifierFor(tag)},`);
  return [
    HEADER,
    "// Agregado de todas las tools generadas desde spec/swagger.json.",
    "",
    'import type { ToolDefinition } from "../types.js";',
    ...imports,
    "",
    "export const allTools: ToolDefinition[] = [",
    ...spread,
    "];",
    "",
  ].join("\n");
}

function clearPreviousOutput(): void {
  // Solo borra ficheros que llevan nuestra cabecera, para no tocar nada escrito a mano.
  for (const file of readdirSync(OUT_DIR)) {
    if (!file.endsWith(".ts")) continue;
    const full = join(OUT_DIR, file);
    if (readFileSync(full, "utf8").startsWith(HEADER)) rmSync(full);
  }
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

function main(): void {
  const swagger = JSON.parse(readFileSync(SPEC_PATH, "utf8")) as Swagger;
  const warnings: Warnings = { messages: [] };

  const operations = collectOperations(swagger, warnings);
  const names = assignNames(operations);

  const byTag = new Map<string, ToolDefinition[]>();
  operations.forEach((operation, i) => {
    const tool = buildTool(
      swagger,
      operation.tag,
      operation.method,
      operation.path,
      operation.op,
      names[i]!,
      warnings,
    );
    const list = byTag.get(operation.tag) ?? [];
    list.push(tool);
    byTag.set(operation.tag, list);
  });

  const tags = [...byTag.keys()].sort((a, b) => a.localeCompare(b));
  mkdirSync(OUT_DIR, { recursive: true });
  clearPreviousOutput();

  for (const tag of tags) {
    writeFileSync(join(OUT_DIR, fileNameFor(tag)), renderTagFile(tag, byTag.get(tag)!));
  }
  writeFileSync(join(OUT_DIR, "index.ts"), renderIndex(tags));

  const multipart = [...byTag.values()].flat().filter((t) => t.contentType === "multipart/form-data").length;

  console.log(`Operaciones leídas: ${operations.length}`);
  console.log(`Tools generadas:    ${operations.length}`);
  console.log(`Tags / ficheros:    ${tags.length}`);
  console.log(`Tools multipart:    ${multipart}`);
  for (const message of warnings.messages) console.warn(`aviso: ${message}`);
}

main();
