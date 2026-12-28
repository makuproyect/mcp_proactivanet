/**
 * Página HTML del dashboard. Todo inline (CSS y JS), sin frameworks ni CDN.
 * El contenido de la API se inserta siempre con textContent (nunca innerHTML).
 * Refresco por polling cada 10 s contra /dashboard/api/*.
 * Tema claro fijo. Colores de método: paleta categórica validada (orden fijo, nunca rotado):
 * GET azul, POST naranja, PUT aqua, PATCH amarillo, DELETE magenta. Estados (ok/aviso/error) con
 * colores de estado reservados y siempre con icono + texto.
 * Nota: esta cadena es un template literal de TypeScript; no usar backticks ni "${" dentro del
 * HTML/JS, ni barras invertidas.
 */
export const DASHBOARD_HTML = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Dashboard MCP Proactivanet</title>
<style>
  :root {
    color-scheme: light;
    --bg:#f5f8fb; --card:#ffffff; --text:#0b2540; --muted:#5b6b7a; --line:#e1e8ef; --grid:#eef2f6;
    --brand-1:#0b2540; --brand-2:#00a0dd; --brand-accent:#8fd0ea; --brand-ink:#0077a8; --neutral:#7d909f;
    --font:"Plus Jakarta Sans", PlusJakartaSans, "Segoe UI", system-ui, -apple-system, Roboto, Helvetica, Arial, sans-serif;
    --m-get:#257de0; --m-post:#f47230; --m-put:#00b894; --m-patch:#f2a600; --m-delete:#ee7fac; --m-other:#8a94a6;
    --good:#0aac23; --good-text:#006c10; --warning:#fbb315; --serious:#f18a59; --critical:#dc3c3d; --critical-text:#b42324;
    --cache:#6a4ce2; --seq:#257de0; --seq-2:#f47230;
  }
  * { box-sizing:border-box; }
  body { margin:0; font:14px/1.45 var(--font); background:var(--bg); color:var(--text); }
  header { background:linear-gradient(120deg, var(--brand-1) 0%, var(--brand-1) 55%, #0a4f7e 100%); color:#fff; padding:22px 28px 64px; border-bottom:4px solid var(--brand-2); }
  header .brand { display:flex; align-items:center; gap:12px; }
  header .brand-logo { height:34px; width:auto; }
  header h1 .dot { color:var(--brand-accent); }
  header .row { max-width:1320px; margin:0 auto; display:flex; flex-wrap:wrap; gap:8px 20px; align-items:flex-end; justify-content:space-between; }
  header h1 { margin:0; font-size:22px; font-weight:700; letter-spacing:-.01em; }
  header .sub { opacity:.85; font-size:13px; margin-top:2px; }
  header .status { font-size:12px; background:rgba(255,255,255,.16); padding:4px 10px; border-radius:999px; }
  header .status.version { cursor:default; }
  header .logout { font:inherit; font-size:12px; color:#fff; background:transparent; border:1px solid rgba(255,255,255,.45); padding:4px 12px; border-radius:999px; cursor:pointer; }
  header .logout:hover { background:rgba(255,255,255,.16); }
  header .status.version.ok { background:rgba(10,172,35,.22); }
  header .status.version.warn { background:rgba(251,179,21,.26); }
  header .status.version.err { background:rgba(220,60,61,.26); }
  main { max-width:1320px; margin:-44px auto 0; padding:0 28px 48px; }
  .muted { color:var(--muted); }
  .banner { display:none; margin:0 0 14px; padding:10px 14px; border-radius:10px; background:#fde8e8; color:#8a1f1f; border:1px solid #f5c2c2; }
  .banner.show { display:block; }
  .toolbar { display:flex; flex-wrap:wrap; gap:8px 10px; align-items:center; margin:0 0 16px; padding:10px 14px; background:var(--card); border-radius:12px; box-shadow:0 1px 2px rgba(20,30,60,.06), 0 4px 16px rgba(20,30,60,.06); }
  .toolbar strong { font-size:13px; }
  .toolbar .sep { width:1px; height:22px; background:var(--line); margin:0 4px; }
  .toolbar input[type=datetime-local] { font:inherit; padding:4px 8px; border:1px solid var(--line); border-radius:8px; background:#fff; color:var(--text); }
  button { font:inherit; font-size:13px; padding:5px 12px; border:1px solid var(--line); border-radius:999px; background:#fff; color:var(--text); cursor:pointer; }
  button:hover { border-color:var(--brand-2); color:var(--brand-ink); }
  button.active { background:var(--brand-1); border-color:var(--brand-1); color:#fff; }
  button.danger { border-color:var(--critical); color:var(--critical-text); }
  button.danger:hover { background:#fdecec; }
  .kpis { display:grid; grid-template-columns:repeat(4, minmax(0, 1fr)); gap:14px; margin-bottom:16px; }
  @media (max-width: 1000px) { .kpis { grid-template-columns:repeat(2, minmax(0, 1fr)); } }
  .kpi { position:relative; background:var(--card); border-radius:12px; padding:14px 16px 14px 18px; box-shadow:0 1px 2px rgba(20,30,60,.06), 0 4px 16px rgba(20,30,60,.06); overflow:hidden; }
  .kpi::before { content:""; position:absolute; left:0; top:0; bottom:0; width:4px; background:var(--accent, var(--brand-1)); }
  .kpi .label { color:var(--muted); font-size:12px; font-weight:600; text-transform:uppercase; letter-spacing:.04em; display:flex; align-items:center; gap:6px; }
  .kpi .icon { display:inline-grid; place-items:center; width:22px; height:22px; border-radius:7px; background:var(--accent-soft, #e8effc); color:var(--accent, var(--brand-1)); font-size:13px; }
  .kpi .value { font-size:28px; font-weight:700; margin-top:6px; font-variant-numeric:tabular-nums; letter-spacing:-.02em; }
  .kpi .sub { color:var(--muted); font-size:12px; margin-top:2px; }
  .state { display:inline-flex; align-items:center; gap:4px; font-size:12px; font-weight:600; padding:1px 8px; border-radius:999px; margin-left:6px; vertical-align:middle; }
  .state.good { background:#e3f6e6; color:var(--good-text); }
  .state.warning { background:#fff4d6; color:#7a5200; }
  .state.critical { background:#fde5e5; color:var(--critical-text); }
  .grid { display:grid; gap:16px; margin-bottom:16px; }
  .g-2-1 { grid-template-columns:minmax(0, 2fr) minmax(0, 1fr); }
  .g-3 { grid-template-columns:repeat(3, minmax(0, 1fr)); }
  .g-1-1 { grid-template-columns:repeat(2, minmax(0, 1fr)); }
  @media (max-width: 1000px) { .g-2-1, .g-3, .g-1-1 { grid-template-columns:minmax(0, 1fr); } }
  .panel { background:var(--card); border-radius:12px; padding:16px 18px; box-shadow:0 1px 2px rgba(20,30,60,.06), 0 4px 16px rgba(20,30,60,.06); overflow-x:auto; margin-bottom:16px; }
  .grid > .panel { margin-bottom:0; }
  .panel h2 { font-size:15px; margin:0; font-weight:650; }
  .panel-head { display:flex; flex-wrap:wrap; gap:8px 16px; align-items:center; justify-content:space-between; margin-bottom:12px; }
  .panel .hint { color:var(--muted); font-size:12px; margin:2px 0 0; }
  .legend { display:flex; flex-wrap:wrap; gap:4px 14px; font-size:12px; color:var(--muted); }
  .legend span { display:inline-flex; align-items:center; gap:5px; }
  .sw { display:inline-block; width:10px; height:10px; border-radius:3px; }
  svg { width:100%; height:auto; display:block; overflow:visible; }
  .axis-label { fill:var(--muted); font-size:11px; }
  .gridline { stroke:var(--grid); stroke-width:1; }
  .baseline { stroke:#cfd5e1; stroke-width:1; }
  .value-label { fill:var(--text); font-size:11px; font-weight:600; }
  .hbar { display:grid; grid-template-columns:minmax(90px, max-content) minmax(60px, 1fr) auto; gap:5px 12px; align-items:center; font-size:13px; }
  .hbar .head { font-size:11px; color:var(--muted); text-transform:uppercase; letter-spacing:.03em; text-align:right; }
  .hbar .head.l { text-align:left; }
  .hbar .col { font-variant-numeric:tabular-nums; text-align:right; white-space:nowrap; min-width:44px; }
  .hbar .col.main { font-weight:650; }
  .hbar .col.dim { color:var(--muted); }
  .hbar .col .err { display:inline-block; min-width:24px; padding:0 6px; border-radius:999px; background:#fde6e6; color:#a32020; font-weight:600; font-size:12px; }
  .hbar .track { display:flex; gap:2px; }
  .hbar .fill.errpart { background:#dc3c3d !important; }
  .toolbar select { font:inherit; padding:4px 8px; border:1px solid var(--grid); border-radius:8px; background:#fff; }
  .hbar .name { display:flex; align-items:center; gap:6px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .hbar .track { height:10px; background:var(--grid); border-radius:999px; overflow:hidden; }
  .hbar .fill { height:100%; border-radius:999px; }
  .hbar .num { font-variant-numeric:tabular-nums; text-align:right; white-space:nowrap; }
  .hbar .num small { color:var(--muted); margin-left:6px; }
  .badge { display:inline-block; min-width:54px; text-align:center; font-size:11px; font-weight:700; letter-spacing:.03em; padding:2px 6px; border-radius:6px; color:#1b2233; }
  .stack { display:flex; height:14px; border-radius:999px; overflow:hidden; gap:2px; background:#fff; margin:4px 0 12px; }
  .stack > div { height:100%; }
  table { width:100%; border-collapse:collapse; }
  th, td { text-align:left; padding:7px 8px; border-bottom:1px solid var(--line); vertical-align:top; }
  th { color:var(--muted); font-weight:600; font-size:12px; background:#f8f9fc; position:sticky; top:0; }
  tbody tr:hover td { background:#f6f8fd; }
  td.num, th.num { text-align:right; font-variant-numeric:tabular-nums; white-space:nowrap; }
  td.msg { word-break:break-word; max-width:420px; }
  td.msg > div { display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden; }
  td.mono { font-family:ui-monospace, SFMono-Regular, Menlo, monospace; font-size:12px; word-break:break-all; }
  .tag-err { color:var(--critical-text); font-weight:600; }
  .tag-ok { color:var(--good-text); font-weight:600; }
  .tag-cache { color:var(--cache); font-weight:600; }
  .empty { color:var(--muted); font-style:italic; }
  th.sortable { cursor:pointer; user-select:none; white-space:nowrap; }
  th.sortable:hover { color:var(--text); }
  th.sorted::after { content:" ▾"; }
  th.sorted.asc::after { content:" ▴"; }
  .scroll { max-height:460px; overflow:auto; }
  #tip { position:fixed; pointer-events:none; z-index:10; background:#1b2233; color:#fff; font-size:12px; line-height:1.4; padding:7px 10px; border-radius:8px; box-shadow:0 6px 20px rgba(0,0,0,.18); display:none; max-width:280px; white-space:pre-line; }
  footer { color:var(--muted); font-size:12px; margin-top:8px; }
</style>
</head>
<body>
<header>
  <div class="row">
    <div>
      <div class="brand"><!--BRAND_LOGO--><h1>MCP <span class="dot">·</span> Proactivanet <span class="dot">·</span> Dashboard</h1></div>
      <div class="sub" id="subtitle">Rendimiento, volumen y caché de las llamadas a la API</div>
    </div>
    <span class="status version" id="version-badge" title="Comprobando la versión en ejecución…">Versión: comprobando…</span>
    <span class="status" id="status">Cargando...</span>
    <button type="button" class="logout" id="logout">Cerrar sesión</button>
  </div>
</header>
<main>
  <div class="banner" id="banner" role="alert"></div>

  <div class="toolbar" role="group" aria-label="Filtros">
    <strong>Desde</strong>
    <input type="datetime-local" id="since-input" step="1" aria-label="Mostrar solo desde esta fecha y hora">
    <button type="button" data-since="all">Todo</button>
    <button type="button" data-since="60">Última hora</button>
    <button type="button" data-since="15">15 min</button>
    <button type="button" data-since="now" title="Oculta todo lo anterior: útil para comprobar si un error vuelve a aparecer después de un cambio">Desde ahora</button>
    <span class="sep"></span>
    <strong>Gráficos</strong>
    <button type="button" data-window="60" class="active">1 h</button>
    <button type="button" data-window="360">6 h</button>
    <button type="button" data-window="1440">24 h</button>
    <span class="sep"></span>
    <strong>Instancia</strong>
    <select id="instance-select" aria-label="Filtrar por instancia"><option value="">Todas</option></select>
    <span class="muted" id="since-label"></span>
  </div>

  <section class="kpis">
    <div class="kpi" style="--accent:#0b2540;--accent-soft:#e6f5fb"><div class="label"><span class="icon">⇄</span>Llamadas</div><div class="value"><span id="k-calls">—</span><span class="state" id="k-calls-state"></span></div><div class="sub" id="k-calls-sub"></div></div>
    <div class="kpi" id="k-ok-card" style="--accent:#0aac23;--accent-soft:#e3f6e6"><div class="label"><span class="icon">✓</span>Éxito</div><div class="value"><span id="k-ok">—</span><span class="state" id="k-ok-state"></span></div><div class="sub" id="k-ok-sub"></div></div>
    <div class="kpi" style="--accent:#257de0;--accent-soft:#e3effc"><div class="label"><span class="icon">⏱</span>Latencia API p50</div><div class="value" id="k-p50">—</div><div class="sub" id="k-p50-sub"></div></div>
    <div class="kpi" style="--accent:#f47230;--accent-soft:#fdebe2"><div class="label"><span class="icon">▲</span>Más lenta</div><div class="value" id="k-max">—</div><div class="sub" id="k-max-sub"></div></div>
    <div class="kpi" style="--accent:#00b894;--accent-soft:#dff6f0"><div class="label"><span class="icon">☰</span>Registros obtenidos</div><div class="value" id="k-items">—</div><div class="sub" id="k-items-sub"></div></div>
    <div class="kpi" style="--accent:#f2a600;--accent-soft:#fdf2d9"><div class="label"><span class="icon">⬇</span>Datos recibidos</div><div class="value" id="k-bytes">—</div><div class="sub" id="k-bytes-sub"></div></div>
    <div class="kpi" style="--accent:#6a4ce2;--accent-soft:#ece8fc"><div class="label"><span class="icon">⚡</span>Desde caché</div><div class="value" id="k-cache">—</div><div class="sub" id="k-cache-sub"></div></div>
    <div class="kpi" style="--accent:#ee7fac;--accent-soft:#fdebf2"><div class="label"><span class="icon">◉</span>Clientes</div><div class="value" id="k-ips">—</div><div class="sub" id="k-ips-sub"></div></div>
  </section>

  <div class="grid g-2-1">
    <section class="panel">
      <div class="panel-head">
        <div><h2>Actividad por método</h2><p class="hint" id="activity-hint">Llamadas por minuto</p></div>
        <div class="legend" id="activity-legend"></div>
      </div>
      <svg id="chart-activity" viewBox="0 0 860 250" role="img" aria-label="Llamadas por intervalo, apiladas por método HTTP"></svg>
    </section>
    <section class="panel">
      <div class="panel-head"><div><h2>Métodos HTTP</h2><p class="hint">Llamadas, % de error y latencia media en la API</p></div></div>
      <div class="hbar" id="methods"></div>
      <div style="margin-top:16px"><h2>Respuestas</h2><p class="hint">Código HTTP o respuesta desde caché</p></div>
      <div class="stack" id="status-stack" role="img" aria-label="Reparto de respuestas"></div>
      <div class="hbar" id="statuses"></div>
    </section>
  </div>

  <div class="grid g-2-1">
    <section class="panel">
      <div class="panel-head">
        <div><h2>Latencia de la API</h2><p class="hint" id="latency-hint">Media y p95 por intervalo (sin las respuestas desde caché)</p></div>
        <div class="legend"><span><i class="sw" style="background:var(--seq)"></i>media</span><span><i class="sw" style="background:var(--seq-2)"></i>p95</span></div>
      </div>
      <svg id="chart-latency" viewBox="0 0 860 220" role="img" aria-label="Latencia media y p95 por intervalo"></svg>
    </section>
    <section class="panel">
      <div class="panel-head"><div><h2>Distribución de tiempos</h2><p class="hint">Llamadas reales a la API por rango de duración</p></div></div>
      <svg id="chart-hist" viewBox="0 0 400 220" role="img" aria-label="Histograma de latencias"></svg>
    </section>
  </div>

  <div class="grid g-1-1">
    <section class="panel">
      <div class="panel-head"><div><h2>Recursos más consultados</h2><p class="hint">Llamadas por recurso de Proactivanet (top 12)</p></div></div>
      <div class="hbar" id="resources"></div>
    </section>
    <section class="panel">
      <div class="panel-head"><div><h2>Tools</h2><p class="hint">Uso, errores, latencia y registros por tool (top 50)</p></div></div>
      <div class="scroll"><table id="t-tools"></table></div>
    </section>
  </div>

  <section class="panel" id="instances-panel" style="display:none">
    <div class="panel-head"><h2>Llamadas por instancia</h2></div>
    <div class="hbar" id="instances"></div>
  </section>

  <section class="panel">
    <div class="panel-head">
      <h2>Registro de llamadas (últimas 100)</h2>
      <label class="muted"><input type="checkbox" id="calls-errors-only"> solo errores</label>
    </div>
    <div class="scroll"><table id="t-calls"></table></div>
  </section>

  <div class="grid g-1-1">
    <section class="panel">
      <div class="panel-head"><h2>Las 20 llamadas más lentas</h2></div>
      <div class="scroll"><table id="t-slowest"></table></div>
    </section>
    <section class="panel">
      <div class="panel-head"><h2>Clientes (IPs)</h2></div>
      <div class="scroll"><table id="t-ips"></table></div>
    </section>
  </div>

  <section class="panel">
    <div class="panel-head"><h2>Últimos 50 errores</h2></div>
    <div class="scroll"><table id="t-errors"></table></div>
  </section>

  <section class="panel">
    <div class="panel-head">
      <div><h2>Caché de consultas</h2><p class="hint" id="cache-stats"></p></div>
      <button type="button" class="danger" id="cache-clear">Vaciar caché</button>
    </div>
    <p class="muted" id="cache-help" style="margin-top:0"></p>
    <div class="scroll"><table id="t-cache"></table></div>
    <h2 style="margin-top:18px">Consultas evitadas por tool (top 10)</h2>
    <p class="hint">Llamadas resueltas sin consultar Proactivanet: respuestas desde caché y errores repetidos. El tiempo ahorrado es lo que tardó la consulta original.</p>
    <table id="t-avoided"></table>
  </section>

  <footer>Clic en una cabecera para ordenar. Los indicadores usan los últimos eventos en memoria (<span id="mem-cap">según la memoria del servidor</span>, incluido el histórico cargado al arrancar), filtrados por "Desde"; los gráficos de actividad y latencia usan la ventana elegida. Sin IP = llamada por stdio.</footer>
</main>
<div id="tip" role="tooltip"></div>
<script>
(function () {
  "use strict";
  var REFRESH_MS = 10000;
  var API = "/dashboard/api/";
  var SVG_NS = "http://www.w3.org/2000/svg";
  var METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE"];
  var METHOD_COLOR = { GET: "#257de0", POST: "#f47230", PUT: "#00b894", PATCH: "#f2a600", DELETE: "#ee7fac" };
  var STATUS_STYLE = {
    "2xx": { color: "#0aac23", icon: "✓", label: "2xx correcto" },
    "caché": { color: "#6a4ce2", icon: "⚡", label: "desde caché" },
    "4xx": { color: "#fbb315", icon: "!", label: "4xx petición rechazada" },
    "5xx": { color: "#dc3c3d", icon: "✕", label: "5xx error del servidor" },
    "error repetido": { color: "#f18a59", icon: "↻", label: "error repetido" },
    "sin respuesta": { color: "#8a94a6", icon: "?", label: "sin respuesta (red)" }
  };
  var inFlight = false;
  var lastMem = null;
  /** Aviso si la ventana del gráfico empieza antes que lo que queda en memoria. */
  function memCut(windowMin) {
    if (!lastMem || !lastMem.full || !lastMem.oldestTs) return "";
    return lastMem.oldestTs > Date.now() - windowMin * 60000 ? " · solo desde " + fmtTime(lastMem.oldestTs) + " (límite de memoria)" : "";
  }
  var windowMinutes = 60;

  function byId(id) { return document.getElementById(id); }
  function setText(id, text) { byId(id).textContent = text; }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; }
  function fmtTime(ts) { return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }); }
  function fmtTimeS(ts) { return new Date(ts).toLocaleTimeString(); }
  function fmtDateTime(ts) { return new Date(ts).toLocaleString(); }
  function fmtMs(ms) { if (ms === null || ms === undefined) return "—"; return ms >= 1000 ? (ms / 1000).toFixed(ms >= 10000 ? 0 : 1) + " s" : Math.round(ms) + " ms"; }
  function fmtPct(f) { return (f * 100).toFixed(f > 0 && f < 0.1 ? 1 : 0) + " %"; }
  function fmtInt(n) { return Number(n || 0).toLocaleString(); }
  function fmtBytes(n) { n = n || 0; return n < 1024 ? n + " B" : (n < 1048576 ? (n / 1024).toFixed(1) + " KB" : (n < 1073741824 ? (n / 1048576).toFixed(1) + " MB" : (n / 1073741824).toFixed(2) + " GB")); }
  function fmtDuration(ms) { if (!ms) return "0 s"; if (ms < 1000) return Math.round(ms) + " ms"; if (ms < 60000) return (ms / 1000).toFixed(1) + " s"; return Math.floor(ms / 60000) + " min " + Math.round((ms % 60000) / 1000) + " s"; }
  function orDash(v) { return (v === null || v === undefined || v === "") ? "—" : String(v); }
  function methodColor(m) { return METHOD_COLOR[m] || "#8a94a6"; }

  // ---- Tooltip -----------------------------------------------------------------------------
  var tip = byId("tip");
  function showTip(evt, text) {
    tip.textContent = text;
    tip.style.display = "block";
    var x = evt.clientX + 14, y = evt.clientY + 14;
    var w = tip.offsetWidth, h = tip.offsetHeight;
    if (x + w > window.innerWidth - 8) x = evt.clientX - w - 14;
    if (y + h > window.innerHeight - 8) y = evt.clientY - h - 14;
    tip.style.left = x + "px"; tip.style.top = y + "px";
  }
  function hideTip() { tip.style.display = "none"; }
  function hover(node, textFn) {
    node.addEventListener("mousemove", function (e) { showTip(e, textFn()); });
    node.addEventListener("mouseleave", hideTip);
  }

  function svgEl(name, attrs) {
    var node = document.createElementNS(SVG_NS, name);
    Object.keys(attrs).forEach(function (k) { node.setAttribute(k, String(attrs[k])); });
    return node;
  }
  function niceMax(v) {
    if (v <= 4) return 4;
    var p = Math.pow(10, Math.floor(Math.log(v) / Math.LN10));
    var steps = [1, 2, 2.5, 5, 10];
    for (var i = 0; i < steps.length; i++) { if (steps[i] * p >= v) return steps[i] * p; }
    return 10 * p;
  }

  /** Ejes comunes: líneas de guía, etiquetas Y a la izquierda y etiquetas de tiempo abajo. */
  function drawFrame(svg, o, maxY, fmtY, buckets) {
    for (var i = 0; i <= 4; i++) {
      var v = maxY * i / 4;
      var y = o.top + o.plotH - (v / maxY) * o.plotH;
      svg.appendChild(svgEl("line", { "class": i === 0 ? "baseline" : "gridline", x1: o.left, x2: o.W, y1: y, y2: y }));
      var t = svgEl("text", { "class": "axis-label", x: o.left - 6, y: y + 4, "text-anchor": "end" });
      t.textContent = fmtY(v);
      svg.appendChild(t);
    }
    var n = buckets.length;
    if (n === 0) return;
    var ticks = 6, used = {};
    for (var k = 0; k <= ticks; k++) {
      var idx = Math.round((n - 1) * k / ticks);
      if (used[idx]) continue;
      used[idx] = true;
      var b = buckets[idx];
      var x = o.left + (idx + 0.5) * o.slot;
      var lab = svgEl("text", { "class": "axis-label", x: x, y: o.H - 4, "text-anchor": k === 0 ? "start" : (k === ticks ? "end" : "middle") });
      lab.textContent = fmtTime(b.ts);
      svg.appendChild(lab);
    }
  }

  // ---- Actividad: barras apiladas por método ------------------------------------------------
  function renderActivity(series) {
    var svg = byId("chart-activity");
    svg.textContent = "";
    var buckets = series.buckets;
    var o = { W: 860, H: 250, top: 10, left: 40, bottom: 22 };
    o.plotH = o.H - o.top - o.bottom;
    o.slot = (o.W - o.left) / Math.max(1, buckets.length);
    var max = 0, present = {};
    buckets.forEach(function (b) { if (b.calls > max) max = b.calls; Object.keys(b.byMethod || {}).forEach(function (m) { present[m] = true; }); });
    var maxY = niceMax(max);
    drawFrame(svg, o, maxY, function (v) { return String(Math.round(v)); }, buckets);
    var barW = Math.max(2, Math.min(22, o.slot * 0.72));
    var order = METHODS.concat(Object.keys(present).filter(function (m) { return METHODS.indexOf(m) < 0; }));
    buckets.forEach(function (b, i) {
      if (b.calls === 0) return;
      var x = o.left + i * o.slot + (o.slot - barW) / 2;
      var yBase = o.top + o.plotH;
      var g = svgEl("g", {});
      order.forEach(function (m) {
        var c = (b.byMethod || {})[m] || 0;
        if (!c) return;
        var h = (c / maxY) * o.plotH;
        yBase -= h;
        g.appendChild(svgEl("rect", { x: x, y: yBase, width: barW, height: Math.max(h - 1, 1), rx: 2, fill: methodColor(m) }));
      });
      if (b.errors > 0) {
        g.appendChild(svgEl("circle", { cx: x + barW / 2, cy: yBase - 7, r: 4, fill: "#dc3c3d", stroke: "#fff", "stroke-width": 2 }));
      }
      var hit = svgEl("rect", { x: o.left + i * o.slot, y: o.top, width: o.slot, height: o.plotH, fill: "transparent" });
      g.appendChild(hit);
      hover(hit, function () {
        var lines = [fmtTime(b.ts) + " · " + b.calls + " llamadas"];
        order.forEach(function (m) { var c = (b.byMethod || {})[m]; if (c) lines.push(m + ": " + c); });
        if (b.cached) lines.push("desde caché: " + b.cached);
        if (b.errors) lines.push("errores: " + b.errors);
        if (b.avgMs !== null) lines.push("latencia media: " + fmtMs(b.avgMs));
        return lines.join(String.fromCharCode(10));
      });
      svg.appendChild(g);
    });
    var legend = byId("activity-legend");
    legend.textContent = "";
    order.filter(function (m) { return present[m] || METHODS.indexOf(m) < 2; }).forEach(function (m) {
      var s = el("span"); var sw = el("i", "sw"); sw.style.background = methodColor(m); s.appendChild(sw); s.appendChild(document.createTextNode(m)); legend.appendChild(s);
    });
    var es = el("span"); var dot = el("i", "sw"); dot.style.background = "#dc3c3d"; dot.style.borderRadius = "50%"; es.appendChild(dot); es.appendChild(document.createTextNode("hubo errores")); legend.appendChild(es);
    setText("activity-hint", "Llamadas cada " + series.bucketMinutes + " min · últimas " + (series.windowMinutes >= 120 ? series.windowMinutes / 60 + " h" : series.windowMinutes + " min") + " · máximo " + max + " por intervalo" + memCut(series.windowMinutes));
  }

  // ---- Latencia: líneas media y p95 (mismo eje: ms) ----------------------------------------
  function renderLatency(series) {
    var svg = byId("chart-latency");
    svg.textContent = "";
    var buckets = series.buckets;
    var o = { W: 860, H: 220, top: 10, left: 52, bottom: 22 };
    o.plotH = o.H - o.top - o.bottom;
    o.slot = (o.W - o.left) / Math.max(1, buckets.length);
    var max = 0;
    buckets.forEach(function (b) { if (b.p95Ms !== null && b.p95Ms > max) max = b.p95Ms; if (b.avgMs !== null && b.avgMs > max) max = b.avgMs; });
    var maxY = niceMax(Math.max(max, 10));
    drawFrame(svg, o, maxY, fmtMs, buckets);
    function line(key, color) {
      var d = "", pen = false;
      buckets.forEach(function (b, i) {
        var v = b[key];
        if (v === null) { pen = false; return; }
        var x = o.left + (i + 0.5) * o.slot, y = o.top + o.plotH - (v / maxY) * o.plotH;
        d += (pen ? " L " : " M ") + x.toFixed(1) + " " + y.toFixed(1);
        pen = true;
      });
      if (d) svg.appendChild(svgEl("path", { d: d, fill: "none", stroke: color, "stroke-width": 2, "stroke-linejoin": "round", "stroke-linecap": "round" }));
      buckets.forEach(function (b, i) {
        var v = b[key];
        if (v === null) return;
        var prev = buckets[i - 1], next = buckets[i + 1];
        if ((prev && prev[key] !== null) || (next && next[key] !== null)) return;
        svg.appendChild(svgEl("circle", { cx: o.left + (i + 0.5) * o.slot, cy: o.top + o.plotH - (v / maxY) * o.plotH, r: 4, fill: color, stroke: "#fff", "stroke-width": 2 }));
      });
    }
    line("p95Ms", "#f47230");
    line("avgMs", "#257de0");
    buckets.forEach(function (b, i) {
      var hit = svgEl("rect", { x: o.left + i * o.slot, y: o.top, width: o.slot, height: o.plotH, fill: "transparent" });
      hover(hit, function () {
        return b.avgMs === null ? fmtTime(b.ts) + " · sin llamadas a la API"
          : fmtTime(b.ts) + String.fromCharCode(10) + "media: " + fmtMs(b.avgMs) + String.fromCharCode(10) + "p95: " + fmtMs(b.p95Ms);
      });
      svg.appendChild(hit);
    });
  }

  // ---- Histograma de latencias -------------------------------------------------------------
  function renderHistogram(buckets) {
    var svg = byId("chart-hist");
    svg.textContent = "";
    var W = 400, H = 220, top = 22, bottom = 26, left = 6;
    var plotH = H - top - bottom;
    var max = 1, total = 0;
    buckets.forEach(function (b) { if (b.count > max) max = b.count; total += b.count; });
    var slot = (W - left) / Math.max(1, buckets.length);
    var barW = Math.min(52, slot * 0.62);
    svg.appendChild(svgEl("line", { "class": "baseline", x1: left, x2: W, y1: top + plotH, y2: top + plotH }));
    buckets.forEach(function (b, i) {
      var h = (b.count / max) * plotH;
      var x = left + i * slot + (slot - barW) / 2;
      var shade = ["#84b9f3", "#519ced", "#257de0", "#1b64be", "#0e3d7e"][i] || "#257de0";
      if (b.count > 0) svg.appendChild(svgEl("rect", { x: x, y: top + plotH - h, width: barW, height: Math.max(h, 2), rx: 4, fill: shade }));
      var v = svgEl("text", { "class": "value-label", x: x + barW / 2, y: top + plotH - h - 6, "text-anchor": "middle" });
      v.textContent = b.count > 0 ? fmtInt(b.count) : "";
      svg.appendChild(v);
      var lab = svgEl("text", { "class": "axis-label", x: x + barW / 2, y: H - 6, "text-anchor": "middle" });
      lab.textContent = b.label;
      svg.appendChild(lab);
      var hit = svgEl("rect", { x: left + i * slot, y: top, width: slot, height: plotH, fill: "transparent" });
      hover(hit, function () { return b.label + ": " + fmtInt(b.count) + " llamadas" + (total ? " (" + fmtPct(b.count / total) + ")" : ""); });
      svg.appendChild(hit);
    });
  }

  // ---- Listas de barras horizontales -------------------------------------------------------
  // opts.cols: columnas numéricas alineadas [{ label, text(r) -> string|Node, cls }]
  // opts.errors(r): parte del valor que fueron errores (se pinta en rojo dentro de la barra).
  function hbars(containerId, rows, opts) {
    var box = byId(containerId);
    box.textContent = "";
    var cols = opts.cols || [{ label: "", text: function (r) { return fmtInt(opts.value(r)); }, cls: "main" }];
    box.style.gridTemplateColumns = "minmax(90px, max-content) minmax(60px, 1fr)" + cols.map(function () { return " auto"; }).join("");
    if (rows.length === 0) { box.style.gridTemplateColumns = "1fr"; box.appendChild(el("div", "empty", "Sin datos")); return; }
    if (opts.cols) {
      box.appendChild(el("div", "head l", opts.nameLabel || ""));
      box.appendChild(el("div", "head", ""));
      cols.forEach(function (c) { box.appendChild(el("div", "head", c.label)); });
    }
    var max = 1;
    rows.forEach(function (r) { if (opts.value(r) > max) max = opts.value(r); });
    rows.forEach(function (r) {
      var name = el("div", "name");
      opts.name(r, name);
      var v = opts.value(r);
      var errs = opts.errors ? Math.min(opts.errors(r), v) : 0;
      var track = el("div", "track");
      var fill = el("div", "fill");
      fill.style.width = Math.max(2, ((v - errs) / max) * 100) + "%";
      fill.style.background = opts.color(r);
      if (v - errs > 0) track.appendChild(fill);
      if (errs > 0) {
        var ef = el("div", "fill errpart");
        ef.style.width = Math.max(2, (errs / max) * 100) + "%";
        track.appendChild(ef);
      }
      var cells = [name, track];
      cols.forEach(function (c) {
        var cell = el("div", "col " + (c.cls || ""));
        var content = c.text(r);
        if (content && typeof content === "object") cell.appendChild(content); else cell.textContent = content === null || content === undefined ? "" : String(content);
        cells.push(cell);
      });
      cells.forEach(function (n) { if (opts.tip) hover(n, function () { return opts.tip(r); }); box.appendChild(n); });
    });
  }
  function errPill(n, total) {
    if (!n) return "";
    var s = el("span", "err", fmtInt(n));
    s.title = total ? fmtPct(n / total) + " de errores" : "";
    return s;
  }
  var resourceColorMap = {}, resourceColorNext = 0;
  function resourceColor(name) {
    if (!resourceColorMap[name]) resourceColorMap[name] = RESOURCE_COLORS[Math.min(resourceColorNext++, RESOURCE_COLORS.length - 1)];
    return resourceColorMap[name];
  }
  var RESOURCE_COLORS = ["#257de0", "#00b894", "#f47230", "#6a4ce2", "#f2a600", "#ee7fac", "#1b64be", "#0e8c70", "#c2571f", "#8a94a6", "#8a94a6", "#8a94a6"];

  function methodBadge(m) { var b = el("span", "badge", m); b.style.background = methodColor(m); return b; }

  function renderPerformance(s) {
    var p = s.performance;
    hbars("methods", p.byMethod, {
      value: function (r) { return r.calls; },
      color: function (r) { return methodColor(r.method); },
      errors: function (r) { return r.errors; },
      name: function (r, n) { n.appendChild(methodBadge(r.method)); },
      nameLabel: "Método",
      cols: [
        { label: "Llamadas", cls: "main", text: function (r) { return fmtInt(r.calls); } },
        { label: "Errores", text: function (r) { return errPill(r.errors, r.calls); } },
        { label: "Media", cls: "dim", text: function (r) { return fmtMs(r.avgMs); } }
      ],
      tip: function (r) { return r.method + String.fromCharCode(10) + fmtInt(r.calls) + " llamadas · " + r.errors + " errores · " + r.cached + " desde caché" + String.fromCharCode(10) + "latencia API media " + fmtMs(r.avgMs) + " · p95 " + fmtMs(r.p95Ms) + String.fromCharCode(10) + fmtInt(r.items) + " registros"; }
    });
    var totalStatus = p.byStatus.reduce(function (a, r) { return a + r.count; }, 0);
    var stack = byId("status-stack");
    stack.textContent = "";
    p.byStatus.forEach(function (r) {
      var st = STATUS_STYLE[r.group] || { color: "#8a94a6", icon: "·", label: r.group };
      var seg = el("div");
      seg.style.background = st.color;
      seg.style.flex = String(r.count);
      hover(seg, function () { return st.label + ": " + fmtInt(r.count) + " (" + fmtPct(r.count / totalStatus) + ")"; });
      stack.appendChild(seg);
    });
    hbars("statuses", p.byStatus, {
      value: function (r) { return r.count; },
      color: function (r) { return (STATUS_STYLE[r.group] || { color: "#8a94a6" }).color; },
      name: function (r, n) { var st = STATUS_STYLE[r.group] || { icon: "·", label: r.group }; n.textContent = st.icon + " " + st.label; },
      nameLabel: "Respuesta",
      cols: [
        { label: "Llamadas", cls: "main", text: function (r) { return fmtInt(r.count); } },
        { label: "%", cls: "dim", text: function (r) { return totalStatus ? fmtPct(r.count / totalStatus) : ""; } }
      ]
    });
    hbars("resources", p.byResource, {
      value: function (r) { return r.calls; },
      color: function (r) { return resourceColor(r.resource); },
      errors: function (r) { return r.errors; },
      name: function (r, n) { var sw = el("i", "sw"); sw.style.background = resourceColor(r.resource); n.appendChild(sw); n.appendChild(document.createTextNode(r.resource)); },
      nameLabel: "Recurso",
      cols: [
        { label: "Llamadas", cls: "main", text: function (r) { return fmtInt(r.calls); } },
        { label: "Errores", text: function (r) { return errPill(r.errors, r.calls); } },
        { label: "Media", cls: "dim", text: function (r) { return fmtMs(r.avgMs); } },
        { label: "Registros", cls: "dim", text: function (r) { return fmtInt(r.items); } }
      ],
      tip: function (r) { return r.resource + String.fromCharCode(10) + fmtInt(r.calls) + " llamadas · " + r.errors + " errores" + String.fromCharCode(10) + "latencia media " + fmtMs(r.avgMs) + " · " + fmtInt(r.items) + " registros"; }
    });
    renderHistogram(p.latencyBuckets);
    setRows("t-tools", p.toolStats);
  }

  function renderSummary(s) {
    var p = s.performance;
    var av = s.avoided || { total: 0, fromCache: 0, repeatedErrors: 0, savedMs: 0, rate: 0, byTool: [] };
    setText("k-calls", fmtInt(s.totalCalls));
    var mem = s.memory || null;
    lastMem = mem;
    var memState = byId("k-calls-state");
    if (mem && mem.full) {
      memState.className = "state warning";
      memState.textContent = "! límite de memoria";
      memState.title = "En memoria caben " + fmtInt(mem.capacity) + " llamadas: se descartan las más antiguas (el fichero de métricas las conserva todas). Lo anterior a " + fmtDateTime(mem.oldestTs) + " no se ve aquí.";
    } else {
      memState.className = "state";
      memState.textContent = "";
      memState.title = "";
    }
    if (mem) setText("mem-cap", "hasta " + fmtInt(mem.capacity) + (mem.full ? ", lleno desde " + fmtDateTime(mem.oldestTs) : ", ahora " + fmtInt(mem.stored)));
    setText("k-calls-sub", fmtInt(p.apiCalls) + " a la API · " + fmtInt(s.totalCalls - p.apiCalls) + " sin llamar" + (s.windowStartTs ? " · desde " + fmtTime(s.windowStartTs) : ""));
    var okRate = s.totalCalls ? 1 - s.errorRate : 1;
    setText("k-ok", s.totalCalls ? fmtPct(okRate) : "—");
    var state = byId("k-ok-state");
    var level = okRate >= 0.97 ? ["good", "✓ bien"] : (okRate >= 0.85 ? ["warning", "! revisar"] : ["critical", "✕ alto"]);
    state.className = "state " + level[0];
    state.textContent = s.totalCalls ? level[1] : "";
    setText("k-ok-sub", fmtInt(s.errorCount) + " errores de " + fmtInt(s.totalCalls));
    setText("k-p50", fmtMs(p.apiP50Ms));
    setText("k-p50-sub", "p95 " + fmtMs(p.apiP95Ms) + " · media " + fmtMs(p.avgMs) + " · p99 " + fmtMs(p.p99Ms));
    setText("k-max", fmtMs(p.maxMs));
    setText("k-items", fmtInt(p.itemsReturned));
    setText("k-items-sub", s.totalCalls ? "≈ " + fmtInt(Math.round(p.itemsReturned / Math.max(1, s.totalCalls - s.errorCount))) + " por llamada correcta" : "");
    setText("k-bytes", fmtBytes(p.bytesReturned));
    setText("k-bytes-sub", s.totalCalls ? "≈ " + fmtBytes(Math.round(p.bytesReturned / Math.max(1, s.totalCalls - s.errorCount))) + " por respuesta" : "");
    setText("k-cache", fmtInt(av.total));
    setText("k-cache-sub", fmtPct(av.rate) + " evitadas · ≈ " + fmtDuration(av.savedMs) + " ahorrados");
    setText("k-ips", fmtInt(s.uniqueIps));
    setText("k-ips-sub", s.callsByInstance && s.callsByInstance.length ? s.callsByInstance.length + " instancias" : "IPs distintas (modo HTTP)");
    setRows("t-avoided", av.byTool);
    var panel = byId("instances-panel");
    if (s.callsByInstance && s.callsByInstance.length > 0) {
      panel.style.display = "";
      hbars("instances", s.callsByInstance, {
        value: function (r) { return r.count; }, color: function () { return "#6a4ce2"; },
        name: function (r, n) { n.textContent = r.instance; },
        nameLabel: "Instancia",
        cols: [
          { label: "Llamadas", cls: "main", text: function (r) { return fmtInt(r.count); } },
          { label: "%", cls: "dim", text: function (r) { return s.totalCalls ? fmtPct(r.count / s.totalCalls) : ""; } }
        ]
      });
    } else {
      panel.style.display = "none";
    }
    renderPerformance(s);
  }

  // ---- Tablas ordenables -------------------------------------------------------------------
  var tables = {};
  function cmp(a, b) {
    if (a === b) return 0;
    if (a === null || a === undefined || a === "") return 1;
    if (b === null || b === undefined || b === "") return -1;
    return a < b ? -1 : 1;
  }
  function defineTable(id, columns, defaultKey, defaultDir) {
    tables[id] = { columns: columns, rows: [], key: defaultKey, dir: defaultDir };
    var table = byId(id);
    var thead = document.createElement("thead");
    var tr = document.createElement("tr");
    columns.forEach(function (col) {
      var th = el("th", "sortable" + (col.num ? " num" : ""), col.label);
      th.setAttribute("data-key", col.key);
      th.title = "Ordenar por " + col.label;
      th.addEventListener("click", function () {
        var t = tables[id];
        if (t.key === col.key) t.dir = t.dir === "asc" ? "desc" : "asc";
        else { t.key = col.key; t.dir = col.firstDir || "desc"; }
        drawTable(id);
      });
      tr.appendChild(th);
    });
    thead.appendChild(tr);
    table.appendChild(thead);
    table.appendChild(document.createElement("tbody"));
  }
  function setRows(id, rows) { tables[id].rows = rows || []; drawTable(id); }
  function drawTable(id) {
    var t = tables[id];
    var col = t.columns.filter(function (c) { return c.key === t.key; })[0];
    var rows = t.rows.slice();
    if (col) rows.sort(function (a, b) { var r = cmp(col.value(a), col.value(b)); return t.dir === "asc" ? r : -r; });
    Array.prototype.forEach.call(byId(id).querySelectorAll("th"), function (th) {
      var active = th.getAttribute("data-key") === t.key;
      th.classList.toggle("sorted", active);
      th.classList.toggle("asc", active && t.dir === "asc");
    });
    var tbody = byId(id).querySelector("tbody");
    tbody.textContent = "";
    if (rows.length === 0) {
      var tr0 = document.createElement("tr");
      var td0 = el("td", "empty", "Sin datos");
      td0.colSpan = t.columns.length;
      tr0.appendChild(td0);
      tbody.appendChild(tr0);
      return;
    }
    rows.forEach(function (row) {
      var tr = document.createElement("tr");
      t.columns.forEach(function (c) {
        var td = el("td", c.cls ? c.cls(row) : (c.num ? "num" : ""));
        if (c.node) td.appendChild(c.node(row)); else td.textContent = c.text(row);
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
  }

  function resultText(e) { return e.outcome === "error" ? (e.cached ? "✕ error (repetido)" : "✕ error") : (e.cached ? "⚡ ok (caché)" : "✓ ok"); }
  function resultCls(e) { return e.outcome === "error" ? "tag-err" : (e.cached ? "tag-cache" : "tag-ok"); }

  var COL = {
    time: { key: "ts", label: "Hora", value: function (e) { return e.ts; }, text: function (e) { return fmtDateTime(e.ts); } },
    method: { key: "method", label: "Método", firstDir: "asc", value: function (e) { return e.method; }, text: function (e) { return e.method; }, node: function (e) { return methodBadge(String(e.method || "").toUpperCase()); } },
    tool: { key: "tool", label: "Tool", firstDir: "asc", value: function (e) { return e.tool; }, text: function (e) { return e.tool; } },
    dur: { key: "durationMs", label: "Duración", num: true, value: function (e) { return e.durationMs; }, text: function (e) { return fmtMs(e.durationMs); } },
    items: { key: "items", label: "Registros", num: true, value: function (e) { return e.items; }, text: function (e) { return e.items === undefined ? "—" : fmtInt(e.items); } },
    result: { key: "outcome", label: "Resultado", firstDir: "asc", value: resultText, text: resultText, cls: resultCls },
    http: { key: "httpStatus", label: "HTTP", num: true, value: function (e) { return e.httpStatus; }, text: function (e) { return orDash(e.httpStatus); } },
    msg: { key: "errorMessage", label: "Mensaje", firstDir: "asc", value: function (e) { return e.errorMessage; }, text: function (e) { return orDash(e.errorMessage); }, cls: function () { return "msg"; },
      node: function (e) { var d = el("div", "", orDash(e.errorMessage)); d.title = e.errorMessage || ""; return d; } },
    ip: { key: "clientIp", label: "IP", firstDir: "asc", value: function (e) { return e.clientIp; }, text: function (e) { return orDash(e.clientIp); } },
    target: { key: "target", label: "Ruta (con id)", firstDir: "asc", value: function (e) { return e.target; }, text: function (e) { return orDash(e.target); }, cls: function () { return "mono"; } },
    inst: { key: "instance", label: "Instancia", firstDir: "asc", value: function (e) { return e.instance; }, text: function (e) { return orDash(e.instance); } }
  };

  defineTable("t-calls", [COL.time, COL.method, COL.tool, COL.target, COL.dur, COL.items, COL.result, COL.http, COL.msg, COL.ip, COL.inst], "ts", "desc");
  defineTable("t-slowest", [COL.time, COL.method, COL.tool, COL.dur, COL.result, COL.http], "durationMs", "desc");
  defineTable("t-errors", [COL.time, COL.method, COL.tool, COL.target, COL.http, COL.msg, COL.ip, COL.inst], "ts", "desc");
  defineTable("t-tools", [
    { key: "tool", label: "Tool", firstDir: "asc", value: function (r) { return r.tool; }, text: function (r) { return r.tool; } },
    { key: "calls", label: "Llamadas", num: true, value: function (r) { return r.calls; }, text: function (r) { return fmtInt(r.calls); } },
    { key: "errors", label: "Errores", num: true, value: function (r) { return r.errors; }, text: function (r) { return r.errors ? fmtInt(r.errors) + " (" + fmtPct(r.errors / r.calls) + ")" : "0"; }, cls: function (r) { return r.errors ? "num tag-err" : "num"; } },
    { key: "avgMs", label: "Media", num: true, value: function (r) { return r.avgMs; }, text: function (r) { return fmtMs(r.avgMs); } },
    { key: "p95Ms", label: "p95", num: true, value: function (r) { return r.p95Ms; }, text: function (r) { return fmtMs(r.p95Ms); } },
    { key: "items", label: "Registros", num: true, value: function (r) { return r.items; }, text: function (r) { return fmtInt(r.items); } }
  ], "calls", "desc");
  defineTable("t-ips", [
    { key: "ip", label: "IP", firstDir: "asc", value: function (r) { return r.ip; }, text: function (r) { return r.ip; } },
    { key: "calls", label: "Llamadas", num: true, value: function (r) { return r.calls; }, text: function (r) { return fmtInt(r.calls); } },
    { key: "errors", label: "Errores", num: true, value: function (r) { return r.errors; }, text: function (r) { return fmtInt(r.errors); } },
    { key: "lastTs", label: "Última actividad", value: function (r) { return r.lastTs; }, text: function (r) { return fmtDateTime(r.lastTs); } }
  ], "calls", "desc");
  defineTable("t-cache", [
    { key: "endpoint", label: "Endpoint (con parámetros)", firstDir: "asc", value: function (c) { return c.endpoint; }, text: function (c) { return c.endpoint; }, cls: function () { return "mono"; } },
    { key: "tool", label: "Tool", firstDir: "asc", value: function (c) { return c.tool; }, text: function (c) { return c.tool; } },
    { key: "instance", label: "Instancia", firstDir: "asc", value: function (c) { return c.instance; }, text: function (c) { return orDash(c.instance); } },
    { key: "cacheClass", label: "Tipo (TTL)", firstDir: "asc", value: function (c) { return c.cacheClass; }, text: function (c) { return orDash(c.cacheClass) + " (" + c.ttlSeconds + " s)"; } },
    { key: "storedAt", label: "Guardada", value: function (c) { return c.storedAt; }, text: function (c) { return fmtTimeS(c.storedAt); } },
    { key: "expiresAt", label: "Caduca en", num: true, firstDir: "asc", value: function (c) { return c.expiresAt; }, text: function (c) { return fmtDuration(Math.max(0, c.expiresAt - Date.now())); } },
    { key: "hits", label: "Aciertos", num: true, value: function (c) { return c.hits; }, text: function (c) { return fmtInt(c.hits); } },
    { key: "bytes", label: "Tamaño", num: true, value: function (c) { return c.bytes; }, text: function (c) { return fmtBytes(c.bytes); } }
  ], "storedAt", "desc");
  defineTable("t-avoided", [
    { key: "tool", label: "Tool", firstDir: "asc", value: function (r) { return r.tool; }, text: function (r) { return r.tool; } },
    { key: "avoided", label: "Consultas evitadas", num: true, value: function (r) { return r.avoided; }, text: function (r) { return fmtInt(r.avoided); } },
    { key: "savedMs", label: "Tiempo ahorrado", num: true, value: function (r) { return r.savedMs; }, text: function (r) { return fmtDuration(r.savedMs); } }
  ], "avoided", "desc");

  function describeTtl(s) {
    var t = s.ttlByClass;
    if (!t) return s.ttlSeconds + " s";
    var text = "operativo " + t.operativo + " s · inventario " + t.inventario + " s · catálogo " + t.catalogo + " s" + (t.historico !== undefined ? " · histórico " + t.historico + " s" : "");
    var extra = Object.keys(t.overrides || {}).map(function (k) { return k + "=" + t.overrides[k]; });
    return extra.length > 0 ? text + " (ajustes: " + extra.join(", ") + ")" : text;
  }

  function renderCache(c) {
    var s = c.stats;
    var help = byId("cache-help");
    var btn = byId("cache-clear");
    if (!s || !s.enabled) {
      setText("cache-stats", "Desactivada");
      help.textContent = "La caché está desactivada: cada consulta va a Proactivanet. Para activarla, defina CACHE_TTL_SECONDS (p. ej. 60) en la configuración del servidor y reinícielo.";
      btn.style.display = "none";
      setRows("t-cache", []);
      return;
    }
    btn.style.display = "";
    var total = s.hits + s.misses;
    setText("cache-stats", fmtInt(s.entries) + " entradas · " + fmtBytes(s.bytes) + " · aciertos " + fmtInt(s.hits) + "/" + fmtInt(total) +
      (total > 0 ? " (" + fmtPct(s.hits / total) + ")" : "") + " · TTL " + describeTtl(s));
    var reasons = s.missReasons ? Object.keys(s.missReasons).filter(function (k) { return s.missReasons[k] > 0; })
      .map(function (k) { return k + " " + s.missReasons[k]; }) : [];
    help.textContent = (reasons.length > 0 ? "Consultas que fueron a la API: " + reasons.join(" · ") + ". " : "") +
      "Solo consultas GET correctas. Una escritura desde el MCP borra la caché de su recurso, de los recursos relacionados y lo que contenga el id modificado; los catálogos y lo archivado se conservan" +
      (s.invalidations > 0 ? " (" + s.invalidations + " entradas invalidadas así)" : "") + ".";
    setRows("t-cache", c.entries);
  }

  function setBanner(message) {
    var banner = byId("banner");
    banner.textContent = message;
    banner.className = message ? "banner show" : "banner";
  }

  // ---- Filtros -----------------------------------------------------------------------------
  var sinceTs = null;
  try { var saved = localStorage.getItem("dashboardSince"); if (saved && /^[0-9]+$/.test(saved)) sinceTs = Number(saved); } catch (e) { /* sin storage */ }
  try { var savedW = localStorage.getItem("dashboardWindow"); if (savedW && /^[0-9]+$/.test(savedW)) windowMinutes = Number(savedW); } catch (e) { /* sin storage */ }

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function toLocalInput(ts) {
    var d = new Date(ts);
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + "T" + pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds());
  }
  function setSince(ts) {
    sinceTs = ts;
    try { if (ts === null) localStorage.removeItem("dashboardSince"); else localStorage.setItem("dashboardSince", String(ts)); } catch (e) { /* sin storage */ }
    byId("since-input").value = ts === null ? "" : toLocalInput(ts);
    setText("since-label", ts === null ? "mostrando todo lo que hay en memoria" : "filtrado desde " + fmtDateTime(ts));
    refresh();
  }
  function setWindow(minutes) {
    windowMinutes = minutes;
    try { localStorage.setItem("dashboardWindow", String(minutes)); } catch (e) { /* sin storage */ }
    Array.prototype.forEach.call(document.querySelectorAll("[data-window]"), function (b) {
      b.classList.toggle("active", Number(b.getAttribute("data-window")) === minutes);
    });
    refresh();
  }
  Array.prototype.forEach.call(document.querySelectorAll("[data-since]"), function (b) {
    b.addEventListener("click", function () {
      var v = b.getAttribute("data-since");
      if (v === "all") setSince(null);
      else if (v === "now") setSince(Date.now());
      else setSince(Date.now() - Number(v) * 60000);
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-window]"), function (b) {
    b.addEventListener("click", function () { setWindow(Number(b.getAttribute("data-window"))); });
  });
  byId("since-input").addEventListener("change", function () {
    var v = byId("since-input").value;
    var ts = v ? new Date(v).getTime() : NaN;
    setSince(isNaN(ts) ? null : ts);
  });
  byId("calls-errors-only").addEventListener("change", function () { refresh(); });
  byId("cache-clear").addEventListener("click", function () {
    if (!confirm("¿Vaciar la caché? Las próximas consultas irán a Proactivanet.")) return;
    fetch(API + "cache/clear", { method: "POST", credentials: "same-origin", headers: { "X-Dashboard-Action": "clear-cache" } })
      .then(function (res) { if (!res.ok) throw new Error("HTTP " + res.status); return res.json(); })
      .then(function (r) { setText("status", "Caché vaciada: " + r.removed + " entradas"); refresh(); })
      .catch(function (err) { setBanner("No se pudo vaciar la caché: " + err.message); });
  });

  var instanceFilter = "";
  try { var savedI = localStorage.getItem("dashboardInstance"); if (savedI && /^[A-Za-z0-9_-]{1,40}$/.test(savedI)) instanceFilter = savedI; } catch (e) { /* sin storage */ }
  function addParam(name, key, value) { return name + (name.indexOf("?") >= 0 ? "&" : "?") + key + "=" + encodeURIComponent(value); }
  function withInstance(name) { return instanceFilter ? addParam(name, "instance", instanceFilter) : name; }
  function withSince(name) {
    return withInstance(sinceTs === null ? name : addParam(name, "since", sinceTs));
  }
  function updateInstanceOptions(list) {
    var sel = byId("instance-select");
    var wanted = sel.disabled ? (list || []).slice() : [""].concat(list || []);
    if (instanceFilter && wanted.indexOf(instanceFilter) < 0) wanted.push(instanceFilter);
    var current = Array.prototype.map.call(sel.options, function (o) { return o.value; });
    if (current.join("|") !== wanted.join("|")) {
      sel.textContent = "";
      wanted.forEach(function (v) { var o = document.createElement("option"); o.value = v; o.textContent = v || "Todas"; sel.appendChild(o); });
    }
    sel.value = instanceFilter;
    setText("subtitle", instanceFilter ? "Instancia " + instanceFilter + " · rendimiento, volumen y caché" : "Todas las instancias · rendimiento, volumen y caché de las llamadas a la API");
  }
  byId("instance-select").addEventListener("change", function () {
    instanceFilter = byId("instance-select").value;
    try { if (instanceFilter) localStorage.setItem("dashboardInstance", instanceFilter); else localStorage.removeItem("dashboardInstance"); } catch (e) { /* sin storage */ }
    refresh();
  });
  var VERSION_REFRESH_MS = 60000;
  function renderVersion(v) {
    var badge = byId("version-badge");
    badge.classList.remove("ok", "warn", "err");
    if (!v.local) {
      badge.classList.add("err");
      badge.textContent = "Versión: desconocida";
      badge.title = v.error || "No se encontró información de git en este despliegue.";
      return;
    }
    var localTxt = v.local.shortSha + " · " + fmtDateTime(Date.parse(v.local.date));
    if (v.upToDate === true) {
      badge.classList.add("ok");
      badge.textContent = "✓ Al día (" + localTxt + ")";
      badge.title = v.local.subject;
    } else if (v.upToDate === false) {
      badge.classList.add("warn");
      badge.textContent = "⚠ Hay una versión nueva en GitHub";
      badge.title = "En ejecución: " + localTxt + " — " + v.local.subject +
        " · En GitHub (" + v.remote.branch + "): " + v.remote.shortSha + " · " + fmtDateTime(Date.parse(v.remote.date)) +
        " — " + v.remote.subject;
    } else {
      badge.textContent = "Versión: " + localTxt;
      badge.title = v.local.subject + (v.error ? " · No se pudo comprobar GitHub: " + v.error : "");
    }
  }
  function loadVersion() {
    getJson("version").then(renderVersion).catch(function () {
      var badge = byId("version-badge");
      badge.classList.remove("ok", "warn");
      badge.classList.add("err");
      badge.textContent = "Versión: error al comprobar";
    });
  }
  function toLogin() { window.location.href = "/dashboard/login"; }
  byId("logout").addEventListener("click", function () {
    fetch("/dashboard/logout", { method: "POST", credentials: "same-origin", headers: { "X-Dashboard-Action": "logout" } })
      .then(toLogin, toLogin);
  });
  function getJson(name) {
    return fetch(API + name, { cache: "no-store", credentials: "same-origin" }).then(function (res) {
      // Sesión caducada, cerrada en otra pestaña o token de la instancia rotado: volver al login.
      if (res.status === 401) { toLogin(); throw new Error("Sesión cerrada"); }
      if (!res.ok) throw new Error("HTTP " + res.status + " en " + name);
      return res.json();
    });
  }
  function bucketFor(minutes) { return minutes <= 60 ? 1 : (minutes <= 360 ? 5 : 15); }

  function refresh() {
    if (inFlight) return;
    inFlight = true;
    Promise.all([
      getJson(withSince("summary")),
      getJson(withInstance("timeseries?bucket=" + bucketFor(windowMinutes) + "&window=" + windowMinutes)),
      getJson(withSince("slowest")),
      getJson(withSince("errors")),
      getJson(withSince("ips")),
      getJson(withSince("calls?limit=100" + (byId("calls-errors-only").checked ? "&errors=1" : ""))),
      getJson(withInstance("cache"))
    ]).then(function (r) {
      if (r[0].scope) {
        // Entró con las credenciales de una instancia: solo ve esa, y vaciar la caché no le corresponde.
        instanceFilter = r[0].scope;
        byId("instance-select").disabled = true;
        byId("cache-clear").style.display = "none";
      }
      updateInstanceOptions(r[0].instances);
      renderSummary(r[0]);
      renderActivity(r[1]);
      renderLatency(r[1]);
      setRows("t-slowest", r[2]);
      var slow = r[2][0];
      setText("k-max-sub", slow ? slow.tool + " · " + fmtDateTime(slow.ts) : "sin llamadas");
      setRows("t-errors", r[3]);
      setRows("t-ips", r[4]);
      setRows("t-calls", r[5]);
      renderCache(r[6]);
      setBanner("");
      setText("status", "Actualizado " + new Date().toLocaleTimeString() + " · cada " + (REFRESH_MS / 1000) + " s");
    }).catch(function (err) {
      setBanner("No se pudieron cargar los datos: " + err.message);
      setText("status", "Error de carga");
    }).then(function () {
      inFlight = false;
    });
  }

  setWindow(windowMinutes);
  setSince(sinceTs);
  setInterval(refresh, REFRESH_MS);
  loadVersion();
  setInterval(loadVersion, VERSION_REFRESH_MS);
})();
</script>
</body>
</html>
`;

/** Pantalla de login del dashboard (formulario sin JS; el servidor pone la cookie y redirige). Sin barras invertidas. */
export const DASHBOARD_LOGIN_HTML = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Entrar · Dashboard MCP Proactivanet</title>
<style>
  * { box-sizing:border-box; }
  body { margin:0; min-height:100vh; display:flex; align-items:center; justify-content:center; padding:24px;
    font:14px/1.45 "Plus Jakarta Sans", PlusJakartaSans, "Segoe UI", system-ui, -apple-system, Roboto, Helvetica, Arial, sans-serif;
    background:linear-gradient(120deg, #0b2540 0%, #0b2540 55%, #0a4f7e 100%); color:#0b2540; }
  .card { width:min(380px, 100%); background:#fff; border-radius:12px; border-top:4px solid #00a0dd; padding:24px; box-shadow:0 12px 40px rgba(0,0,0,.25); }
  .brand { display:flex; align-items:center; gap:10px; margin-bottom:6px; }
  .brand-logo { height:28px; width:auto; }
  h1 { font-size:17px; margin:0; }
  p.sub { margin:0 0 18px; color:#5b6b7a; font-size:12.5px; }
  label { display:flex; flex-direction:column; gap:4px; font-size:12px; color:#5b6b7a; margin-bottom:12px; }
  input { font:inherit; padding:8px 10px; border:1px solid #e1e8ef; border-radius:6px; color:#0b2540; }
  button { width:100%; font:inherit; font-weight:600; padding:9px 16px; border-radius:999px; border:none; background:#0b2540; color:#fff; cursor:pointer; margin-top:4px; }
  .error { background:#fde8e8; color:#8a1f1f; padding:8px 10px; border-radius:6px; margin:0 0 14px; font-size:13px; }
</style>
</head>
<body>
<form class="card" method="post" action="/dashboard/login">
  <div class="brand"><!--BRAND_LOGO--><h1>Dashboard MCP Proactivanet</h1></div>
  <p class="sub">Con el id de tu instancia como usuario y su token MCP como contraseña verás solo tu instancia.</p>
  <!--ERROR-->
  <label>Usuario<input name="username" autocomplete="username" required autofocus></label>
  <label>Contraseña<input name="password" type="password" autocomplete="current-password" required></label>
  <button type="submit">Entrar</button>
</form>
</body>
</html>
`;
