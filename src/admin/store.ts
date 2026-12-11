/**
 * Persistencia de las instancias dadas de alta desde el panel web (ver src/admin/admin.ts).
 *
 * Las instancias de PROACTIVANET_INSTANCES (variables de entorno) y las del panel web conviven:
 * las de entorno se gestionan editando .env (como siempre); las del panel se guardan en un
 * fichero JSON local (ADMIN_INSTANCES_PATH, default data/instances.json) y SOLO se pueden
 * añadir/editar/borrar desde el panel. Un id no puede estar en ambos sitios a la vez (error claro
 * al arrancar si colisiona), para que no haya ambigüedad sobre quién manda en cada instancia.
 *
 * El fichero contiene tokens en texto plano: misma sensibilidad que .env. Se crea con permisos
 * 0600 (directorio 0700), igual que data/metrics.jsonl, y nunca se versiona (ver .gitignore).
 */

import { mkdir, chmod, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

import type { InstanceConfig } from "../client/instances.js";

export interface StoredInstance extends InstanceConfig {
  readonly id: string;
  /** Epoch ms de alta o última edición, informativo. */
  readonly updatedAt: number;
}

const DEFAULT_PATH = "data/instances.json";

function messageOf(err: unknown): string {
  return err instanceof Error ? err.message : "error desconocido";
}

function isStoredInstanceLike(value: unknown): value is StoredInstance {
  if (value === null || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return typeof v.id === "string" && typeof v.token === "string";
}

export class InstanceStore {
  private readonly path: string;
  private instances = new Map<string, StoredInstance>();
  private writeQueue: Promise<void> = Promise.resolve();

  private constructor(path: string) {
    this.path = path;
  }

  static async load(env: Readonly<Record<string, string | undefined>> = process.env): Promise<InstanceStore> {
    const configured = env.ADMIN_INSTANCES_PATH?.trim();
    const path = resolve(configured && configured !== "" ? configured : DEFAULT_PATH);
    const store = new InstanceStore(path);

    try {
      await mkdir(dirname(path), { recursive: true, mode: 0o700 });
      await chmod(dirname(path), 0o700).catch(() => undefined);
    } catch (err) {
      console.error(`No se pudo crear el directorio de ${path}: ${messageOf(err)}. El panel no podrá guardar cambios.`);
    }

    try {
      await chmod(path, 0o600).catch(() => undefined);
      const text = await readFile(path, "utf8");
      const parsed: unknown = JSON.parse(text);
      if (Array.isArray(parsed)) {
        for (const item of parsed) {
          if (isStoredInstanceLike(item)) store.instances.set(item.id, item);
        }
      }
    } catch (err) {
      const code = (err as NodeJS.ErrnoException).code;
      if (code !== "ENOENT") {
        console.error(`No se pudo leer ${path}: ${messageOf(err)}. Se empieza sin instancias guardadas.`);
      }
    }
    return store;
  }

  list(): StoredInstance[] {
    return [...this.instances.values()].sort((a, b) => a.id.localeCompare(b.id));
  }

  get(id: string): StoredInstance | undefined {
    return this.instances.get(id);
  }

  has(id: string): boolean {
    return this.instances.has(id);
  }

  /** Añade o reemplaza una instancia y persiste el cambio. No valida el id ni el token (lo hace el llamador). */
  async upsert(entry: StoredInstance): Promise<void> {
    this.instances.set(entry.id, entry);
    await this.persist();
  }

  async remove(id: string): Promise<boolean> {
    const existed = this.instances.delete(id);
    if (existed) await this.persist();
    return existed;
  }

  private persist(): Promise<void> {
    const snapshot = this.list();
    this.writeQueue = this.writeQueue
      .then(() => writeFile(this.path, JSON.stringify(snapshot, null, 2), { encoding: "utf8", mode: 0o600 }))
      .then(() => chmod(this.path, 0o600).catch(() => undefined))
      .catch((err: unknown) => {
        console.error(`No se pudo guardar ${this.path}: ${messageOf(err)}`);
        throw err;
      });
    return this.writeQueue;
  }
}
