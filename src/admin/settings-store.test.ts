import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { SettingsStore } from "./settings-store.js";

test("SettingsStore: sin fichero previo no hay smtp guardado", async () => {
  const dir = await mkdtemp(join(tmpdir(), "mcp-settings-"));
  try {
    const store = await SettingsStore.load({ ADMIN_SETTINGS_PATH: join(dir, "settings.json") });
    assert.equal(store.getSmtp(), null);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("SettingsStore: setSmtp persiste en disco con permisos 0600 y se recarga igual", async () => {
  const dir = await mkdtemp(join(tmpdir(), "mcp-settings-"));
  const path = join(dir, "settings.json");
  try {
    const store = await SettingsStore.load({ ADMIN_SETTINGS_PATH: path });
    const entry = await store.setSmtp({
      host: "smtp-relay.cadm-home.com",
      port: 25,
      starttls: true,
      insecureTls: true,
      fromAddress: "mcp@cadm-home.com",
    });
    assert.equal(entry.host, "smtp-relay.cadm-home.com");
    assert.ok(entry.updatedAt > 0);

    const stat = await (await import("node:fs/promises")).stat(path);
    assert.equal(stat.mode & 0o777, 0o600);

    const reloaded = await SettingsStore.load({ ADMIN_SETTINGS_PATH: path });
    assert.deepEqual(reloaded.getSmtp(), entry);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("SettingsStore: clearSmtp borra el ajuste guardado y persiste el fichero vacío", async () => {
  const dir = await mkdtemp(join(tmpdir(), "mcp-settings-"));
  const path = join(dir, "settings.json");
  try {
    const store = await SettingsStore.load({ ADMIN_SETTINGS_PATH: path });
    await store.setSmtp({ host: "x", port: 25, starttls: true, insecureTls: true, fromAddress: "a@b.com" });
    await store.clearSmtp();
    assert.equal(store.getSmtp(), null);

    const text = await readFile(path, "utf8");
    assert.deepEqual(JSON.parse(text), {});

    const reloaded = await SettingsStore.load({ ADMIN_SETTINGS_PATH: path });
    assert.equal(reloaded.getSmtp(), null);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
