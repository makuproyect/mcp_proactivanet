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
 * - PROACTIVANET_<ID>_TOKEN: OBLIGATORIO por instancia, sin fallback al PROACTIVANET_TOKEN
 *   genérico. Esto es deliberado: evita que, por olvido, dos instancias acaben compartiendo
 *   credencial sin que quien despliega lo haya decidido explícitamente. Si de verdad comparten
 *   token, basta con copiar el mismo valor en cada variable _TOKEN.
 */

import { ProactivanetClientError } from "./errors.js";
import { createProactivanetClient, type ProactivanetClient } from "./proactivanet-client.js";

type Env = Readonly<Record<string, string | undefined>>;

const INSTANCE_ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,31}$/;
const OVERRIDABLE_SUFFIXES = ["HOST", "BASE_PATH", "SCHEME", "TOKEN_PREFIX", "ACCEPT_LANGUAGE"] as const;

export interface InstanceRegistry {
  /** Clientes por id (el id ya validado, en minúsculas, tal como aparece en la URL). */
  readonly clients: ReadonlyMap<string, ProactivanetClient>;
  /** Todos los tokens de todas las instancias, para redactar en cualquier error. */
  readonly secrets: readonly string[];
}

/** Convierte un id de instancia ("demo-2") en el prefijo de sus variables de entorno ("DEMO_2"). */
function envPrefixFor(id: string): string {
  return id.toUpperCase().replace(/-/g, "_");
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

/** Construye el env sintético de una instancia a partir del env real del proceso. */
function envForInstance(id: string, env: Env): Env {
  const prefix = `PROACTIVANET_${envPrefixFor(id)}_`;
  const token = env[`${prefix}TOKEN`]?.trim();
  if (!token) {
    throw new ProactivanetClientError(
      `Falta ${prefix}TOKEN: cada instancia de PROACTIVANET_INSTANCES necesita su propio token ` +
        `(no se reutiliza PROACTIVANET_TOKEN entre instancias). Defina ${prefix}TOKEN.`,
    );
  }

  const instanceEnv: Record<string, string | undefined> = {};
  for (const suffix of OVERRIDABLE_SUFFIXES) {
    const scoped = env[`${prefix}${suffix}`];
    instanceEnv[`PROACTIVANET_${suffix}`] = scoped !== undefined ? scoped : env[`PROACTIVANET_${suffix}`];
  }
  instanceEnv.PROACTIVANET_TOKEN = token;
  return instanceEnv;
}

/**
 * Crea un cliente por cada id de PROACTIVANET_INSTANCES. Lanza ProactivanetClientError (con el
 * id de la instancia en el mensaje) si a alguna le falta el token o tiene configuración inválida.
 */
export function buildInstanceRegistry(ids: readonly string[], env: Env): InstanceRegistry {
  const clients = new Map<string, ProactivanetClient>();
  const secrets: string[] = [];
  for (const id of ids) {
    const instanceEnv = envForInstance(id, env);
    let client: ProactivanetClient;
    try {
      client = createProactivanetClient({ env: instanceEnv });
    } catch (err) {
      if (err instanceof ProactivanetClientError) {
        throw new ProactivanetClientError(`Instancia "${id}": ${err.message}`);
      }
      throw err;
    }
    clients.set(id, client);
    secrets.push(instanceEnv.PROACTIVANET_TOKEN as string);
  }
  return { clients, secrets };
}
