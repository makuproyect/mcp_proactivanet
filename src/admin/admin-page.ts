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
  :root { --bg:#f5f7fa; --card:#ffffff; --text:#1d2433; --muted:#6b7487; --line:#e3e7ee; --accent:#2f6fdb; --err:#d64545; --ok:#2e9d5b; --banner-bg:#fde8e8; --banner-fg:#8a1f1f; --ok-bg:#e7f6ec; --ok-fg:#1f6b3d; }
  @media (prefers-color-scheme: dark) {
    :root { --bg:#12151c; --card:#1b202b; --text:#e6e9ef; --muted:#97a0b3; --line:#2b3242; --accent:#6ea8ff; --err:#ff7a7a; --ok:#58c98a; --banner-bg:#3d1d1d; --banner-fg:#ffb3b3; --ok-bg:#163522; --ok-fg:#8fe3ae; }
  }
  * { box-sizing: border-box; }
  body { margin:0; font: 14px/1.45 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; background:var(--bg); color:var(--text); }
  header { padding:16px 24px; border-bottom:1px solid var(--line); background:var(--card); display:flex; flex-wrap:wrap; gap:6px 16px; align-items:baseline; justify-content:space-between; }
  h1 { font-size:18px; margin:0; }
  h2 { font-size:15px; margin:0 0 10px; }
  main { padding:20px 24px 40px; max-width:900px; margin:0 auto; }
  .muted { color:var(--muted); }
  .banner { display:none; margin:0 0 16px; padding:10px 12px; border-radius:6px; }
  .banner.show-err { display:block; background:var(--banner-bg); color:var(--banner-fg); }
  .banner.show-ok { display:block; background:var(--ok-bg); color:var(--ok-fg); }
  .panel { background:var(--card); border:1px solid var(--line); border-radius:8px; padding:16px; margin-bottom:16px; }
  table { width:100%; border-collapse:collapse; }
  th, td { text-align:left; padding:6px 8px; border-bottom:1px solid var(--line); vertical-align:top; }
  th { color:var(--muted); font-weight:500; font-size:12px; }
  .empty { color:var(--muted); font-style:italic; }
  .pill { display:inline-block; padding:1px 8px; border-radius:10px; font-size:11px; font-weight:600; }
  .pill-env { background:var(--line); color:var(--muted); }
  .pill-panel { background:var(--accent); color:#fff; }
  .pill-token-ok { color:var(--ok); }
  .pill-token-missing { color:var(--err); }
  form.edit-form { display:grid; grid-template-columns: 1fr 1fr; gap:10px 14px; margin-top:8px; }
  form.edit-form label { display:flex; flex-direction:column; gap:4px; font-size:12px; color:var(--muted); }
  form.edit-form input { font: inherit; padding:7px 8px; border:1px solid var(--line); border-radius:6px; background:transparent; color:var(--text); }
  form.edit-form .full { grid-column: 1 / -1; }
  .actions { display:flex; gap:8px; margin-top:4px; grid-column: 1 / -1; }
  button { font: inherit; padding:7px 14px; border-radius:6px; border:1px solid var(--line); background:var(--card); color:var(--text); cursor:pointer; }
  button.primary { background:var(--accent); color:#fff; border-color:var(--accent); }
  button.danger { background:transparent; color:var(--err); border-color:var(--err); }
  button:disabled { opacity:.6; cursor:not-allowed; }
  .row-actions { white-space:nowrap; }
  .row-actions button { padding:4px 10px; margin-right:6px; }
</style>
</head>
<body>
<header>
  <h1>Administración MCP Proactivanet</h1>
  <span class="muted">Panel de instancias — solo red local</span>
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
