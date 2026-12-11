/**
 * Página HTML del dashboard. Todo inline (CSS y JS), sin frameworks ni CDN.
 * El contenido de la API se inserta siempre con textContent (nunca innerHTML).
 * Refresco por polling cada 10 s contra /dashboard/api/*.
 * Nota: esta cadena es un template literal de TypeScript; no usar backticks ni "${" dentro del HTML/JS.
 */
export const DASHBOARD_HTML = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Dashboard MCP Proactivanet</title>
<style>
  :root { --bg:#f5f7fa; --card:#ffffff; --text:#1d2433; --muted:#6b7487; --line:#e3e7ee; --accent:#2f6fdb; --err:#d64545; --ok:#2e9d5b; --banner-bg:#fde8e8; --banner-fg:#8a1f1f; }
  @media (prefers-color-scheme: dark) {
    :root { --bg:#12151c; --card:#1b202b; --text:#e6e9ef; --muted:#97a0b3; --line:#2b3242; --accent:#6ea8ff; --err:#ff7a7a; --ok:#58c98a; --banner-bg:#3d1d1d; --banner-fg:#ffb3b3; }
  }
  * { box-sizing: border-box; }
  body { margin:0; font: 14px/1.45 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; background:var(--bg); color:var(--text); }
  header { padding:16px 24px; border-bottom:1px solid var(--line); background:var(--card); display:flex; flex-wrap:wrap; gap:6px 16px; align-items:baseline; justify-content:space-between; }
  h1 { font-size:18px; margin:0; }
  h2 { font-size:15px; margin:0 0 10px; }
  main { padding:20px 24px 40px; max-width:1200px; margin:0 auto; }
  .muted { color:var(--muted); }
  .banner { display:none; margin:0 0 16px; padding:10px 12px; border-radius:6px; background:var(--banner-bg); color:var(--banner-fg); }
  .banner.show { display:block; }
  .cards { display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:12px; margin-bottom:16px; }
  .card, .panel { background:var(--card); border:1px solid var(--line); border-radius:8px; }
  .card { padding:14px 16px; }
  .card .label { color:var(--muted); font-size:12px; text-transform:uppercase; letter-spacing:.04em; }
  .card .value { font-size:26px; font-weight:600; margin-top:4px; font-variant-numeric:tabular-nums; }
  .card .sub { color:var(--muted); font-size:12px; margin-top:2px; }
  .panel { padding:14px 16px; margin-bottom:16px; overflow-x:auto; }
  .grid-2 { display:grid; grid-template-columns:repeat(auto-fit, minmax(420px, 1fr)); gap:16px; }
  .grid-2 > .panel { margin-bottom:0; }
  table { width:100%; border-collapse:collapse; }
  th, td { text-align:left; padding:6px 8px; border-bottom:1px solid var(--line); vertical-align:top; }
  th { color:var(--muted); font-weight:500; font-size:12px; }
  td.num, th.num { text-align:right; font-variant-numeric:tabular-nums; white-space:nowrap; }
  td.msg { word-break:break-word; max-width:420px; }
  .tag-err { color:var(--err); font-weight:600; }
  .tag-ok { color:var(--ok); }
  .empty { color:var(--muted); font-style:italic; }
  svg { width:100%; height:auto; display:block; }
  .bar-calls { fill:var(--accent); }
  .bar-err { fill:var(--err); }
  .axis { stroke:var(--line); stroke-width:1; }
  .axis-label { fill:var(--muted); font-size:11px; }
  .legend { margin-bottom:8px; }
  .legend span { margin-right:14px; }
  .dot { display:inline-block; width:10px; height:10px; border-radius:2px; margin-right:4px; vertical-align:middle; }
  .dot-calls { background:var(--accent); }
  .dot-err { background:var(--err); }
  .toolbar { display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin:0 0 16px; padding:10px 12px; background:var(--card); border:1px solid var(--line); border-radius:8px; }
  .toolbar input[type=datetime-local] { font:inherit; padding:4px 6px; border:1px solid var(--line); border-radius:6px; background:var(--bg); color:var(--text); }
  button { font:inherit; padding:4px 10px; border:1px solid var(--line); border-radius:6px; background:var(--bg); color:var(--text); cursor:pointer; }
  button:hover { border-color:var(--accent); }
  button.danger { border-color:var(--err); color:var(--err); }
  .pill { display:inline-block; padding:1px 8px; border-radius:10px; background:var(--accent); color:#fff; font-size:12px; }
  th.sortable { cursor:pointer; user-select:none; white-space:nowrap; }
  th.sortable:hover { color:var(--text); }
  th.sorted::after { content:" ▾"; }
  th.sorted.asc::after { content:" ▴"; }
  .tag-cache { color:var(--accent); font-weight:600; }
  .panel-head { display:flex; flex-wrap:wrap; gap:8px 16px; align-items:baseline; justify-content:space-between; margin-bottom:10px; }
  .panel-head h2 { margin:0; }
  td.mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size:12px; word-break:break-all; }
</style>
</head>
<body>
<header>
  <h1>Dashboard MCP Proactivanet</h1>
  <span class="muted" id="status">Cargando...</span>
</header>
<main>
  <div class="banner" id="banner" role="alert"></div>

  <div class="toolbar" role="group" aria-label="Filtro de tiempo">
    <strong>Desde:</strong>
    <input type="datetime-local" id="since-input" step="1" aria-label="Mostrar solo desde esta fecha y hora">
    <button type="button" data-since="all">Todo</button>
    <button type="button" data-since="60">Última hora</button>
    <button type="button" data-since="15">Últimos 15 min</button>
    <button type="button" data-since="now" title="Oculta todo lo anterior: útil para comprobar si un error vuelve a aparecer después de un cambio">Desde ahora</button>
    <span class="muted" id="since-label"></span>
  </div>

  <section class="cards">
    <div class="card"><div class="label">Llamadas a tools</div><div class="value" id="c-calls">—</div><div class="sub" id="c-calls-sub"></div></div>
    <div class="card"><div class="label">Tasa de error</div><div class="value" id="c-err">—</div><div class="sub" id="c-err-sub"></div></div>
    <div class="card"><div class="label">Latencia p95</div><div class="value" id="c-p95">—</div><div class="sub" id="c-p95-sub"></div></div>
    <div class="card"><div class="label">IPs únicas</div><div class="value" id="c-ips">—</div><div class="sub">solo modo HTTP</div></div>
    <div class="card"><div class="label">Consultas evitadas</div><div class="value" id="c-avoided">—</div><div class="sub" id="c-avoided-sub"></div><div class="sub" id="c-avoided-saved"></div></div>
  </section>

  <section class="panel">
    <h2>Llamadas por minuto (última hora)</h2>
    <div class="legend muted"><span><i class="dot dot-calls"></i>llamadas</span><span><i class="dot dot-err"></i>errores</span></div>
    <svg id="chart" viewBox="0 0 900 220" role="img" aria-label="Llamadas y errores por minuto"></svg>
  </section>

  <div class="grid-2">
    <section class="panel">
      <h2>Tools más usadas (top 10)</h2>
      <table><thead><tr><th>Tool</th><th class="num">Llamadas</th></tr></thead><tbody id="tools"></tbody></table>
    </section>
    <section class="panel">
      <h2>Top IPs</h2>
      <table id="t-ips"></table>
    </section>
  </div>
  <br>

  <section class="panel" id="instances-panel" style="display:none">
    <h2>Llamadas por instancia</h2>
    <table><thead><tr><th>Instancia</th><th class="num">Llamadas</th></tr></thead><tbody id="instances"></tbody></table>
  </section>

  <section class="panel">
    <div class="panel-head">
      <h2>Registro de llamadas (últimas 100, cronológico)</h2>
      <label class="muted"><input type="checkbox" id="calls-errors-only"> solo errores</label>
    </div>
    <table id="t-calls"></table>
  </section>

  <section class="panel">
    <h2>Las 20 llamadas más lentas</h2>
    <table id="t-slowest"></table>
  </section>

  <section class="panel">
    <h2>Últimos 50 errores</h2>
    <table id="t-errors"></table>
  </section>

  <section class="panel">
    <div class="panel-head">
      <h2>Caché de consultas</h2>
      <span><span class="muted" id="cache-stats"></span> <button type="button" class="danger" id="cache-clear">Vaciar caché</button></span>
    </div>
    <p class="muted" id="cache-help"></p>
    <table id="t-cache"></table>
    <h2 style="margin-top:18px">Consultas evitadas por tool (top 10)</h2>
    <p class="muted">Llamadas resueltas sin consultar Proactivanet: respuestas desde caché y errores 5xx repetidos. El tiempo ahorrado es lo que tardó la consulta original. Respeta el filtro "Desde".</p>
    <table id="t-avoided"></table>
  </section>

  <p class="muted">Haga clic en una cabecera para ordenar (otro clic invierte el orden). Los resúmenes, tablas y rankings usan los últimos eventos en memoria (hasta 2000, incluido el histórico cargado del fichero de métricas al arrancar), filtrados por "Desde". Sin IP = llamada por stdio.</p>
</main>
<script>
(function () {
  "use strict";
  var REFRESH_MS = 10000;
  var API = "/dashboard/api/";
  var SVG_NS = "http://www.w3.org/2000/svg";
  var inFlight = false;

  function byId(id) { return document.getElementById(id); }
  function setText(id, text) { byId(id).textContent = text; }

  function fmtTime(ts) { return new Date(ts).toLocaleTimeString(); }
  function fmtDateTime(ts) { return new Date(ts).toLocaleString(); }
  function fmtMs(ms) { return (ms === null || ms === undefined) ? "—" : Math.round(ms) + " ms"; }
  function fmtPct(fraction) { return (fraction * 100).toFixed(1) + " %"; }
  function orDash(v) { return (v === null || v === undefined || v === "") ? "—" : String(v); }

  function cell(text, cls) {
    var td = document.createElement("td");
    if (cls) td.className = cls;
    td.textContent = text;
    return td;
  }

  function fillBody(tbody, rows, colspan) {
    tbody.textContent = "";
    if (rows.length === 0) {
      var tr = document.createElement("tr");
      var td = document.createElement("td");
      td.colSpan = colspan;
      td.className = "empty";
      td.textContent = "Sin datos";
      tr.appendChild(td);
      tbody.appendChild(tr);
      return;
    }
    rows.forEach(function (cells) {
      var tr = document.createElement("tr");
      cells.forEach(function (c) { tr.appendChild(c); });
      tbody.appendChild(tr);
    });
  }

  function svgEl(name, attrs) {
    var node = document.createElementNS(SVG_NS, name);
    Object.keys(attrs).forEach(function (k) { node.setAttribute(k, String(attrs[k])); });
    return node;
  }

  function renderSummary(s) {
    setText("c-calls", String(s.totalCalls));
    setText("c-calls-sub", s.windowStartTs === null ? "sin llamadas en memoria" : "desde " + fmtDateTime(s.windowStartTs));
    setText("c-err", fmtPct(s.errorRate));
    setText("c-err-sub", s.errorCount + " errores");
    setText("c-p95", fmtMs(s.p95Ms));
    setText("c-p95-sub", "p50: " + fmtMs(s.p50Ms));
    setText("c-ips", String(s.uniqueIps));
    var av = s.avoided || { total: 0, fromCache: 0, repeatedErrors: 0, savedMs: 0, rate: 0, byTool: [] };
    setText("c-avoided", String(av.total));
    setText("c-avoided-sub", fmtPct(av.rate) + " de las llamadas · " + av.fromCache + " caché · " + av.repeatedErrors + " errores repetidos");
    setText("c-avoided-saved", "≈ " + fmtDuration(av.savedMs) + " de espera ahorrada");
    setRows("t-avoided", av.byTool);
    fillBody(byId("tools"), s.callsByTool.map(function (t) {
      return [cell(t.tool), cell(String(t.count), "num")];
    }), 2);
    var panel = byId("instances-panel");
    if (s.callsByInstance && s.callsByInstance.length > 0) {
      panel.style.display = "";
      fillBody(byId("instances"), s.callsByInstance.map(function (i) {
        return [cell(i.instance), cell(String(i.count), "num")];
      }), 2);
    } else {
      panel.style.display = "none";
    }
  }

  function renderChart(series) {
    var svg = byId("chart");
    svg.textContent = "";
    var W = 900, H = 220, TOP = 8, BOTTOM = 24;
    var plotH = H - TOP - BOTTOM;
    var buckets = series.buckets;
    var n = buckets.length;
    var max = 1;
    buckets.forEach(function (b) { if (b.calls > max) max = b.calls; });
    var slot = n > 0 ? W / n : W;
    var barW = Math.max(1, slot * 0.7);

    buckets.forEach(function (b, i) {
      var x = i * slot + (slot - barW) / 2;
      var g = svgEl("g", {});
      var title = svgEl("title", {});
      title.textContent = fmtTime(b.ts) + " · llamadas: " + b.calls + " · errores: " + b.errors;
      g.appendChild(title);
      var h = (b.calls / max) * plotH;
      g.appendChild(svgEl("rect", { "class": "bar-calls", x: x, y: TOP + plotH - h, width: barW, height: (b.calls > 0 ? Math.max(h, 1) : 0) }));
      if (b.errors > 0) {
        var eh = Math.max((b.errors / max) * plotH, 1);
        g.appendChild(svgEl("rect", { "class": "bar-err", x: x, y: TOP + plotH - eh, width: barW, height: eh }));
      }
      svg.appendChild(g);
    });

    svg.appendChild(svgEl("line", { "class": "axis", x1: 0, x2: W, y1: TOP + plotH, y2: TOP + plotH }));

    if (n > 0) {
      var marks = [0, Math.floor((n - 1) / 2), n - 1];
      var seen = {};
      marks.forEach(function (i) {
        if (seen[i]) return;
        seen[i] = true;
        var b = buckets[i];
        if (!b) return;
        var label = svgEl("text", {
          "class": "axis-label",
          x: i * slot + slot / 2,
          y: H - 6,
          "text-anchor": i === 0 ? "start" : (i === n - 1 ? "end" : "middle")
        });
        label.textContent = fmtTime(b.ts);
        svg.appendChild(label);
      });
    }
    var maxLabel = svgEl("text", { "class": "axis-label", x: 4, y: TOP + 10 });
    maxLabel.textContent = "máx: " + max;
    svg.appendChild(maxLabel);
  }

  // ---------------------------------------------------------------------------------------
  // Tablas ordenables: cada tabla guarda sus filas y su orden; un clic en la cabecera reordena.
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
      var th = document.createElement("th");
      th.textContent = col.label;
      th.className = "sortable" + (col.num ? " num" : "");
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

  function setRows(id, rows) {
    tables[id].rows = rows;
    drawTable(id);
  }

  function drawTable(id) {
    var t = tables[id];
    var col = t.columns.filter(function (c) { return c.key === t.key; })[0];
    var rows = t.rows.slice();
    if (col) {
      rows.sort(function (a, b) {
        var r = cmp(col.value(a), col.value(b));
        return t.dir === "asc" ? r : -r;
      });
    }
    var ths = byId(id).querySelectorAll("th");
    Array.prototype.forEach.call(ths, function (th) {
      var active = th.getAttribute("data-key") === t.key;
      th.classList.toggle("sorted", active);
      th.classList.toggle("asc", active && t.dir === "asc");
    });
    fillBody(byId(id).querySelector("tbody"), rows.map(function (row) {
      return t.columns.map(function (c) { return cell(c.text(row), c.cls ? c.cls(row) : (c.num ? "num" : "")); });
    }), t.columns.length);
  }

  function resultText(e) { return e.outcome === "error" ? (e.cached ? "error (repetido)" : "error") : (e.cached ? "ok (caché)" : "ok"); }
  function resultCls(e) { return e.outcome === "error" ? "tag-err" : (e.cached ? "tag-cache" : "tag-ok"); }

  var COL = {
    time: { key: "ts", label: "Hora", value: function (e) { return e.ts; }, text: function (e) { return fmtDateTime(e.ts); } },
    tool: { key: "tool", label: "Tool", firstDir: "asc", value: function (e) { return e.tool; }, text: function (e) { return e.tool; } },
    dur: { key: "durationMs", label: "Duración", num: true, value: function (e) { return e.durationMs; }, text: function (e) { return fmtMs(e.durationMs); } },
    result: { key: "outcome", label: "Resultado", firstDir: "asc", value: resultText, text: resultText, cls: resultCls },
    http: { key: "httpStatus", label: "HTTP", num: true, value: function (e) { return e.httpStatus; }, text: function (e) { return orDash(e.httpStatus); } },
    msg: { key: "errorMessage", label: "Mensaje", firstDir: "asc", value: function (e) { return e.errorMessage; }, text: function (e) { return orDash(e.errorMessage); }, cls: function () { return "msg"; } },
    ip: { key: "clientIp", label: "IP", firstDir: "asc", value: function (e) { return e.clientIp; }, text: function (e) { return orDash(e.clientIp); } },
    target: { key: "target", label: "Ruta (con id)", firstDir: "asc", value: function (e) { return e.target; }, text: function (e) { return orDash(e.target); }, cls: function () { return "mono"; } },
    inst: { key: "instance", label: "Instancia", firstDir: "asc", value: function (e) { return e.instance; }, text: function (e) { return orDash(e.instance); } }
  };

  defineTable("t-calls", [COL.time, COL.tool, COL.target, COL.dur, COL.result, COL.http, COL.msg, COL.ip, COL.inst], "ts", "desc");
  defineTable("t-slowest", [COL.time, COL.tool, COL.dur, COL.result, COL.http, COL.ip, COL.inst], "durationMs", "desc");
  defineTable("t-errors", [COL.time, COL.tool, COL.target, COL.http, COL.msg, COL.ip, COL.inst], "ts", "desc");
  defineTable("t-ips", [
    { key: "ip", label: "IP", firstDir: "asc", value: function (r) { return r.ip; }, text: function (r) { return r.ip; } },
    { key: "calls", label: "Llamadas", num: true, value: function (r) { return r.calls; }, text: function (r) { return String(r.calls); } },
    { key: "errors", label: "Errores", num: true, value: function (r) { return r.errors; }, text: function (r) { return String(r.errors); } },
    { key: "lastTs", label: "Última actividad", value: function (r) { return r.lastTs; }, text: function (r) { return fmtDateTime(r.lastTs); } }
  ], "calls", "desc");
  defineTable("t-cache", [
    { key: "endpoint", label: "Endpoint (con parámetros)", firstDir: "asc", value: function (c) { return c.endpoint; }, text: function (c) { return c.endpoint; }, cls: function () { return "mono"; } },
    { key: "tool", label: "Tool", firstDir: "asc", value: function (c) { return c.tool; }, text: function (c) { return c.tool; } },
    { key: "instance", label: "Instancia", firstDir: "asc", value: function (c) { return c.instance; }, text: function (c) { return orDash(c.instance); } },
    { key: "cacheClass", label: "Tipo (TTL)", firstDir: "asc", value: function (c) { return c.cacheClass; }, text: function (c) { return orDash(c.cacheClass) + " (" + c.ttlSeconds + " s)"; } },
    { key: "storedAt", label: "Guardada", value: function (c) { return c.storedAt; }, text: function (c) { return fmtTime(c.storedAt); } },
    { key: "expiresAt", label: "Caduca en", num: true, firstDir: "asc", value: function (c) { return c.expiresAt; }, text: function (c) { return Math.max(0, Math.round((c.expiresAt - Date.now()) / 1000)) + " s"; } },
    { key: "hits", label: "Aciertos", num: true, value: function (c) { return c.hits; }, text: function (c) { return String(c.hits); } },
    { key: "bytes", label: "Tamaño", num: true, value: function (c) { return c.bytes; }, text: function (c) { return fmtBytes(c.bytes); } }
  ], "storedAt", "desc");
  defineTable("t-avoided", [
    { key: "tool", label: "Tool", firstDir: "asc", value: function (r) { return r.tool; }, text: function (r) { return r.tool; } },
    { key: "avoided", label: "Consultas evitadas", num: true, value: function (r) { return r.avoided; }, text: function (r) { return String(r.avoided); } },
    { key: "savedMs", label: "Tiempo ahorrado", num: true, value: function (r) { return r.savedMs; }, text: function (r) { return fmtDuration(r.savedMs); } }
  ], "avoided", "desc");

  function fmtDuration(ms) {
    if (!ms) return "0 s";
    if (ms < 1000) return Math.round(ms) + " ms";
    if (ms < 60000) return (ms / 1000).toFixed(1) + " s";
    return Math.floor(ms / 60000) + " min " + Math.round((ms % 60000) / 1000) + " s";
  }

  function fmtBytes(n) { return n < 1024 ? n + " B" : (n < 1048576 ? (n / 1024).toFixed(1) + " KB" : (n / 1048576).toFixed(1) + " MB"); }

  function renderCache(c) {
    var s = c.stats;
    var help = byId("cache-help");
    var btn = byId("cache-clear");
    if (!s || !s.enabled) {
      setText("cache-stats", "desactivada");
      help.textContent = "La caché está desactivada: cada consulta va a Proactivanet. Para activarla, defina CACHE_TTL_SECONDS (p. ej. 60) en la configuración del servidor y reinícielo.";
      btn.style.display = "none";
      setRows("t-cache", []);
      return;
    }
    btn.style.display = "";
    var total = s.hits + s.misses;
    setText("cache-stats", s.entries + " entradas · " + fmtBytes(s.bytes) + " · aciertos " + s.hits + "/" + total +
      (total > 0 ? " (" + fmtPct(s.hits / total) + ")" : "") + " · TTL " + describeTtl(s));
    var reasons = s.missReasons ? Object.keys(s.missReasons).filter(function (k) { return s.missReasons[k] > 0; })
      .map(function (k) { return k + " " + s.missReasons[k]; }) : [];
    help.textContent = (reasons.length > 0 ? "Consultas que fueron a la API: " + reasons.join(" · ") + ". " : "") +
      "Solo consultas GET correctas. Una escritura desde el MCP borra la caché de su recurso, de los recursos relacionados y lo que contenga el id modificado; los catálogos se conservan" +
      (s.invalidations > 0 ? " (" + s.invalidations + " entradas invalidadas así)" : "") +
      ". Los cambios hechos fuera del MCP pueden tardar en verse hasta el TTL de su tipo: operativo (tickets), inventario (PCs, CIs, usuarios...) o catálogo (tipos, estados, categorías...).";
    setRows("t-cache", c.entries);
  }

  function describeTtl(s) {
    var t = s.ttlByClass;
    if (!t) return s.ttlSeconds + " s";
    var text = "operativo " + t.operativo + " s, inventario " + t.inventario + " s, catálogo " + t.catalogo + " s" + (t.historico !== undefined ? ", histórico " + t.historico + " s" : "");
    var extra = Object.keys(t.overrides || {}).map(function (k) { return k + "=" + t.overrides[k]; });
    return extra.length > 0 ? text + " (ajustes: " + extra.join(", ") + ")" : text;
  }

  function setBanner(message) {
    var banner = byId("banner");
    banner.textContent = message;
    banner.className = message ? "banner show" : "banner";
  }

  // ---------------------------------------------------------------------------------------
  // Filtro "Desde": se guarda en localStorage para que sobreviva a recargas.
  var sinceTs = null;
  try { var saved = localStorage.getItem("dashboardSince"); if (saved && /^[0-9]+$/.test(saved)) sinceTs = Number(saved); } catch (e) { /* sin storage */ }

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
  Array.prototype.forEach.call(document.querySelectorAll("[data-since]"), function (b) {
    b.addEventListener("click", function () {
      var v = b.getAttribute("data-since");
      if (v === "all") setSince(null);
      else if (v === "now") setSince(Date.now());
      else setSince(Date.now() - Number(v) * 60000);
    });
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

  function withSince(name) {
    if (sinceTs === null) return name;
    return name + (name.indexOf("?") >= 0 ? "&" : "?") + "since=" + sinceTs;
  }

  function getJson(name) {
    return fetch(API + name, { cache: "no-store", credentials: "same-origin" }).then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status + " en " + name);
      return res.json();
    });
  }

  function refresh() {
    if (inFlight) return;
    inFlight = true;
    Promise.all([
      getJson(withSince("summary")),
      getJson("timeseries"),
      getJson(withSince("slowest")),
      getJson(withSince("errors")),
      getJson(withSince("ips")),
      getJson(withSince("calls?limit=100" + (byId("calls-errors-only").checked ? "&errors=1" : ""))),
      getJson("cache")
    ]).then(function (r) {
      renderSummary(r[0]);
      renderChart(r[1]);
      setRows("t-slowest", r[2]);
      setRows("t-errors", r[3]);
      setRows("t-ips", r[4]);
      setRows("t-calls", r[5]);
      renderCache(r[6]);
      setBanner("");
      setText("status", "Actualizado " + new Date().toLocaleTimeString() + " · se refresca cada " + (REFRESH_MS / 1000) + " s");
    }).catch(function (err) {
      setBanner("No se pudieron cargar los datos: " + err.message);
      setText("status", "Error de carga");
    }).then(function () {
      inFlight = false;
    });
  }

  setSince(sinceTs);
  setInterval(refresh, REFRESH_MS);
})();
</script>
</body>
</html>
`;
