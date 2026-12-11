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
</style>
</head>
<body>
<header>
  <h1>Dashboard MCP Proactivanet</h1>
  <span class="muted" id="status">Cargando...</span>
</header>
<main>
  <div class="banner" id="banner" role="alert"></div>

  <section class="cards">
    <div class="card"><div class="label">Llamadas a tools</div><div class="value" id="c-calls">—</div><div class="sub" id="c-calls-sub"></div></div>
    <div class="card"><div class="label">Tasa de error</div><div class="value" id="c-err">—</div><div class="sub" id="c-err-sub"></div></div>
    <div class="card"><div class="label">Latencia p95</div><div class="value" id="c-p95">—</div><div class="sub" id="c-p95-sub"></div></div>
    <div class="card"><div class="label">IPs únicas</div><div class="value" id="c-ips">—</div><div class="sub">solo modo HTTP</div></div>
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
      <table><thead><tr><th>IP</th><th class="num">Llamadas</th><th class="num">Errores</th><th>Última actividad</th></tr></thead><tbody id="ips"></tbody></table>
    </section>
  </div>
  <br>

  <section class="panel" id="instances-panel" style="display:none">
    <h2>Llamadas por instancia</h2>
    <table><thead><tr><th>Instancia</th><th class="num">Llamadas</th></tr></thead><tbody id="instances"></tbody></table>
  </section>

  <section class="panel">
    <h2>Las 20 llamadas más lentas</h2>
    <table><thead><tr><th>Hora</th><th>Tool</th><th class="num">Duración</th><th>Resultado</th><th class="num">HTTP</th><th>IP</th><th>Instancia</th></tr></thead><tbody id="slowest"></tbody></table>
  </section>

  <section class="panel">
    <h2>Últimos 50 errores</h2>
    <table><thead><tr><th>Hora</th><th>Tool</th><th class="num">HTTP</th><th>Mensaje</th><th>IP</th><th>Instancia</th></tr></thead><tbody id="errors"></tbody></table>
  </section>

  <p class="muted">Los resúmenes, tablas y rankings usan los últimos eventos en memoria (hasta 2000, incluido el histórico cargado del fichero de métricas al arrancar). Sin IP = llamada por stdio.</p>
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

  function renderSlowest(list) {
    fillBody(byId("slowest"), list.map(function (e) {
      return [
        cell(fmtDateTime(e.ts)),
        cell(e.tool),
        cell(fmtMs(e.durationMs), "num"),
        cell(e.outcome === "error" ? "error" : "ok", e.outcome === "error" ? "tag-err" : "tag-ok"),
        cell(orDash(e.httpStatus), "num"),
        cell(orDash(e.clientIp)),
        cell(orDash(e.instance))
      ];
    }), 7);
  }

  function renderErrors(list) {
    fillBody(byId("errors"), list.map(function (e) {
      return [
        cell(fmtDateTime(e.ts)),
        cell(e.tool),
        cell(orDash(e.httpStatus), "num"),
        cell(orDash(e.errorMessage), "msg"),
        cell(orDash(e.clientIp)),
        cell(orDash(e.instance))
      ];
    }), 6);
  }

  function renderIps(list) {
    fillBody(byId("ips"), list.map(function (r) {
      return [
        cell(r.ip),
        cell(String(r.calls), "num"),
        cell(String(r.errors), "num"),
        cell(fmtDateTime(r.lastTs))
      ];
    }), 4);
  }

  function setBanner(message) {
    var banner = byId("banner");
    banner.textContent = message;
    banner.className = message ? "banner show" : "banner";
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
      getJson("summary"),
      getJson("timeseries"),
      getJson("slowest"),
      getJson("errors"),
      getJson("ips")
    ]).then(function (r) {
      renderSummary(r[0]);
      renderChart(r[1]);
      renderSlowest(r[2]);
      renderErrors(r[3]);
      renderIps(r[4]);
      setBanner("");
      setText("status", "Actualizado " + new Date().toLocaleTimeString() + " · se refresca cada " + (REFRESH_MS / 1000) + " s");
    }).catch(function (err) {
      setBanner("No se pudieron cargar los datos: " + err.message);
      setText("status", "Error de carga");
    }).then(function () {
      inFlight = false;
    });
  }

  refresh();
  setInterval(refresh, REFRESH_MS);
})();
</script>
</body>
</html>
`;
