/**
 * Selección de instancia de Proactivanet por URL (servidor HTTP multi-instancia).
 *
 * Caso de uso: un mismo proceso/puerto atendiendo a más de un Proactivanet (p. ej. demo y
 * producción, o varios clientes), cada uno con su propio host/basePath/token, seleccionado por
 * un segmento en la ruta: POST /mcp/<id> en vez de POST /mcp. El identificador es solo una
 * etiqueta elegida por quien despliega (p. ej. "demo", "prod"); el token real NUNCA viaja en la
 * URL, solo vive en variables de entorno del servidor.
 *
 * Activación: definir PROACTIVANET_INSTANCES="demo,prod" (lista separada por comas). Si esta
 * variable no está definida, el servidor sigue en modo de instancia única (PROACTIVANET_* tal
 * cual, servido en /mcp) exactamente como antes de esta función; no hay cambio de comportamiento
 * por defecto.
 *
 * Por cada id de la lista, las variables de entorno con el prefijo PROACTIVANET_<ID>_ (el id en
 * mayúsculas, guiones convertidos a "_") configuran esa instancia:
 *
 * - PROACTIVANET_<ID>_HOST, _BASE_PATH, _SCHEME, _TOKEN_PREFIX, _ACCEPT_LANGUAGE: opcionales,
 *   si faltan se usa el valor genérico PROACTIVANET_* (o su default) — útil cuando varias
 *   instancias comparten host y solo cambia el basePath (ej. /panet vs /proactivanet).
 * - PROACTIVANET_<ID>_MAX_CONCURRENT, _MAX_PER_MINUTE...: límites propios (ver request-limiter.ts).
 * - PROACTIVANET_<ID>_TOKEN: OBLIGATORIO por instancia, sin fallback al PROACTIVANET_TOKEN
 *   genérico. Esto es deliberado: evita que, por olvido, dos instancias acaben compartiendo
 *   credencial sin que quien despliega lo haya decidido explícitamente. Si de verdad comparten
 *   token, basta con copiar el mismo valor en cada variable _TOKEN.
 */

import { ProactivanetClientError } from "./errors.js";
import { LIMIT_ENV_SUFFIXES } from "./request-limiter.js";
import { createProactivanetClient, type ProactivanetClient } from "./proactivanet-client.js";

type Env = Readonly<Record<string, string | undefined>>;

const INSTANCE_ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,31}$/;

export interface InstanceRegistry {
  /** Clientes por id (el id ya validado, en minúsculas, tal como aparece en la URL). */
  readonly clients: ReadonlyMap<string, ProactivanetClient>;
  /** Todos los tokens de todas las instancias, para redactar en cualquier error. */
  readonly secrets: readonly string[];
}

/**
 * Configuración explícita de una instancia (la usa también el panel de administración, ver
 * src/admin/, para instancias dadas de alta por ahí en vez de por variables de entorno).
 * Los campos opcionales, si faltan, heredan el PROACTIVANET_* genérico del `fallbackEnv`.
 */
export interface InstanceConfig {
  host?: string;
  basePath?: string;
  scheme?: string;
  tokenPrefix?: string;
  acceptLanguage?: string;
  /** Límites propios (PROACTIVANET_MAX_*), con el nombre genérico. Los que falten se heredan. */
  limits?: Env;
  token: string;
  /**
   * Token Bearer que un cliente MCP debe enviar para /mcp/<id>, generado por el panel (ver
   * src/admin/admin.ts). Se guarda en claro, junto al token de Proactivanet y con la misma
   * protección (fichero 0600), para poder reenviarlo por correo o volver a mostrarlo.
   */
  mcpAuthToken?: string;
  /** Formato antiguo: solo el SHA-256 (hex) del token anterior. Sigue valiendo hasta que se rote. */
  mcpAuthTokenHash?: string;
}

/** Convierte un id de instancia ("demo-2") en el prefijo de sus variables de entorno ("DEMO_2"). */
function envPrefixFor(id: string): string {
  return id.toUpperCase().replace(/-/g, "_");
}

/** Lanza ProactivanetClientError si el id no cumple el formato de PROACTIVANET_INSTANCES. */
export function validateInstanceId(id: string): void {
  if (!INSTANCE_ID_PATTERN.test(id)) {
    throw new ProactivanetClientError(
      `Identificador de instancia no válido: "${id}". Use solo minúsculas, dígitos y guiones, ` +
        "empezando por minúscula o dígito (máx. 32 caracteres).",
    );
  }
}

/**
 * Crea el cliente de una instancia a partir de una InstanceConfig explícita (no de variables
 * PROACTIVANET_<ID>_*): la usa el panel de administración. `fallbackEnv` aporta los valores
 * genéricos PROACTIVANET_* para los campos que falten en `config`.
 */
export function buildClientForInstance(
  id: string,
  config: InstanceConfig,
  fallbackEnv: Env,
): ProactivanetClient {
  validateInstanceId(id);
  const token = config.token.trim();
  if (!token) {
    throw new ProactivanetClientError(`Instancia "${id}": falta el token.`);
  }
  const limits = Object.fromEntries(LIMIT_ENV_SUFFIXES.map((suffix) => {
    const key = `PROACTIVANET_${suffix}`;
    return [key, nonEmptyOr(config.limits?.[key], fallbackEnv[key])];
  }));
  const instanceEnv: Env = {
    ...limits,
    PROACTIVANET_HOST: nonEmptyOr(config.host, fallbackEnv.PROACTIVANET_HOST),
    PROACTIVANET_BASE_PATH: config.basePath !== undefined ? config.basePath : fallbackEnv.PROACTIVANET_BASE_PATH,
    PROACTIVANET_SCHEME: nonEmptyOr(config.scheme, fallbackEnv.PROACTIVANET_SCHEME),
    PROACTIVANET_TOKEN_PREFIX:
      config.tokenPrefix !== undefined ? config.tokenPrefix : fallbackEnv.PROACTIVANET_TOKEN_PREFIX,
    PROACTIVANET_ACCEPT_LANGUAGE: nonEmptyOr(config.acceptLanguage, fallbackEnv.PROACTIVANET_ACCEPT_LANGUAGE),
    PROACTIVANET_TOKEN: token,
  };
  try {
    return createProactivanetClient({ env: instanceEnv });
  } catch (err) {
    if (err instanceof ProactivanetClientError) {
      throw new ProactivanetClientError(`Instancia "${id}": ${err.message}`);
    }
    throw err;
  }
}

function nonEmptyOr(value: string | undefined, fallback: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : fallback;
}

/** Lee PROACTIVANET_INSTANCES. Devuelve [] si no está definida (modo instancia única). */
export function parseInstanceIds(raw: string | undefined): string[] {
  const trimmed = raw?.trim();
  if (!trimmed) return [];
  const ids = trimmed.split(",").map((part) => part.trim()).filter((part) => part !== "");
  const seen = new Set<string>();
  for (const id of ids) {
    if (!INSTANCE_ID_PATTERN.test(id)) {
      throw new ProactivanetClientError(
        `PROACTIVANET_INSTANCES contiene un identificador no válido: "${id}". ` +
          "Use solo minúsculas, dígitos y guiones, empezando por minúscula o dígito (máx. 32 caracteres).",
      );
    }
    if (seen.has(id)) {
      throw new ProactivanetClientError(`PROACTIVANET_INSTANCES repite el identificador "${id}".`);
    }
    seen.add(id);
  }
  return ids;
}

/** Lee la InstanceConfig de un id desde las variables PROACTIVANET_<ID>_* del entorno. */
function configFromEnv(id: string, env: Env): InstanceConfig {
  const prefix = `PROACTIVANET_${envPrefixFor(id)}_`;
  const token = env[`${prefix}TOKEN`]?.trim();
  if (!token) {
    throw new ProactivanetClientError(
      `Falta ${prefix}TOKEN: cada instancia de PROACTIVANET_INSTANCES necesita su propio token ` +
        `(no se reutiliza PROACTIVANET_TOKEN entre instancias). Defina ${prefix}TOKEN.`,
    );
  }
  return {
    token,
    host: env[`${prefix}HOST`],
    basePath: env[`${prefix}BASE_PATH`],
    scheme: env[`${prefix}SCHEME`],
    tokenPrefix: env[`${prefix}TOKEN_PREFIX`],
    acceptLanguage: env[`${prefix}ACCEPT_LANGUAGE`],
    limits: Object.fromEntries(LIMIT_ENV_SUFFIXES.map((suffix) => [`PROACTIVANET_${suffix}`, env[`${prefix}${suffix}`]])),
  };
}

/**
 * Crea un cliente por cada id de PROACTIVANET_INSTANCES. Lanza ProactivanetClientError (con el
 * id de la instancia en el mensaje) si a alguna le falta el token o tiene configuración inválida.
 */
export function buildInstanceRegistry(ids: readonly string[], env: Env): InstanceRegistry {
  const clients = new Map<string, ProactivanetClient>();
  const secrets: string[] = [];
  for (const id of ids) {
    const config = configFromEnv(id, env);
    clients.set(id, buildClientForInstance(id, config, env));
    secrets.push(config.token);
  }
  return { clients, secrets };
}
