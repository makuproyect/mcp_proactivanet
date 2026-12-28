import assert from "node:assert/strict";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { test, type TestContext } from "node:test";
import { buildClientForInstance, buildInstanceRegistry } from "./instances.js";
import { DEFAULT_LIMITS, RequestLimiter, RequestNotSentError, limitsFromEnv, sharedLimiter } from "./request-limiter.js";

const flush = async (): Promise<void> => { for (let i = 0; i < 10; i++) await Promise.resolve(); };

/** Avanza el reloj simulado en pasos de 50 ms, dejando correr las promesas. */
async function advance(t: TestContext, ms: number): Promise<void> {
  for (let done = 0; done < ms; done += 50) { t.mock.timers.tick(50); await flush(); }
}

function maxInWindow(times: number[], windowMs: number): number {
  return Math.max(0, ...times.map((from) => times.filter((x) => x >= from && x < from + windowMs).length));
}

test("300 lecturas y 100 escrituras de golpe nunca superan simultaneidad, ritmo por segundo ni por minuto", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"], now: 1_000_000 });
  const limiter = new RequestLimiter({ ...DEFAULT_LIMITS, maxWaitMs: 600_000 });
  const all: number[] = [];
  const writes: number[] = [];
  let active = 0, activeWrites = 0, peak = 0, peakWrites = 0, done = 0;
  for (let i = 0; i < 400; i++) {
    const write = i % 4 === 0;
    void limiter.run(write, async () => {
      all.push(Date.now()); if (write) writes.push(Date.now());
      peak = Math.max(peak, ++active); if (write) peakWrites = Math.max(peakWrites, ++activeWrites);
      await new Promise((r) => setTimeout(r, 1500));
      active--; if (write) activeWrites--; done++;
    });
  }
  await advance(t, 300_000);
  assert.equal(done, 400);
  assert.equal(peak, 5);
  assert.equal(peakWrites, 2);
  assert.ok(maxInWindow(all, 1000) <= 5);
  assert.ok(maxInWindow(writes, 1000) <= 2);
  assert.ok(maxInWindow(all, 60_000) <= 300);
  assert.ok(maxInWindow(writes, 60_000) <= 60);
});

test("solo escrituras: aprovecha el cupo de 60 por minuto y no lo supera", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"], now: 1_000_000 });
  const limiter = new RequestLimiter({ ...DEFAULT_LIMITS, maxWaitMs: 600_000 });
  const times: number[] = [];
  for (let i = 0; i < 130; i++) void limiter.run(true, async () => { times.push(Date.now()); });
  await advance(t, 200_000);
  assert.equal(times.length, 130);
  assert.equal(maxInWindow(times, 60_000), 60);
});

test("lo que no sale a tiempo se rechaza sin enviarlo", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"], now: 1_000_000 });
  const limiter = new RequestLimiter({ ...DEFAULT_LIMITS, maxWritesPerMinute: 1, maxWaitMs: 5000 });
  let sent = 0;
  await limiter.run(true, async () => { sent++; });
  const second = limiter.run(true, async () => { sent++; });
  const check = assert.rejects(second, (e: Error) => e instanceof RequestNotSentError && /NO enviada/.test(e.message));
  await advance(t, 5000);
  await check;
  assert.equal(sent, 1);
});

test("tras un 429 no sale nada hasta que pasa Retry-After, y un error no bloquea el cupo", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"], now: 1_000_000 });
  const limiter = new RequestLimiter({ ...DEFAULT_LIMITS, maxConcurrent: 1 });
  await assert.rejects(limiter.run(false, async () => { throw new Error("fallo"); }), /fallo/);
  limiter.pause(429, 60);
  await assert.rejects(limiter.run(false, async () => 1), /respondió 429.*Espere 60 s/);
  await advance(t, 40_000);
  const waiting = limiter.run(false, async () => Date.now());
  await advance(t, 21_000);
  assert.ok((await waiting) >= 1_060_000);
});

test("multi-instancia: mismo destino comparte cupo y pausa; otro destino no se ve afectado", async () => {
  const hits: string[] = [];
  let limited = false;
  const server = createServer((req, res) => {
    hits.push(req.url ?? "");
    if (limited && req.url?.startsWith("/a/")) { res.writeHead(429, { "retry-after": "120" }); res.end("{}"); return; }
    res.writeHead(200, { "content-type": "application/json" }); res.end("[]");
  });
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  try {
    const host = `127.0.0.1:${(server.address() as AddressInfo).port}`;
    const make = (id: string, basePath: string) => buildClientForInstance(id, { host, basePath, scheme: "http", token: `t-${id}` }, {});
    const get = { method: "GET", path: "/api/X" } as const;
    const a1 = make("a1", "/a"), a2 = make("a2", "/a"), b = make("b", "/b");
    await a1.callOperation(get);
    limited = true;
    await assert.rejects(a1.callOperation(get), /429/);
    const before = hits.length;
    await assert.rejects(a2.callOperation(get), RequestNotSentError);
    // Editar la instancia en /admin recrea su cliente: la pausa se mantiene.
    await assert.rejects(make("a1", "/a").callOperation(get), RequestNotSentError);
    assert.equal(hits.length, before);
    assert.equal((await b.callOperation(get)).status, 200);
  } finally {
    server.close();
  }
});

test("límites por instancia, herencia, validación y el más estricto si comparten destino", () => {
  buildInstanceRegistry(["uno", "dos"], {
    PROACTIVANET_HOST: "limites.test", PROACTIVANET_MAX_PER_MINUTE: "100",
    PROACTIVANET_UNO_TOKEN: "x", PROACTIVANET_UNO_BASE_PATH: "/uno", PROACTIVANET_UNO_MAX_PER_MINUTE: "40",
    PROACTIVANET_DOS_TOKEN: "y", PROACTIVANET_DOS_BASE_PATH: "/dos",
  });
  const loose = { ...DEFAULT_LIMITS, maxPerMinute: 9999 };
  assert.equal(sharedLimiter("https://limites.test/uno", loose).config.maxPerMinute, 40);
  assert.equal(sharedLimiter("https://LIMITES.test/dos", loose).config.maxPerMinute, 100);
  assert.deepEqual(limitsFromEnv({}), DEFAULT_LIMITS);
  for (const bad of ["0", "-1", "abc", "1.5"]) assert.throws(() => limitsFromEnv({ PROACTIVANET_MAX_CONCURRENT: bad }), /entero mayor que 0/);
});
