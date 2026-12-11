import { test } from "node:test";
import assert from "node:assert/strict";

import { ResponseCache, describeEndpoint } from "./response-cache.js";

function clock(start = 1_000_000): { now: () => number; advance: (ms: number) => void } {
  let t = start;
  return { now: () => t, advance: (ms) => { t += ms; } };
}

test("desactivada por defecto (TTL 0): no guarda nada", () => {
  const cache = ResponseCache.fromEnv({});
  assert.equal(cache.enabled, false);
  cache.set("cadm", "pcs_get", "GET /api/Pcs", { status: 200, data: [1] });
  assert.equal(cache.get("cadm", "GET /api/Pcs"), undefined);
  assert.equal(cache.list().length, 0);
});

test("guarda, acierta, cuenta y caduca según el TTL", () => {
  const c = clock();
  const cache = new ResponseCache(60, 500, 1_000_000, c.now);
  assert.equal(cache.get("cadm", "GET /api/Pcs?$limit=1"), undefined);
  cache.set("cadm", "pcs_get", "GET /api/Pcs?$limit=1", { status: 206, data: [{ Id: "1" }], pagination: { total: 720 } });
  c.advance(10_000);
  const hit = cache.get("cadm", "GET /api/Pcs?$limit=1");
  assert.equal(hit?.ageMs, 10_000);
  assert.equal(hit?.response.pagination?.total, 720);
  assert.equal(cache.get("prod", "GET /api/Pcs?$limit=1"), undefined, "otra instancia no comparte caché");
  assert.equal(cache.list()[0]?.hits, 1);
  c.advance(51_000);
  assert.equal(cache.get("cadm", "GET /api/Pcs?$limit=1"), undefined, "caducada");
  const stats = cache.stats();
  assert.equal(stats.hits, 1);
  assert.equal(stats.misses, 3);
});

test("una escritura vacía solo la caché de su instancia; clear la vacía entera", () => {
  const cache = new ResponseCache(60);
  cache.set("cadm", "pcs_get", "GET /api/Pcs", { status: 200, data: [] });
  cache.set("cadm", "incidents_get", "GET /api/Incidents", { status: 200, data: [] });
  cache.set("prod", "pcs_get", "GET /api/Pcs", { status: 200, data: [] });
  assert.equal(cache.invalidateInstance("cadm"), 2);
  assert.deepEqual(cache.list().map((e) => e.instance), ["prod"]);
  assert.equal(cache.clear(), 1);
  assert.equal(cache.list().length, 0);
});

test("límite de entradas: descarta la usada hace más tiempo (LRU)", () => {
  const cache = new ResponseCache(60, 2);
  cache.set("", "a", "GET /a", { status: 200, data: 1 });
  cache.set("", "b", "GET /b", { status: 200, data: 2 });
  cache.get("", "GET /a"); // /a pasa a ser la más reciente
  cache.set("", "c", "GET /c", { status: 200, data: 3 });
  assert.deepEqual(cache.list().map((e) => e.endpoint).sort(), ["GET /a", "GET /c"]);
});

test("describeEndpoint: ruta con valores y query ordenada", () => {
  assert.equal(
    describeEndpoint("get", "/api/Pcs/{entity_id}/relatedUsers", { entity_id: "a b" }, { $sort: "Name", $limit: 10, $fields: ["Id", "Name"] }),
    "GET /api/Pcs/a%20b/relatedUsers?$fields=Id,Name&$limit=10&$sort=Name",
  );
});

test("variables inválidas: no arranca", () => {
  assert.throws(() => ResponseCache.fromEnv({ CACHE_TTL_SECONDS: "abc" }), /CACHE_TTL_SECONDS/);
});
