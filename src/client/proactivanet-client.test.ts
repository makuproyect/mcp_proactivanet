import { test } from "node:test";
import assert from "node:assert/strict";

import {
  ProactivanetApiError,
  ProactivanetClientError,
  createProactivanetClient,
  serializeQuery,
} from "./proactivanet-client.js";
import { parseRetryAfter } from "./errors.js";

const FAKE_TOKEN = "tok_TEST_0123456789abcdef";

interface Captured {
  url: string;
  init: RequestInit;
}

function mockFetch(
  respond: (url: string) => Response,
  captured: Captured[] = [],
): typeof fetch {
  return (async (input: string | URL | Request, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    captured.push({ url, init: init ?? {} });
    return respond(url);
  }) as typeof fetch;
}

test("sin PROACTIVANET_TOKEN el cliente no se crea", () => {
  assert.throws(
    () => createProactivanetClient({ env: {} }),
    (err: unknown) =>
      err instanceof ProactivanetClientError && /Falta PROACTIVANET_TOKEN/.test(err.message),
  );
});

test("token solo con espacios se considera ausente", () => {
  assert.throws(
    () => createProactivanetClient({ env: { PROACTIVANET_TOKEN: "   " } }),
    ProactivanetClientError,
  );
});

test("valores por defecto de la configuración", () => {
  const client = createProactivanetClient({ env: { PROACTIVANET_TOKEN: FAKE_TOKEN } });
  assert.equal(client.config.scheme, "https");
  assert.equal(client.config.host, "celsoalexdiaz.proactivanet.com");
  assert.equal(client.config.basePath, "/panet");
  assert.equal(client.config.baseUrl, "https://celsoalexdiaz.proactivanet.com/panet");
  assert.equal(client.config.acceptLanguage, "es");
  assert.equal(client.config.tokenPrefix, "");
});

test("variables de entorno sobrescriben los valores por defecto", () => {
  const client = createProactivanetClient({
    env: {
      PROACTIVANET_TOKEN: FAKE_TOKEN,
      PROACTIVANET_HOST: "example.test:8080",
      PROACTIVANET_BASE_PATH: "/proactivanet/",
      PROACTIVANET_SCHEME: "http",
      PROACTIVANET_TOKEN_PREFIX: "Bearer ",
      PROACTIVANET_ACCEPT_LANGUAGE: "en",
    },
  });
  assert.equal(client.config.baseUrl, "http://example.test:8080/proactivanet");
  assert.equal(client.config.tokenPrefix, "Bearer ");
  assert.equal(client.config.acceptLanguage, "en");
});

test("la configuración expuesta nunca contiene el token", () => {
  const client = createProactivanetClient({ env: { PROACTIVANET_TOKEN: FAKE_TOKEN } });
  assert.ok(!JSON.stringify(client).includes(FAKE_TOKEN));
  assert.ok(!JSON.stringify(client.config).includes(FAKE_TOKEN));
});

test("callOperation sustituye path params, serializa query y envía JSON con los headers correctos", async () => {
  const captured: Captured[] = [];
  const client = createProactivanetClient({
    env: { PROACTIVANET_TOKEN: FAKE_TOKEN, PROACTIVANET_TOKEN_PREFIX: "" },
    fetch: mockFetch(
      () =>
        new Response(JSON.stringify({ Id: 7 }), {
          status: 200,
          headers: { "content-type": "application/json" },
        }),
      captured,
    ),
  });

  const result = await client.callOperation<{ Id: number }>({
    method: "PATCH",
    path: "/api/incidents/{incidentId}/customFields/{customFieldId}",
    pathParams: { incidentId: 42, customFieldId: "a b/c" },
    query: { $fields: "Name,Inactive", "$sort": "-Inactive,+Name", "cf.x.view": "%Soft%", empty: "", skip: undefined },
    body: { Name: "Prueba" },
  });

  assert.equal(result.status, 200);
  assert.deepEqual(result.data, { Id: 7 });

  assert.equal(captured.length, 1);
  const first = captured[0];
  assert.ok(first);
  const { url, init } = first;
  assert.equal(
    url,
    "https://celsoalexdiaz.proactivanet.com/panet/api/incidents/42/customFields/a%20b%2Fc" +
      "?%24fields=Name%2CInactive&%24sort=-Inactive%2C%2BName&cf.x.view=%25Soft%25&empty=",
  );
  assert.equal(init.method, "PATCH");
  assert.equal(init.redirect, "manual");
  assert.equal(init.body, JSON.stringify({ Name: "Prueba" }));

  const headers = init.headers as Record<string, string>;
  assert.equal(headers.Authorization, FAKE_TOKEN);
  assert.equal(headers["Accept-Language"], "es");
  assert.equal(headers["Content-Type"], "application/json; charset=utf-8");
});

test("el prefijo configurado se antepone tal cual al token", async () => {
  const captured: Captured[] = [];
  const client = createProactivanetClient({
    env: { PROACTIVANET_TOKEN: FAKE_TOKEN, PROACTIVANET_TOKEN_PREFIX: "Bearer " },
    fetch: mockFetch(() => new Response("[]", { status: 200 }), captured),
  });
  await client.callOperation({ method: "GET", path: "/api/incidents" });
  const captured0 = captured[0];
  assert.ok(captured0);
  assert.equal((captured0.init.headers as Record<string, string>).Authorization, `Bearer ${FAKE_TOKEN}`);
  assert.equal(captured0.init.body, undefined);
});

test("GET con body se rechaza antes de hacer la petición", async () => {
  const captured: Captured[] = [];
  const client = createProactivanetClient({
    env: { PROACTIVANET_TOKEN: FAKE_TOKEN },
    fetch: mockFetch(() => new Response("{}", { status: 200 }), captured),
  });
  await assert.rejects(
    client.callOperation({ method: "GET", path: "/api/incidents", body: { a: 1 } }),
    ProactivanetClientError,
  );
  assert.equal(captured.length, 0);
});

test("falta un path param: error claro y sin petición", async () => {
  const captured: Captured[] = [];
  const client = createProactivanetClient({
    env: { PROACTIVANET_TOKEN: FAKE_TOKEN },
    fetch: mockFetch(() => new Response("{}", { status: 200 }), captured),
  });
  await assert.rejects(
    client.callOperation({ method: "GET", path: "/api/incidents/{id}" }),
    /Falta el parámetro de ruta "id"/,
  );
  assert.equal(captured.length, 0);
});

test("429 expone retryAfterSeconds y mensaje en español", async () => {
  const client = createProactivanetClient({
    env: { PROACTIVANET_TOKEN: FAKE_TOKEN },
    fetch: mockFetch(
      () =>
        new Response(JSON.stringify({ message: "Límite de 100 peticiones por minuto" }), {
          status: 429,
          headers: { "retry-after": "30" },
        }),
    ),
  });
  await assert.rejects(client.callOperation({ method: "GET", path: "/api/incidents" }), (err: unknown) => {
    assert.ok(err instanceof ProactivanetApiError);
    assert.equal(err.status, 429);
    assert.equal(err.retryAfterSeconds, 30);
    assert.match(err.message, /Límite de uso superado \(429\)/);
    assert.match(err.message, /30 s/);
    assert.match(err.message, /Límite de 100 peticiones por minuto/);
    return true;
  });
});

test("503 sin Retry-After indica que no se reintente de inmediato", async () => {
  const client = createProactivanetClient({
    env: { PROACTIVANET_TOKEN: FAKE_TOKEN },
    fetch: mockFetch(() => new Response("", { status: 503 })),
  });
  await assert.rejects(client.callOperation({ method: "GET", path: "/api/x" }), (err: unknown) => {
    assert.ok(err instanceof ProactivanetApiError);
    assert.equal(err.status, 503);
    assert.equal(err.retryAfterSeconds, undefined);
    assert.match(err.message, /Servicio no disponible \(503\)/);
    assert.match(err.message, /no reintente de inmediato/);
    return true;
  });
});

test("401 y 400 producen mensajes claros", async () => {
  const unauthorized = createProactivanetClient({
    env: { PROACTIVANET_TOKEN: FAKE_TOKEN },
    fetch: mockFetch(() => new Response("", { status: 401 })),
  });
  await assert.rejects(unauthorized.callOperation({ method: "GET", path: "/api/x" }), /Token no válido o caducado \(401\)/);

  const invalid = createProactivanetClient({
    env: { PROACTIVANET_TOKEN: FAKE_TOKEN },
    fetch: mockFetch(() => new Response(JSON.stringify({ Name: "obligatorio" }), { status: 400 })),
  });
  await assert.rejects(invalid.callOperation({ method: "POST", path: "/api/x", body: {} }), (err: unknown) => {
    assert.ok(err instanceof ProactivanetApiError);
    assert.equal(err.status, 400);
    assert.match(err.message, /Error de validación \(400\)/);
    return true;
  });
});

test("el token nunca aparece en mensajes ni en rawBody aunque el servidor lo devuelva", async () => {
  const client = createProactivanetClient({
    env: { PROACTIVANET_TOKEN: FAKE_TOKEN, PROACTIVANET_TOKEN_PREFIX: "Bearer " },
    fetch: mockFetch(
      () =>
        new Response(`eco: Bearer ${FAKE_TOKEN} y ${FAKE_TOKEN}`, {
          status: 500,
        }),
    ),
  });
  await assert.rejects(client.callOperation({ method: "GET", path: "/api/x" }), (err: unknown) => {
    assert.ok(err instanceof ProactivanetApiError);
    assert.ok(!err.message.includes(FAKE_TOKEN));
    assert.ok(!String(err.rawBody).includes(FAKE_TOKEN));
    assert.ok(!String(err.stack).includes(FAKE_TOKEN));
    assert.match(String(err.rawBody), /\[REDACTED\]/);
    return true;
  });
});

test("una redirección no se sigue y se reporta como error", async () => {
  const captured: Captured[] = [];
  const client = createProactivanetClient({
    env: { PROACTIVANET_TOKEN: FAKE_TOKEN },
    fetch: mockFetch(
      () => new Response(null, { status: 302, headers: { location: "https://otro.example/login?session=abc#x" } }),
      captured,
    ),
  });
  await assert.rejects(client.callOperation({ method: "GET", path: "/api/x" }), (err: unknown) => {
    assert.ok(err instanceof ProactivanetApiError);
    assert.equal(err.status, 302);
    assert.match(err.message, /redirige a: https:\/\/otro\.example\/login/);
    assert.doesNotMatch(err.message, /session=abc/);
    return true;
  });
  const captured0 = captured[0];
  assert.ok(captured0);
  assert.equal(captured0.init.redirect, "manual");
});

test("un 302 a genericException.paw se reporta como token rechazado", async () => {
  const client = createProactivanetClient({
    env: { PROACTIVANET_TOKEN: FAKE_TOKEN },
    fetch: mockFetch(
      () => new Response(null, { status: 302, headers: { location: "https://h.example/panet/common/exceptions/genericException.paw" } }),
      [],
    ),
  });
  await assert.rejects(client.callOperation({ method: "GET", path: "/api/x" }), (err: unknown) => {
    assert.ok(err instanceof ProactivanetApiError);
    assert.match(err.message, /Token rechazado/);
    assert.doesNotMatch(err.message, /PROACTIVANET_SCHEME/);
    return true;
  });
});

test("parseRetryAfter acepta segundos y fecha HTTP", () => {
  assert.equal(parseRetryAfter("120"), 120);
  assert.equal(parseRetryAfter(null), undefined);
  assert.equal(parseRetryAfter("no-es-valido"), undefined);
  const now = Date.parse("2026-01-01T00:00:00Z");
  assert.equal(parseRetryAfter("Thu, 01 Jan 2026 00:01:00 GMT", now), 60);
  assert.equal(parseRetryAfter("Wed, 31 Dec 2025 23:00:00 GMT", now), 0);
});

test("serializeQuery omite undefined/null y une arrays con coma", () => {
  assert.equal(serializeQuery({ a: 1, b: null, c: undefined, d: [1, 2], e: true }), "a=1&d=1%2C2&e=true");
  assert.equal(serializeQuery(undefined), "");
});

test("serializeQuery acepta filtros IN(...)/BETWEEN(...) bien formados", () => {
  assert.equal(
    serializeQuery({ Id: "IN(a,b,c)" }),
    "Id=IN%28a%2Cb%2Cc%29",
  );
  assert.doesNotThrow(() => serializeQuery({ Fecha: "BETWEEN(2026-01-01,2026-01-31)" }));
});

test("serializeQuery rechaza un filtro IN(...)/BETWEEN(...) sin cerrar", () => {
  assert.throws(
    () => serializeQuery({ CustomField_id: "IN(8625691c-4f70-48be-b5a4-7c407bd84282" }),
    (err: unknown) =>
      err instanceof ProactivanetClientError && /falta el paréntesis de cierre/i.test(err.message),
  );
});

test("serializeQuery rechaza IN(...)/BETWEEN(...) con ids (uuid), bien formado o no", () => {
  // Confirmado contra la API real: SIEMPRE falla ("Cannot parse string 'IN(<uuid>' into Guid"),
  // incluso con un único id y paréntesis bien cerrado.
  assert.throws(
    () => serializeQuery({ Id: "IN(c6d08eeb-9d22-47fd-bb85-18dc5a7ab10f)" }),
    (err: unknown) => err instanceof ProactivanetClientError && /no admite IN\(\.\.\.\)\/BETWEEN\(\.\.\.\)/i.test(err.message),
  );
  assert.throws(
    () =>
      serializeQuery({
        PadCategories_id: "IN(c6d08eeb-9d22-47fd-bb85-18dc5a7ab10f,b6758eca-144a-4add-a1a3-20bc3cb3740f)",
      }),
    (err: unknown) => err instanceof ProactivanetClientError && /lista separada por comas/i.test(err.message),
  );
  // La lista de ids sin el envoltorio IN() sí es válida: no se toca.
  assert.doesNotThrow(() =>
    serializeQuery({ Id: "c6d08eeb-9d22-47fd-bb85-18dc5a7ab10f,b6758eca-144a-4add-a1a3-20bc3cb3740f" }),
  );
});
