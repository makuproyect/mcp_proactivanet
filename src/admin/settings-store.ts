/**
 * Persistencia de ajustes del servidor editables desde el panel web (ver src/admin/admin.ts),
 * para no depender de variables de entorno + reinicio. Mismo patrón que src/admin/store.ts
 * (InstanceStore): fichero JSON local, permisos 0600/0700, escritura serializada.
 *
 * Por ahora solo guarda la configuración del relay SMTP (envío de configuración de conexión por
 * correo, ver handleSendEmail en admin.ts). Si no hay nada guardado aquí, se sigue usando
 * SMTP_RELAY_HOST/SMTP_RELAY_PORT/SMTP_RELAY_STARTTLS/SMTP_RELAY_TLS_INSECURE/SMTP_FROM_ADDRESS
 * (variables de entorno), para no romper instalaciones existentes: lo guardado aquí, si existe,
 * tiene prioridad sobre el entorno.
 *
 * No hay credenciales en este fichero (el relay interno no usa usuario/contraseña): se crea con
 * permisos 0600 igualmente, por consistencia con el resto de data/.
 */

import { mkdir, chmod, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

export interface StoredSmtpConfig {
  readonly host: string;
  readonly port: number;
  readonly starttls: boolean;
  readonly insecureTls: boolean;
  readonly fromAddress: string;
  /** Epoch ms de la última edición, informativo. */
  readonly updatedAt: number;
}

interface SettingsData {
  smtp?: StoredSmtpConfig;
}

const DEFAULT_PATH = "data/settings.json";

function messageOf(err: unknown): string {
  return err instanceof Error ? err.message : "error desconocido";
}

function isStoredSmtpConfigLike(value: unknown): value is StoredSmtpConfig {
  if (value === null || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return typeof v.host === "string" && typeof v.port === "number" && typeof v.fromAddress === "string";
}

export class SettingsStore {
  private readonly path: string;
  private smtp: StoredSmtpConfig | null = null;
  private writeQueue: Promise<void> = Promise.resolve();

  private constructor(path: string) {
    this.path = path;
  }

  static async load(env: Readonly<Record<string, string | undefined>> = process.env): Promise<SettingsStore> {
    const configured = env.ADMIN_SETTINGS_PATH?.trim();
    const path = resolve(configured && configured !== "" ? configured : DEFAULT_PATH);
    const store = new SettingsStore(path);

    try {
      await mkdir(dirname(path), { recursive: true, mode: 0o700 });
      await chmod(dirname(path), 0o700).catch(() => undefined);
    } catch (err) {
      console.error(`No se pudo crear el directorio de ${path}: ${messageOf(err)}. El panel no podrá guardar ajustes.`);
    }

    try {
      await chmod(path, 0o600).catch(() => undefined);
      const text = await readFile(path, "utf8");
      const parsed: unknown = JSON.parse(text);
      if (parsed !== null && typeof parsed === "object") {
        const smtp = (parsed as SettingsData).smtp;
        if (isStoredSmtpConfigLike(smtp)) store.smtp = smtp;
      }
    } catch (err) {
      const code = (err as NodeJS.ErrnoException).code;
      if (code !== "ENOENT") {
        console.error(`No se pudo leer ${path}: ${messageOf(err)}. Se empieza sin ajustes guardados.`);
      }
    }
    return store;
  }

  getSmtp(): StoredSmtpConfig | null {
    return this.smtp;
  }

  async setSmtp(config: Omit<StoredSmtpConfig, "updatedAt">): Promise<StoredSmtpConfig> {
    const entry: StoredSmtpConfig = { ...config, updatedAt: Date.now() };
    this.smtp = entry;
    await this.persist();
    return entry;
  }

  async clearSmtp(): Promise<void> {
    this.smtp = null;
    await this.persist();
  }

  private persist(): Promise<void> {
    const snapshot: SettingsData = this.smtp ? { smtp: this.smtp } : {};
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
