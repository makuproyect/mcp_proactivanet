import { test } from "node:test";
import assert from "node:assert/strict";

import { parsePagination } from "../client/proactivanet-client.js";
import { describePagination } from "./pagination.js";

test("parsePagination lee X-Total-Count, X-Count y el Link next", () => {
  const headers = new Headers({
    "X-Total-Count": "720",
    "X-Count": "50",
    Link: "<https://h/panet/api/Pcs?$offset=0&$limit=50>; rel='self', <https://h/panet/api/Pcs?$offset=50&$limit=50>; rel='next'",
  });
  assert.deepEqual(parsePagination(headers), { total: 720, count: 50, nextOffset: 50, nextLimit: 50 });
});

test("parsePagination lee Content-Range (modo Range) y no inventa nada sin cabeceras", () => {
  assert.deepEqual(parsePagination(new Headers({ "Content-Range": "items 1-10/40" })), {
    rangeStart: 1,
    rangeEnd: 10,
    total: 40,
    count: 10,
  });
  assert.equal(parsePagination(new Headers({ "Content-Type": "application/json" })), undefined);
});

test("describePagination: total y siguiente página", () => {
  assert.equal(
    describePagination(206, { total: 720, count: 50, nextOffset: 50, nextLimit: 50 }, 50, 0),
    "[Paginación] total=720, devueltos=50, offset=0; siguiente página: offset=50, limit=50.",
  );
  assert.equal(
    describePagination(200, { total: 720 }, 20, 700),
    "[Paginación] total=720, devueltos=20, offset=700; no hay más páginas.",
  );
  assert.equal(describePagination(206, { total: 720 }, 1, 0), "[Paginación] total=720, devueltos=1, offset=0; siguiente página: offset=1.");
});

test("describePagination: 206 sin cabeceras avisa de que hay más; 200 sin cabeceras no añade nada", () => {
  assert.match(describePagination(206, undefined, 1000, undefined) ?? "", /HTTP 206/);
  assert.equal(describePagination(200, undefined, 3, undefined), null);
});
