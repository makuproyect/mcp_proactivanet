import { test } from "node:test";
import assert from "node:assert/strict";
import { getVersionStatus } from "./version-info.js";

// No se simula git ni GitHub: se ejecuta sobre el propio checkout. Por eso solo se comprueba la
// forma de la respuesta y que nunca lanza, no el contenido exacto (depende de red y del commit
// actual, que cambia con cada commit).
test("getVersionStatus nunca lanza y, si hay git, informa un commit local bien formado", async () => {
  const status = await getVersionStatus();
  assert.equal(typeof status, "object");
  if (status.local) {
    assert.match(status.local.sha, /^[0-9a-f]{40}$/);
    assert.match(status.local.shortSha, /^[0-9a-f]{7,}$/);
    assert.equal(status.local.sha.startsWith(status.local.shortSha), true);
  }
  if (status.remote) {
    assert.match(status.remote.sha, /^[0-9a-f]{40}$/);
    assert.equal(typeof status.remote.branch, "string");
  }
  assert.ok(status.upToDate === null || typeof status.upToDate === "boolean");
});
