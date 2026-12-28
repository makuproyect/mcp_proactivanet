import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { createServer, type AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const SERVER = fileURLToPath(new URL("../server.ts", import.meta.url));

async function freePort(): Promise<number> {
  const probe = createServer();
  await new Promise<void>((resolve) => probe.listen(0, "127.0.0.1", resolve));
  const { port } = probe.address() as AddressInfo;
  await new Promise<void>((resolve) => probe.close(() => resolve()));
  return port;
}

/** Arranca el servidor real solo con estas variables. No llama a ningún Proactivanet. */
async function start(
  env: Record<string, string>,
  check?: (status: (path: string) => Promise<number>) => Promise<void>,
): Promise<{ listening: boolean; log: string }> {
  const cwd = await mkdtemp(join(tmpdir(), "panet-startup-"));
  const port = await freePort();
  const child = spawn(process.execPath, ["--import", import.meta.resolve("tsx"), SERVER], {
    cwd,
    env: {
      PATH: process.env.PATH ?? "",
      MCP_TRANSPORT: "http",
      MCP_HOST: "127.0.0.1",
      PORT: String(port),
      METRICS_LOG_PATH: join(cwd, "metrics.jsonl"),
      ...env,
    },
    stdio: ["ignore", "ignore", "pipe"],
  });
  let log = "";
  const closed = new Promise<void>((resolve) => child.once("close", () => resolve()));
  try {
    const listening = await new Promise<boolean>((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`El servidor no respondió a tiempo: ${log}`)), 30_000);
      child.stderr.on("data", (chunk: Buffer) => {
        log += chunk.toString();
        if (log.includes("escuchando por HTTP")) {
          clearTimeout(timer);
          resolve(true);
        }
      });
      child.once("close", () => {
        clearTimeout(timer);
        resolve(false);
      });
    });
    if (listening && check) {
      await check(async (path) => (await fetch(`http://127.0.0.1:${port}${path}`)).status);
    }
    return { listening, log };
  } finally {
    child.kill("SIGKILL");
    await closed;
    await rm(cwd, { recursive: true, force: true });
  }
}

const HOST = { PROACTIVANET_HOST: "panet.invalid" };

test("multi-instancia sin PROACTIVANET_TOKEN ni panel: arranca y no ofrece /mcp", async () => {
  const { listening, log } = await start(
    { ...HOST, PROACTIVANET_TOKEN: "", PROACTIVANET_INSTANCES: "demo", PROACTIVANET_DEMO_TOKEN: "t-demo" },
    async (status) => {
      assert.equal(await status("/health"), 200);
      assert.equal(await status("/health/demo"), 200);
      assert.equal(await status("/mcp"), 404);
      assert.notEqual(await status("/mcp/demo"), 404);
    },
  );
  assert.ok(listening, log);
});

test("multi-instancia con PROACTIVANET_TOKEN: sigue ofreciendo también /mcp", async () => {
  const { listening, log } = await start(
    { ...HOST, PROACTIVANET_TOKEN: "t", PROACTIVANET_INSTANCES: "demo", PROACTIVANET_DEMO_TOKEN: "t-demo" },
    async (status) => assert.notEqual(await status("/mcp"), 404),
  );
  assert.ok(listening, log);
});

test("sin token, instancias ni panel: no arranca y dice qué falta", async () => {
  const { listening, log } = await start(HOST);
  assert.equal(listening, false);
  assert.match(log, /Falta PROACTIVANET_TOKEN/);
});

test("instancia sin su propio token: no arranca aunque haya PROACTIVANET_TOKEN", async () => {
  const { listening, log } = await start({ ...HOST, PROACTIVANET_TOKEN: "t", PROACTIVANET_INSTANCES: "demo" });
  assert.equal(listening, false);
  assert.match(log, /PROACTIVANET_DEMO_TOKEN/);
});
