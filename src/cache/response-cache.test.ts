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

test("TTL según el tipo de elemento: operativo, inventario, catálogo, ajustes y sin caché", () => {
  let now = 1_000_000;
  const cache = ResponseCache.fromEnv({ CACHE_TTL_SECONDS: "60", CACHE_TTL_OVERRIDES: "Incidents=15, pcs=900" });
  (cache as unknown as { now: () => number }).now = () => now;
  assert.deepEqual(cache.ttlFor("Problems"), { seconds: 60, cacheClass: "operativo" });
  assert.deepEqual(cache.ttlFor("Devices"), { seconds: 900, cacheClass: "inventario" });
  assert.deepEqual(cache.ttlFor("Priorities"), { seconds: 1800, cacheClass: "catalogo" });
  assert.deepEqual(cache.ttlFor("Incidents"), { seconds: 15, cacheClass: "ajuste" });
  assert.deepEqual(cache.ttlFor("Pcs"), { seconds: 900, cacheClass: "ajuste" });
  assert.equal(cache.ttlFor("Auth").seconds, 0);

  const r = { status: 200, data: [1] };
  cache.set("a", "priorities_get", "GET /api/Priorities", r, "Priorities");
  cache.set("a", "problems_get", "GET /api/Problems", r, "Problems");
  cache.set("a", "auth_get", "GET /api/Auth", r, "Auth");
  assert.equal(cache.get("a", "GET /api/Auth"), undefined);
  now += 61_000;
  assert.equal(cache.get("a", "GET /api/Problems"), undefined);
  assert.equal(cache.get("a", "GET /api/Priorities")?.ttlSeconds, 1800);
  // Una escritura sigue vaciando todo, también los catálogos.
  cache.invalidateInstance("a");
  assert.equal(cache.get("a", "GET /api/Priorities"), undefined);
});

test("CACHE_TTL_SECONDS=0 apaga todo y los ajustes mal escritos se rechazan", () => {
  const off = ResponseCache.fromEnv({ CACHE_TTL_CATALOG_SECONDS: "3600" });
  assert.equal(off.ttlFor("Priorities").seconds, 0);
  assert.throws(() => ResponseCache.fromEnv({ CACHE_TTL_SECONDS: "60", CACHE_TTL_OVERRIDES: "Incidents:15" }), /Tag=segundos/);
});

test("escritura selectiva: conserva catálogos y recursos de otro ámbito; borra su ámbito y el id escrito", () => {
  const cache = ResponseCache.fromEnv({ CACHE_TTL_SECONDS: "60" });
  const r = { status: 200, data: [1] };
  const id = "3fa85f64-5717-4562-b3fc-2c963f66afa6";
  cache.set("a", "priorities_get", "GET /api/Priorities", r, "Priorities");
  cache.set("a", "mobiles_get", "GET /api/Mobiles?$limit=50", r, "Mobiles");
  cache.set("a", "devices_get", "GET /api/Devices", r, "Devices");
  cache.set("a", "incidents_get", "GET /api/Incidents", r, "Incidents");
  cache.set("a", "kbs_get_by_id", `GET /api/Kbs/${id}`, r, "Kbs");
  cache.set("b", "mobiles_get", "GET /api/Mobiles?$limit=50", r, "Mobiles");

  // PATCH a un móvil: cae el ámbito inventario (Mobiles, Devices) y nada más.
  assert.equal(cache.invalidateForWrite("a", "Mobiles", ["0d6c04f6-a708-49a0-962a-45d0cbb3bef4"]), 2);
  assert.ok(cache.get("a", "GET /api/Priorities"));
  assert.ok(cache.get("a", "GET /api/Incidents"));
  assert.ok(cache.get("b", "GET /api/Mobiles?$limit=50"), "otra instancia intacta");
  assert.equal(cache.get("a", "GET /api/Devices"), undefined);

  // Escritura en un recurso de otro ámbito cuya ruta lleva un id cacheado: borra esa entrada.
  cache.invalidateForWrite("a", "Risks", [id]);
  assert.equal(cache.get("a", `GET /api/Kbs/${id}`), undefined);

  // Escritura en un catálogo: toda la instancia.
  cache.invalidateForWrite("a", "Priorities", []);
  assert.equal(cache.get("a", "GET /api/Priorities"), undefined);
});

test("motivo de cada fallo de caché", () => {
  const c = clock();
  const cache = new ResponseCache(60, 500, 20 * 1024 * 1024, c.now);
  const r = { status: 200, data: [1] };
  cache.get("a", "GET /api/Incidents");                     // nueva
  cache.set("a", "t", "GET /api/Incidents", r, "Incidents");
  cache.get("a", "GET /api/Incidents?$limit=5");            // otros parámetros
  cache.invalidateForWrite("a", "Incidents", []);
  cache.get("a", "GET /api/Incidents");                     // invalidada por escritura
  cache.set("a", "t", "GET /api/Incidents", r, "Incidents");
  c.advance(61_000);
  cache.get("a", "GET /api/Incidents");                     // caducada
  assert.deepEqual(cache.stats().missReasons, {
    "nueva": 1, "otros parámetros": 1, "invalidada por escritura": 1, "caducada": 1,
  });
});

test("histórico: archivados y cerrados con TTL largo; lo archivado sobrevive a escrituras del ámbito", async () => {
  const { historyKind } = await import("./response-cache.js");
  assert.equal(historyKind("GET /api/Incidents?$limit=100&Archived=true"), "archivado");
  assert.equal(historyKind("GET /api/Problems?Status=ClosedAndSolved,ClosedNotSolved"), "cerrados");
  assert.equal(historyKind("GET /api/Incidents?Status=Closed,Assigned"), undefined);
  assert.equal(historyKind("GET /api/Incidents"), undefined);

  const c = clock();
  const cache = new ResponseCache(60, 500, 50 * 1024 * 1024, c.now);
  const r = { status: 200, data: [1] };
  const archived = "GET /api/Incidents?Archived=true";
  const closed = "GET /api/Incidents?Status=Closed";
  cache.set("a", "incidents_get", archived, r, "Incidents");
  cache.set("a", "incidents_get", closed, r, "Incidents");
  cache.set("a", "incidents_get", "GET /api/Incidents", r, "Incidents");
  c.advance(30 * 60_000);
  assert.ok(cache.get("a", archived), "sigue a los 30 min");
  assert.ok(cache.get("a", closed));
  assert.equal(cache.get("a", "GET /api/Incidents"), undefined, "lo operativo caducó");
  assert.match(cache.list().find((e) => e.endpoint === archived)?.cacheClass ?? "", /histórico/);

  // PATCH a otra incidencia: cae la lista de cerradas, no la de archivadas.
  cache.invalidateForWrite("a", "Incidents", ["0d6c04f6-a708-49a0-962a-45d0cbb3bef4"]);
  assert.ok(cache.get("a", archived));
  assert.equal(cache.get("a", closed), undefined);
});
