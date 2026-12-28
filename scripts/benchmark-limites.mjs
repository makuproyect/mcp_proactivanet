#!/usr/bin/env node
/**
 * Mide los límites de uso de la API de Proactivanet con lecturas ligeras (solo GET de un registro).
 *
 * Fase 1, simultaneidad: ráfagas de N peticiones a la vez, con pausa entre ellas.
 * Fase 2, volumen: ritmo constante por minuto, en escalones crecientes.
 * Se detiene en el primer 429/503, con cualquier otro error o si la latencia se degrada. No reintenta.
 *
 * Uso (PROACTIVANET_TOKEN y PROACTIVANET_HOST en .env; --confirmar repite el host a propósito):
 *   node --env-file=.env scripts/benchmark-limites.mjs                       # solo muestra el plan
 *   node --env-file=.env scripts/benchmark-limites.mjs --confirmar=<host>    # ejecuta
 * Opciones: --rpm=60,120,300,600  --rafagas=2,4,8,16  --segundos=60  --max=1500  --ruta=/api/Priorities
 */
const args = Object.fromEntries(process.argv.slice(2).map((a) => {
  const [k, ...v] = a.replace(/^--/, "").split("=");
  return [k, v.join("=")];
}));
const fail = (msg) => { console.error(msg); process.exit(1); };
const known = ["confirmar", "rpm", "rafagas", "segundos", "max", "ruta"];
for (const k of Object.keys(args)) if (!known.includes(k)) fail(`Opción desconocida: --${k}`);
const ints = (raw, name) => raw.split(",").map((s) => {
  const n = Number(s);
  if (!Number.isInteger(n) || n < 1) fail(`--${name} no es válido: ${raw}`);
  return n;
});

const env = process.env;
const token = env.PROACTIVANET_TOKEN?.trim();
const host = env.PROACTIVANET_HOST?.trim();
if (!token || !host) fail("Faltan PROACTIVANET_TOKEN o PROACTIVANET_HOST.");
const basePath = (env.PROACTIVANET_BASE_PATH ?? "/panet").trim().replace(/^\/*|\/+$/g, "");
const path = args.ruta ?? "/api/Priorities";
const url = `${env.PROACTIVANET_SCHEME?.trim() || "https"}://${host}${basePath ? `/${basePath}` : ""}${path}?$limit=1&$fields=none`;
const rpms = ints(args.rpm ?? "60,120,300,600", "rpm");
const bursts = ints(args.rafagas ?? "2,4,8,16", "rafagas");
const [seconds] = ints(args.segundos ?? "60", "segundos");
const [max] = ints(args.max ?? "1500", "max");
const MAX_IN_FLIGHT = Math.max(...bursts);

const planned = 5 + bursts.reduce((a, b) => a + b, 0) + rpms.reduce((a, r) => a + Math.round((r * seconds) / 60), 0);
console.log(`Destino: ${url}\nRáfagas: ${bursts} | Ritmos/min: ${rpms}, ${seconds} s cada uno | Peticiones previstas: ${planned} (máximo ${max})`);
if (planned > max) fail("El plan supera --max: reduzca escalones o suba el máximo.");
if (args.confirmar !== host) {
  console.log(`Plan sin ejecutar. Para lanzarlo: --confirmar=${host}`);
  process.exit(0);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const pct = (list, p) => {
  const s = [...list].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.floor(s.length * p))] ?? 0;
};
let stop; // primer motivo de parada
let interrupted = false;
process.on("SIGINT", () => { if (interrupted) process.exit(130); interrupted = true; stop ??= "Interrumpido por el usuario."; });

async function request() {
  const start = performance.now();
  try {
    const res = await fetch(url, {
      headers: { Accept: "application/json", Authorization: `${env.PROACTIVANET_TOKEN_PREFIX ?? ""}${token}` },
      redirect: "manual",
      signal: AbortSignal.timeout(30_000),
    });
    const body = await res.text();
    if (!res.ok) {
      const retry = res.headers.get("retry-after");
      stop ??= `HTTP ${res.status}${retry ? ` (Retry-After: ${retry})` : ""}: ${body.replaceAll(token, "[token]").slice(0, 400)}`;
    }
    return { ms: performance.now() - start, ok: res.ok };
  } catch (err) {
    stop ??= `Fallo de red o timeout: ${err.message}`;
    return { ms: performance.now() - start, ok: false };
  }
}

let latencyLimit = Infinity;
function report(label, results, elapsedMs) {
  const lat = results.map((r) => r.ms);
  const p95 = pct(lat, 0.95);
  const ok = results.filter((r) => r.ok).length;
  console.log(`${label}: ${ok}/${results.length} correctas en ${(elapsedMs / 1000).toFixed(1)} s, p50 ${pct(lat, 0.5).toFixed(0)} ms, p95 ${p95.toFixed(0)} ms`);
  if (p95 > latencyLimit) stop ??= `Latencia degradada: p95 ${p95.toFixed(0)} ms (tope ${latencyLimit.toFixed(0)} ms).`;
}

let bestBurst = 0;
let bestRpm = 0;
const base = [];
for (let i = 0; i < 5 && !stop; i++) base.push(await request());
if (!stop) {
  report("Base (de una en una)", base, base.reduce((a, r) => a + r.ms, 0));
  latencyLimit = Math.max(1000, 4 * pct(base.map((r) => r.ms), 0.5));
}

for (const n of bursts) {
  if (stop) break;
  await sleep(3000);
  if (stop) break;
  const start = performance.now();
  const results = await Promise.all(Array.from({ length: n }, request));
  report(`Ráfaga de ${n}`, results, performance.now() - start);
  if (!stop) bestBurst = n;
}

if (!stop) { console.log("Pausa de 60 s para no mezclar las dos fases."); for (let i = 0; i < 60 && !stop; i++) await sleep(1000); }

for (const rpm of rpms) {
  if (stop) break;
  const total = Math.round((rpm * seconds) / 60);
  const start = performance.now();
  const results = [];
  const pending = new Set();
  for (let i = 0; i < total && !stop; i++) {
    const wait = start + (i * 60_000) / rpm - performance.now();
    if (wait > 0) await sleep(wait);
    if (stop) break;
    if (pending.size >= MAX_IN_FLIGHT) { stop ??= `La API no sigue el ritmo: ${pending.size} peticiones pendientes.`; break; }
    const p = request().then((r) => { results.push(r); pending.delete(p); });
    pending.add(p);
  }
  await Promise.all(pending);
  // Completa el escalón para que el ritmo real sea el indicado.
  const rest = start + seconds * 1000 - performance.now();
  if (!stop && rest > 0) await sleep(rest);
  report(`${rpm}/min`, results, performance.now() - start);
  if (!stop) bestRpm = rpm;
}

console.log(`\nMayor ráfaga superada: ${bestBurst || "ninguna"} | Mayor ritmo superado: ${bestRpm ? `${bestRpm}/min` : "ninguno"}`);
console.log(stop ? `Parada: ${stop}` : "Sin límite detectado hasta el máximo probado.");
