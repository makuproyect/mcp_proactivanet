/**
 * Página HTML del panel de administración de instancias. Mismas convenciones de seguridad que
 * src/metrics/dashboard-page.ts: todo inline (sin CDN), el contenido dinámico se inserta siempre
 * con textContent (nunca innerHTML), sin frameworks.
 * Nota: esta cadena es un template literal de TypeScript; no usar backticks ni "${" dentro del HTML/JS.
 */
export const ADMIN_HTML = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Administración MCP Proactivanet</title>
<style>
  /* Identidad visual de proactivanet.com: azul #00A0DF, azul claro #95D5EB/#C7E7F2, botones en
     píldora, tarjetas con radio 12px. Plus Jakarta Sans si está instalada (la CSP no permite
     cargar fuentes externas). */
  :root { --bg:#f4f9fc; --card:#ffffff; --text:#222222; --muted:#5f6670; --line:#e3e9ee; --accent:#00a0df; --accent-hover:#0089c0; --accent-light:#95d5eb; --accent-lighter:#c7e7f2; --net:#82c5ec; --err:#d64545; --ok:#2e9d5b; --banner-bg:#fde8e8; --banner-fg:#8a1f1f; --ok-bg:#e7f6ec; --ok-fg:#1f6b3d; --shadow:0 2px 10px 1px rgba(0,0,0,.08); --head-bg:#f2f8fb; }
  @media (prefers-color-scheme: dark) {
    :root { --bg:#101a20; --card:#18242c; --text:#e8eef2; --muted:#9aa8b2; --line:#2a3a44; --accent:#00a0df; --accent-hover:#33b6e8; --accent-light:#2b5a6e; --accent-lighter:#173847; --net:#82c5ec; --err:#ff7a7a; --ok:#58c98a; --banner-bg:#3d1d1d; --banner-fg:#ffb3b3; --ok-bg:#163522; --ok-fg:#8fe3ae; --shadow:0 2px 10px 1px rgba(0,0,0,.35); --head-bg:#1d2c35; }
  }
  * { box-sizing: border-box; }
  body { margin:0; font: 14px/1.45 "Plus Jakarta Sans", PlusJakartaSans, Helvetica, Arial, sans-serif; background:var(--bg); color:var(--text); }
  .topbar { background:var(--card); box-shadow:0 2px 10px 1px rgba(0,0,0,.05); height:64px; display:flex; align-items:center; padding:0 24px; }
  .topbar .in { max-width:900px; width:100%; margin:0 auto; display:flex; align-items:center; justify-content:space-between; gap:12px; }
  .wordmark { font-size:22px; font-weight:700; letter-spacing:-.02em; color:var(--accent); text-transform:lowercase; }
  .wordmark span { color:var(--net); }
  header { background:var(--accent); color:#fff; padding:22px 24px 26px; }
  header .in { max-width:900px; margin:0 auto; display:flex; flex-wrap:wrap; gap:6px 16px; align-items:baseline; justify-content:space-between; }
  header .muted { color:#fff; opacity:.9; }
  h1 { font-size:22px; margin:0; font-weight:700; }
  h2 { font-size:15px; margin:0 0 10px; font-weight:700; }
  main { padding:20px 24px 40px; max-width:900px; margin:0 auto; }
  .muted { color:var(--muted); }
  .banner { display:none; margin:0 0 16px; padding:10px 14px; border-radius:12px; }
  .banner.show-err { display:block; background:var(--banner-bg); color:var(--banner-fg); }
  .banner.show-ok { display:block; background:var(--ok-bg); color:var(--ok-fg); }
  .panel { background:var(--card); border-radius:12px; box-shadow:var(--shadow); padding:18px; margin-bottom:16px; overflow-x:auto; }
  table { width:100%; border-collapse:collapse; }
  th, td { text-align:left; padding:7px 8px; border-bottom:1px solid var(--line); vertical-align:top; }
  th { color:var(--muted); font-weight:600; font-size:12px; background:var(--head-bg); }
  tbody tr:hover td { background:var(--head-bg); }
  .empty { color:var(--muted); font-style:italic; }
  .pill { display:inline-block; padding:2px 10px; border-radius:999px; font-size:11px; font-weight:600; }
  .pill-env { background:var(--accent-lighter); color:var(--text); }
  .pill-panel { background:var(--accent); color:#fff; }
  .pill-token-ok { color:var(--ok); font-weight:600; }
  .pill-token-missing { color:var(--err); font-weight:600; }
  form.edit-form { display:grid; grid-template-columns: 1fr 1fr; gap:10px 14px; margin-top:8px; }
  @media (max-width: 600px) { form.edit-form { grid-template-columns: 1fr; } }
  form.edit-form label { display:flex; flex-direction:column; gap:4px; font-size:12px; font-weight:500; color:var(--muted); }
  form.edit-form input { font: inherit; padding:8px 10px; border:1px solid var(--accent-light); border-radius:0; background:transparent; color:var(--text); }
  form.edit-form input:focus { outline:none; border-color:var(--accent); }
  form.edit-form .full { grid-column: 1 / -1; }
  .actions { display:flex; gap:8px; margin-top:6px; grid-column: 1 / -1; }
  button { font: inherit; font-weight:500; padding:8px 24px; border-radius:999px; border:1px solid var(--accent-light); background:var(--card); color:var(--accent); cursor:pointer; transition:box-shadow .2s, background .2s; }
  button:hover { border-color:var(--accent); box-shadow:0 0 5px rgba(0,0,0,.3); }
  button.primary { background:var(--accent); color:#fff; border-color:var(--accent); }
  button.primary:hover { background:var(--accent-hover); border-color:var(--accent-hover); }
  button.danger { background:transparent; color:var(--err); border-color:var(--err); }
  button:disabled { opacity:.6; cursor:not-allowed; box-shadow:none; }
  .row-actions { white-space:nowrap; }
  .row-actions button { padding:4px 14px; margin-right:6px; font-size:13px; }
</style>
</head>
<body>
<div class="topbar"><div class="in"><span class="wordmark">proactiva<span>net</span></span><span class="muted">Servidor MCP</span></div></div>
<header>
  <div class="in">
    <h1>Administración de instancias</h1>
    <span class="muted">Solo red local</span>
  </div>
</header>
<main>
  <div class="banner" id="banner" role="alert"></div>

  <section class="panel">
    <h2>Instancias configuradas</h2>
    <table>
      <thead><tr><th>Id</th><th>Origen</th><th>Host</th><th>Base path</th><th>Token</th><th></th></tr></thead>
      <tbody id="rows"></tbody>
    </table>
    <p class="muted" style="margin-top:10px">
      Las instancias "entorno" vienen de PROACTIVANET_INSTANCES y solo se editan en el .env del
      servidor. Las instancias "panel" se gestionan aquí y se guardan en disco; los cambios se
      aplican de inmediato, sin reiniciar el proceso.
    </p>
  </section>

  <section class="panel">
    <h2 id="form-title">Añadir instancia</h2>
    <form class="edit-form" id="form">
      <label>Id (url: /mcp/&lt;id&gt;)<input name="id" id="f-id" required pattern="[a-z0-9][a-z0-9-]{0,31}" placeholder="demo"></label>
      <label>Token<input name="token" id="f-token" type="password" placeholder="(dejar vacío para no cambiarlo al editar)"></label>
      <label>Host (vacío = usar el genérico)<input name="host" id="f-host" placeholder="celsoalexdiaz.proactivanet.com"></label>
      <label>Base path (vacío = usar el genérico)<input name="basePath" id="f-basePath" placeholder="/panet"></label>
      <label>Esquema (vacío = usar el genérico)<input name="scheme" id="f-scheme" placeholder="https"></label>
      <label>Accept-Language (vacío = usar el genérico)<input name="acceptLanguage" id="f-acceptLanguage" placeholder="es"></label>
      <label class="full">Prefijo de Authorization (vacío = usar el genérico)<input name="tokenPrefix" id="f-tokenPrefix" placeholder=""></label>
      <div class="actions">
        <button type="submit" class="primary" id="f-submit">Guardar</button>
        <button type="button" id="f-cancel" style="display:none">Cancelar edición</button>
      </div>
    </form>
  </section>
</main>
<script>
(function () {
  "use strict";
  var API = "/admin/api/instances";

  function byId(id) { return document.getElementById(id); }
  function cell(text) { var td = document.createElement("td"); td.textContent = text; return td; }

  function setBanner(message, ok) {
    var banner = byId("banner");
    banner.textContent = message || "";
    banner.className = message ? ("banner " + (ok ? "show-ok" : "show-err")) : "banner";
  }

  function resetForm() {
    byId("form").reset();
    byId("f-id").disabled = false;
    byId("form-title").textContent = "Añadir instancia";
    byId("f-submit").textContent = "Guardar";
    byId("f-cancel").style.display = "none";
    byId("f-token").placeholder = "(obligatorio para una instancia nueva)";
  }

  function fillFormForEdit(inst) {
    byId("f-id").value = inst.id;
    byId("f-id").disabled = true;
    byId("f-host").value = inst.host || "";
    byId("f-basePath").value = inst.basePath || "";
    byId("f-scheme").value = inst.scheme || "";
    byId("f-acceptLanguage").value = inst.acceptLanguage || "";
    byId("f-tokenPrefix").value = inst.tokenPrefix || "";
    byId("f-token").value = "";
    byId("f-token").placeholder = "(dejar vacío para no cambiar el token actual)";
    byId("form-title").textContent = "Editar instancia \\"" + inst.id + "\\"";
    byId("f-submit").textContent = "Guardar cambios";
    byId("f-cancel").style.display = "";
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  }

  function renderRow(inst) {
    var tr = document.createElement("tr");
    tr.appendChild(cell(inst.id));

    var originTd = document.createElement("td");
    var pill = document.createElement("span");
    pill.className = "pill " + (inst.source === "env" ? "pill-env" : "pill-panel");
    pill.textContent = inst.source === "env" ? "entorno" : "panel";
    originTd.appendChild(pill);
    tr.appendChild(originTd);

    tr.appendChild(cell(inst.host || "(genérico)"));
    tr.appendChild(cell(inst.basePath || "(genérico)"));

    var tokenTd = document.createElement("td");
    tokenTd.className = inst.hasToken ? "pill-token-ok" : "pill-token-missing";
    tokenTd.textContent = inst.hasToken ? "configurado" : "falta";
    tr.appendChild(tokenTd);

    var actionsTd = document.createElement("td");
    actionsTd.className = "row-actions";
    if (inst.editable) {
      var editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.textContent = "Editar";
      editBtn.addEventListener("click", function () { fillFormForEdit(inst); });
      actionsTd.appendChild(editBtn);

      var delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "danger";
      delBtn.textContent = "Borrar";
      delBtn.addEventListener("click", function () { deleteInstance(inst.id); });
      actionsTd.appendChild(delBtn);
    } else {
      var note = document.createElement("span");
      note.className = "muted";
      note.textContent = "solo lectura";
      actionsTd.appendChild(note);
    }
    tr.appendChild(actionsTd);
    return tr;
  }

  function renderRows(list) {
    var tbody = byId("rows");
    tbody.textContent = "";
    if (list.length === 0) {
      var tr = document.createElement("tr");
      var td = document.createElement("td");
      td.colSpan = 6;
      td.className = "empty";
      td.textContent = "Sin instancias configuradas todavía.";
      tr.appendChild(td);
      tbody.appendChild(tr);
      return;
    }
    list.forEach(function (inst) { tbody.appendChild(renderRow(inst)); });
  }

  function refresh() {
    return fetch(API, { cache: "no-store", credentials: "same-origin" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) { renderRows(data.instances || []); })
      .catch(function (err) { setBanner("No se pudo cargar la lista: " + err.message, false); });
  }

  function deleteInstance(id) {
    if (!window.confirm("¿Borrar la instancia \\"" + id + "\\"? Dejará de responder en /mcp/" + id + ".")) return;
    fetch(API + "/" + encodeURIComponent(id), {
      method: "DELETE",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" }
    }).then(function (res) {
      if (!res.ok) return res.json().then(function (body) { throw new Error(body.error || ("HTTP " + res.status)); });
      setBanner("Instancia \\"" + id + "\\" borrada.", true);
      return refresh();
    }).catch(function (err) { setBanner("No se pudo borrar: " + err.message, false); });
  }

  byId("f-cancel").addEventListener("click", resetForm);

  byId("form").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var payload = {
      id: byId("f-id").value.trim().toLowerCase(),
      token: byId("f-token").value,
      host: byId("f-host").value.trim(),
      basePath: byId("f-basePath").value.trim(),
      scheme: byId("f-scheme").value.trim(),
      acceptLanguage: byId("f-acceptLanguage").value.trim(),
      tokenPrefix: byId("f-tokenPrefix").value
    };
    fetch(API, {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    }).then(function (res) {
      return res.json().then(function (body) {
        if (!res.ok) throw new Error(body.error || ("HTTP " + res.status));
        return body;
      });
    }).then(function () {
      setBanner("Instancia \\"" + payload.id + "\\" guardada.", true);
      resetForm();
      return refresh();
    }).catch(function (err) { setBanner("No se pudo guardar: " + err.message, false); });
  });

  refresh();
})();
</script>
</body>
</html>
`;
