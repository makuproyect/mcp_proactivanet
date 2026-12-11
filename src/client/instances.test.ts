import { test } from "node:test";
import assert from "node:assert/strict";

import { ProactivanetClientError } from "./errors.js";
import { buildInstanceRegistry, parseInstanceIds } from "./instances.js";

test("sin PROACTIVANET_INSTANCES no hay instancias (modo instancia única)", () => {
  assert.deepEqual(parseInstanceIds(undefined), []);
  assert.deepEqual(parseInstanceIds(""), []);
  assert.deepEqual(parseInstanceIds("   "), []);
});

test("parsea y recorta espacios de la lista separada por comas", () => {
  assert.deepEqual(parseInstanceIds("demo, prod ,  qa"), ["demo", "prod", "qa"]);
});

test("rechaza un id con mayúsculas, espacios internos o caracteres no permitidos", () => {
  for (const bad of ["Demo", "de mo", "demo_1", "demo/1", "-demo"]) {
    assert.throws(
      () => parseInstanceIds(bad),
      (err: unknown) => err instanceof ProactivanetClientError && /no válido/.test(err.message),
    );
  }
});

test("rechaza ids repetidos", () => {
  assert.throws(
    () => parseInstanceIds("demo,prod,demo"),
    (err: unknown) => err instanceof ProactivanetClientError && /repite/.test(err.message),
  );
});

test("cada instancia exige su propio token: sin fallback al genérico", () => {
  assert.throws(
    () =>
      buildInstanceRegistry(["demo"], {
        PROACTIVANET_TOKEN: "tok_generic_0123456789abcdef",
      }),
    (err: unknown) => err instanceof ProactivanetClientError && /PROACTIVANET_DEMO_TOKEN/.test(err.message),
  );
});

test("hereda host/basePath/scheme genéricos si la instancia no los sobrescribe", () => {
  const { clients, secrets } = buildInstanceRegistry(["demo", "prod"], {
    PROACTIVANET_HOST: "celsoalexdiaz.proactivanet.com",
    PROACTIVANET_BASE_PATH: "/panet",
    PROACTIVANET_DEMO_TOKEN: "tok_demo_0123456789abcdef",
    PROACTIVANET_PROD_TOKEN: "tok_prod_0123456789abcdef",
    PROACTIVANET_PROD_BASE_PATH: "/proactivanet",
  });

  const demo = clients.get("demo");
  const prod = clients.get("prod");
  assert.ok(demo && prod);
  assert.equal(demo.config.host, "celsoalexdiaz.proactivanet.com");
  assert.equal(demo.config.basePath, "/panet");
  assert.equal(prod.config.host, "celsoalexdiaz.proactivanet.com");
  assert.equal(prod.config.basePath, "/proactivanet");
  assert.deepEqual([...secrets].sort(), ["tok_demo_0123456789abcdef", "tok_prod_0123456789abcdef"]);
});

test("un PROACTIVANET_<ID>_HOST inválido se reporta con el id de la instancia", () => {
  assert.throws(
    () =>
      buildInstanceRegistry(["demo"], {
        PROACTIVANET_DEMO_TOKEN: "tok_demo_0123456789abcdef",
        PROACTIVANET_DEMO_HOST: "https://no-deberia-llevar-esquema.test",
      }),
    (err: unknown) => err instanceof ProactivanetClientError && /^Instancia "demo":/.test(err.message),
  );
});

test("ids con guion: PROACTIVANET_CLIENTE_A_TOKEN", () => {
  const { clients } = buildInstanceRegistry(["cliente-a"], {
    PROACTIVANET_CLIENTE_A_TOKEN: "tok_a_0123456789abcdef",
  });
  assert.ok(clients.get("cliente-a"));
});
