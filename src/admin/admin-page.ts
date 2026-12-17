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
  :root { color-scheme: light; --bg:#f5f8fb; --card:#ffffff; --text:#0b2540; --muted:#5b6b7a; --line:#e1e8ef; --accent:#0b2540; --brand:#00a0dd; --brand-accent:#8fd0ea; --brand-ink:#0077a8; --err:#c62828; --ok:#1f8a4c; --banner-bg:#fde8e8; --banner-fg:#8a1f1f; --ok-bg:#e7f6ec; --ok-fg:#1f6b3d;
    --font:"Plus Jakarta Sans", PlusJakartaSans, "Segoe UI", system-ui, -apple-system, Roboto, Helvetica, Arial, sans-serif; }
  * { box-sizing: border-box; }
  body { margin:0; font: 14px/1.45 var(--font); background:var(--bg); color:var(--text); }
  header { padding:16px 24px; border-bottom:4px solid var(--brand); background:var(--accent); color:#fff; display:flex; flex-wrap:wrap; gap:6px 16px; align-items:center; justify-content:space-between; }
  header .muted { color:var(--brand-accent); }
  header .brand { display:flex; align-items:center; gap:12px; }
  .brand-logo { height:30px; width:auto; }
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
  form.edit-form label.check-row { flex-direction:row; align-items:center; gap:8px; }
  form.edit-form label.check-row input { width:auto; }
  .settings-note { margin:0 0 10px; }
  .actions { display:flex; gap:8px; margin-top:4px; grid-column: 1 / -1; }
  button { font: inherit; padding:7px 16px; border-radius:999px; border:1px solid var(--line); background:var(--card); color:var(--text); cursor:pointer; }
  button.primary { background:var(--accent); color:#fff; border-color:var(--accent); }
  button.danger { background:transparent; color:var(--err); border-color:var(--err); }
  button:disabled { opacity:.6; cursor:not-allowed; }
  .row-actions { display:flex; flex-wrap:wrap; gap:6px; }
  .row-actions button { padding:4px 10px; }
  button.mail { color:var(--brand-ink); border-color:var(--brand-accent); }
  dialog.dlg { border:none; border-radius:10px; padding:0; width:min(480px, 92vw); box-shadow:0 10px 40px rgba(11,37,64,.25); }
  dialog.dlg::backdrop { background:rgba(11,37,64,.45); }
  dialog.dlg .dlg-head { padding:16px 20px; border-bottom:1px solid var(--line); }
  dialog.dlg .dlg-head h2 { margin:0; font-size:15px; }
  dialog.dlg .dlg-head p { margin:4px 0 0; color:var(--muted); font-size:12px; }
  dialog.dlg .dlg-body { padding:16px 20px; display:flex; flex-direction:column; gap:12px; }
  dialog.dlg label.field { display:flex; flex-direction:column; gap:4px; font-size:12px; color:var(--muted); }
  dialog.dlg input[type=email] { font: inherit; padding:7px 8px; border:1px solid var(--line); border-radius:6px; }
  .method-row { display:flex; flex-direction:column; gap:8px; }
  .method-opt { display:flex; align-items:flex-start; gap:8px; font-size:13px; }
  .method-opt input { margin-top:3px; }
  .method-opt .opt-title { font-weight:600; }
  .method-opt .opt-desc { display:block; color:var(--muted); font-size:11.5px; font-weight:400; }
  .method-opt.disabled { opacity:.5; }
  .dlg-status { font-size:12.5px; min-height:1.2em; }
  .dlg-status.err { color:var(--err); }
  .dlg-status.ok { color:var(--ok); }
  .token-field { display:flex; gap:6px; }
  .token-field input { flex:1; font: 12.5px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; padding:7px 8px; border:1px solid var(--line); border-radius:6px; background:var(--bg); color:var(--text); }
  dialog.dlg .dlg-foot { padding:14px 20px; border-top:1px solid var(--line); display:flex; justify-content:flex-end; gap:8px; }
</style>
</head>
<body>
<header>
  <div class="brand"><!--BRAND_LOGO--><h1>Administración · MCP Proactivanet</h1></div>
  <span class="muted">Panel de instancias — solo red local</span>
</header>
<main>
  <div class="banner" id="banner" role="alert"></div>

  <section class="panel">
    <h2>Configuración del envío de correo (relay SMTP)</h2>
    <p class="muted settings-note" id="smtp-source-note">Cargando...</p>
    <form class="edit-form" id="smtp-form">
      <label>Host del relay<input name="host" id="smtp-host" required placeholder="smtp-relay.cadm-home.com"></label>
      <label>Puerto<input name="port" id="smtp-port" type="number" min="1" max="65535" placeholder="25"></label>
      <label class="check-row full"><input type="checkbox" id="smtp-starttls">Usar STARTTLS</label>
      <label class="check-row full"><input type="checkbox" id="smtp-insecure">El relay usa certificado autofirmado (no verificar TLS)</label>
      <label class="full">Correo remitente (De:)<input name="fromAddress" id="smtp-from" type="email" placeholder="mcp-proactivanet@cadm-home.com"></label>
      <p class="dlg-status full" id="smtp-status"></p>
      <div class="actions">
        <button type="submit" class="primary" id="smtp-submit">Guardar</button>
        <button type="button" id="smtp-clear" style="display:none">Quitar (volver a variables de entorno)</button>
      </div>
    </form>
  </section>

  <section class="panel">
    <h2>Instancias configuradas</h2>
    <table>
      <thead><tr><th>Id</th><th>Origen</th><th>Host</th><th>Base path</th><th>Token</th><th>Acceso MCP</th><th></th></tr></thead>
      <tbody id="rows"></tbody>
    </table>
    <p class="muted" style="margin-top:10px">
      Las instancias "entorno" vienen de PROACTIVANET_INSTANCES y solo se editan en el .env del
      servidor. Las instancias "panel" se gestionan aquí y se guardan en disco; los cambios se
      aplican de inmediato, sin reiniciar el proceso. El botón "Correo" solo aparece si arriba hay
      un relay SMTP configurado (desde este panel o por variables de entorno) y hay al menos un
      método de conexión disponible para esa instancia. El campo Token es el token de la API REST
      de esa instancia de Proactivanet (Administración → Gestión de accesos → API REST): pégalo
      tal cual, nunca se genera aquí. Para rotarlo, edita la instancia, pega el nuevo token y
      guarda; eso invalida el anterior en el momento de guardar. La columna "Acceso MCP" es otra
      cosa: el token Bearer que un cliente MCP (Claude Code, Claude Desktop...) necesita para
      conectarse a /mcp/&lt;id&gt;. Para las instancias del panel se genera solo, al darlas de
      alta, y se guarda junto al resto de la instancia: el botón "Token MCP" lo muestra para
      copiarlo o enviarlo por correo, y desde ahí se puede rotar (el anterior deja de valer al
      momento, sin reiniciar). En estas instancias el MCP_AUTH_TOKEN del .env ya no sirve. Ese
      mismo token es la contraseña para iniciar sesión (usuario = id de la instancia) en el
      conector de claude.ai y en el dashboard, que solo mostrará los datos de esa instancia.
    </p>
  </section>

  <dialog id="token-dialog" class="dlg">
    <div class="dlg-head">
      <h2>Token de acceso MCP</h2>
      <p>Instancia: <strong id="token-dialog-id"></strong></p>
    </div>
    <div class="dlg-body">
      <div class="token-field">
        <input id="token-value" readonly aria-label="Token de acceso MCP">
        <button type="button" class="primary" id="token-copy">Copiar</button>
      </div>
      <p class="muted" style="margin:0;font-size:12px">El cliente MCP lo envía como <code>Authorization: Bearer &lt;token&gt;</code> a /mcp/<span id="token-dialog-path"></span>. También es la contraseña del inicio de sesión (conector de claude.ai) y del dashboard, con usuario <strong id="token-dialog-user"></strong>. Puedes volver a verlo aquí cuando quieras.</p>
      <p class="dlg-status" id="token-status"></p>
    </div>
    <div class="dlg-foot">
      <button type="button" class="danger" id="token-rotate">Rotar</button>
      <button type="button" class="mail" id="token-email">Enviar por correo</button>
      <button type="button" id="token-close">Cerrar</button>
    </div>
  </dialog>

  <dialog id="email-dialog" class="dlg">
    <form id="email-form">
      <div class="dlg-head">
        <h2 id="email-dialog-title">Enviar configuración por correo</h2>
        <p>Instancia: <strong id="email-dialog-id"></strong></p>
      </div>
      <div class="dlg-body">
        <label class="field">Correo destino
          <input type="email" id="email-to" name="to" required placeholder="persona@empresa.com">
        </label>
        <div class="method-row">
          <label class="method-opt" id="email-opt-oauth">
            <input type="checkbox" id="email-method-oauth" value="oauth">
            <span><span class="opt-title">Enlace de inicio de sesión (recomendado)</span>
              <span class="opt-desc">URL + recordatorio de usuario. Igual en Windows, Mac, Linux o móvil.</span></span>
          </label>
          <label class="method-opt" id="email-opt-token">
            <input type="checkbox" id="email-method-token" value="token">
            <span><span class="opt-title">Token Bearer (JSON)</span>
              <span class="opt-desc" id="email-token-desc">Para Claude Code o Claude Desktop (incluye el token en claro).</span></span>
          </label>
        </div>
        <p class="dlg-status" id="email-status"></p>
      </div>
      <div class="dlg-foot">
        <button type="button" id="email-cancel">Cancelar</button>
        <button type="submit" class="primary" id="email-submit">Enviar</button>
      </div>
    </form>
  </dialog>

  <section class="panel">
    <h2 id="form-title">Añadir instancia</h2>
    <form class="edit-form" id="form">
      <label>Id (url: /mcp/&lt;id&gt;)<input name="id" id="f-id" required pattern="[a-z0-9][a-z0-9-]{0,31}" placeholder="demo"></label>
      <label class="full">Token
        <input name="token" id="f-token" type="password" placeholder="(dejar vacío para no cambiarlo al editar)">
      </label>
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
  var emailCaps = { smtpConfigured: false, oauthAvailable: false };
  var lastInstances = [];

  function byId(id) { return document.getElementById(id); }
  function cell(text) { var td = document.createElement("td"); td.textContent = text; return td; }

  /** Copia el contenido de un input. Llamar dentro de un clic: en http el navegador lo exige. */
  function copyFromInput(input) {
    input.focus();
    input.select();
    try {
      if (window.isSecureContext && navigator.clipboard) {
        navigator.clipboard.writeText(input.value);
        return true;
      }
      return document.execCommand("copy");
    } catch (e) { return false; }
  }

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
    byId("f-token").type = "password";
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
    byId("f-token").type = "password";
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

    var mcpAuthTd = document.createElement("td");
    if (inst.hasMcpAuthToken === null) {
      mcpAuthTd.className = "muted";
      mcpAuthTd.textContent = "(por variables de entorno)";
    } else {
      mcpAuthTd.className = inst.hasMcpAuthToken ? "pill-token-ok" : "pill-token-missing";
      mcpAuthTd.textContent = inst.hasMcpAuthToken ? "configurado" : "falta";
    }
    tr.appendChild(mcpAuthTd);

    var actionsTd = document.createElement("td");
    actionsTd.className = "row-actions";
    if (inst.editable) {
      var editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.textContent = "Editar";
      editBtn.addEventListener("click", function () { fillFormForEdit(inst); });
      actionsTd.appendChild(editBtn);

      var mcpTokenBtn = document.createElement("button");
      mcpTokenBtn.type = "button";
      if (inst.mcpAuthTokenViewable) {
        mcpTokenBtn.textContent = "Token MCP";
        mcpTokenBtn.addEventListener("click", function () { showStoredToken(inst); });
      } else {
        mcpTokenBtn.textContent = inst.hasMcpAuthToken ? "Rotar token MCP" : "Generar token MCP";
        mcpTokenBtn.addEventListener("click", function () { rotateMcpAuthToken(inst); });
      }
      actionsTd.appendChild(mcpTokenBtn);
    }
    if (emailCaps.smtpConfigured && (inst.canSendToken || emailCaps.oauthAvailable)) {
      var mailBtn = document.createElement("button");
      mailBtn.type = "button";
      mailBtn.className = "mail";
      mailBtn.textContent = "Correo";
      mailBtn.addEventListener("click", function () { openEmailDialog(inst); });
      actionsTd.appendChild(mailBtn);
    }
    if (inst.editable) {
      var delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "danger";
      delBtn.textContent = "Borrar";
      delBtn.addEventListener("click", function () { deleteInstance(inst.id); });
      actionsTd.appendChild(delBtn);
    }
    if (!inst.editable) {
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
      td.colSpan = 7;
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
      .then(function (data) {
        emailCaps = data.email || { smtpConfigured: false, oauthAvailable: false };
        lastInstances = data.instances || [];
        renderRows(lastInstances);
      })
      .catch(function (err) { setBanner("No se pudo cargar la lista: " + err.message, false); });
  }

  function openEmailDialog(inst) {
    var dialog = byId("email-dialog");
    byId("email-dialog-id").textContent = inst.id;
    byId("email-to").value = "";
    byId("email-status").textContent = "";
    byId("email-status").className = "dlg-status";
    dialog.dataset.instanceId = inst.id;

    var oauthOpt = byId("email-opt-oauth");
    var oauthBox = byId("email-method-oauth");
    oauthBox.disabled = !emailCaps.oauthAvailable;
    oauthBox.checked = emailCaps.oauthAvailable;
    oauthOpt.className = "method-opt" + (emailCaps.oauthAvailable ? "" : " disabled");

    var tokenOpt = byId("email-opt-token");
    var tokenBox = byId("email-method-token");
    tokenBox.disabled = !inst.canSendToken;
    tokenBox.checked = inst.canSendToken && !emailCaps.oauthAvailable;
    tokenOpt.className = "method-opt" + (inst.canSendToken ? "" : " disabled");
    var tokenDesc = "Para Claude Code o Claude Desktop (incluye el token en claro).";
    if (!inst.canSendToken) {
      tokenDesc = inst.hasMcpAuthToken && !inst.mcpAuthTokenViewable
        ? "No disponible: este token es del formato antiguo y no se puede enviar. Pulsa \\"Rotar token MCP\\" en la fila de la instancia."
        : "No disponible: esta instancia no tiene token MCP.";
    }
    byId("email-token-desc").textContent = tokenDesc;

    dialog.showModal();
  }

  byId("email-cancel").addEventListener("click", function () { byId("email-dialog").close(); });

  byId("email-form").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var id = byId("email-dialog").dataset.instanceId;
    var methods = [];
    if (byId("email-method-oauth").checked) methods.push("oauth");
    if (byId("email-method-token").checked) methods.push("token");
    var status = byId("email-status");
    if (methods.length === 0) {
      status.textContent = "Elige al menos un método de conexión.";
      status.className = "dlg-status err";
      return;
    }
    var submitBtn = byId("email-submit");
    submitBtn.disabled = true;
    status.textContent = "Enviando...";
    status.className = "dlg-status";
    fetch(API + "/" + encodeURIComponent(id) + "/send-email", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ to: byId("email-to").value.trim(), methods: methods })
    }).then(function (res) {
      return res.json().then(function (data) {
        if (!res.ok) throw new Error(data.error || ("HTTP " + res.status));
        return data;
      });
    }).then(function (data) {
      status.textContent = "Enviado a " + data.to + ".";
      status.className = "dlg-status ok";
      setTimeout(function () { byId("email-dialog").close(); }, 1200);
    }).catch(function (err) {
      status.textContent = err.message;
      status.className = "dlg-status err";
    }).then(function () { submitBtn.disabled = false; });
  });

  function jsonOrThrow(res) {
    return res.json().then(function (body) {
      if (!res.ok) throw new Error(body.error || ("HTTP " + res.status));
      return body;
    });
  }

  function findInstance(id) {
    for (var i = 0; i < lastInstances.length; i++) if (lastInstances[i].id === id) return lastInstances[i];
    return null;
  }

  function openTokenDialog(id, token, message) {
    byId("token-dialog-id").textContent = id;
    byId("token-dialog-path").textContent = id;
    byId("token-dialog-user").textContent = id;
    byId("token-value").value = token;
    byId("token-status").textContent = message || "";
    byId("token-status").className = "dlg-status" + (message ? " ok" : "");
    byId("token-dialog").dataset.instanceId = id;
    var inst = findInstance(id);
    byId("token-email").style.display = emailCaps.smtpConfigured && inst && inst.canSendToken ? "" : "none";
    var dialog = byId("token-dialog");
    if (!dialog.open) dialog.showModal();
    byId("token-value").select();
  }

  function showStoredToken(inst) {
    fetch(API + "/" + encodeURIComponent(inst.id) + "/mcp-token", { cache: "no-store", credentials: "same-origin" })
      .then(jsonOrThrow)
      .then(function (body) { openTokenDialog(inst.id, body.mcpAuthToken, ""); })
      .catch(function (err) { setBanner("No se pudo leer el token: " + err.message, false); });
  }

  function rotateMcpAuthToken(inst) {
    var verb = inst.hasMcpAuthToken ? "Rotar" : "Generar";
    if (!window.confirm(verb + " el token de acceso MCP de \\"" + inst.id + "\\"?" +
        (inst.hasMcpAuthToken ? " Quien use el actual perderá la conexión hasta que le pases el nuevo." : "") +
        " El MCP_AUTH_TOKEN del .env dejará de servir para esta instancia.")) return;
    fetch(API + "/" + encodeURIComponent(inst.id) + "/mcp-token", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    }).then(jsonOrThrow).then(function (body) {
      setBanner("", true);
      return refresh().then(function () {
        openTokenDialog(inst.id, body.mcpAuthToken, "Token nuevo generado. El anterior ya no vale.");
      });
    }).catch(function (err) { setBanner("No se pudo generar el token: " + err.message, false); });
  }

  byId("token-copy").addEventListener("click", function () {
    var ok = copyFromInput(byId("token-value"));
    var status = byId("token-status");
    status.textContent = ok ? "Copiado al portapapeles." : "No se pudo copiar: está seleccionado, pulsa Ctrl+C / Cmd+C.";
    status.className = "dlg-status " + (ok ? "ok" : "err");
  });
  byId("token-close").addEventListener("click", function () { byId("token-dialog").close(); });
  byId("token-rotate").addEventListener("click", function () {
    var inst = findInstance(byId("token-dialog").dataset.instanceId);
    if (inst) rotateMcpAuthToken(inst);
  });
  byId("token-email").addEventListener("click", function () {
    var inst = findInstance(byId("token-dialog").dataset.instanceId);
    byId("token-dialog").close();
    if (inst) openEmailDialog(inst);
  });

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

  function loadSmtpSettings() {
    return fetch("/admin/api/settings/smtp", { cache: "no-store", credentials: "same-origin" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        byId("smtp-host").value = data.host || "";
        byId("smtp-port").value = data.port || 25;
        byId("smtp-starttls").checked = data.starttls !== false;
        byId("smtp-insecure").checked = data.insecureTls !== false;
        byId("smtp-from").value = data.fromAddress || "";
        var note = byId("smtp-source-note");
        var clearBtn = byId("smtp-clear");
        if (data.source === "panel") {
          note.textContent = "Configurado desde este panel.";
          clearBtn.style.display = "";
        } else if (data.source === "env") {
          note.textContent = "Usando variables de entorno del servidor (SMTP_RELAY_HOST...). Guarda aquí para tomar el control desde el panel.";
          clearBtn.style.display = "none";
        } else {
          note.textContent = "Sin configurar todavía: el envío de correo está apagado.";
          clearBtn.style.display = "none";
        }
      })
      .catch(function (err) { byId("smtp-source-note").textContent = "No se pudo cargar: " + err.message; });
  }

  byId("smtp-form").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var status = byId("smtp-status");
    var submitBtn = byId("smtp-submit");
    submitBtn.disabled = true;
    status.textContent = "Guardando...";
    status.className = "dlg-status full";
    fetch("/admin/api/settings/smtp", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        host: byId("smtp-host").value.trim(),
        port: Number(byId("smtp-port").value) || 25,
        starttls: byId("smtp-starttls").checked,
        insecureTls: byId("smtp-insecure").checked,
        fromAddress: byId("smtp-from").value.trim()
      })
    }).then(function (res) {
      return res.json().then(function (data) {
        if (!res.ok) throw new Error(data.error || ("HTTP " + res.status));
        return data;
      });
    }).then(function () {
      status.textContent = "Guardado.";
      status.className = "dlg-status full ok";
      return loadSmtpSettings();
    }).then(function () {
      return refresh();
    }).catch(function (err) {
      status.textContent = err.message;
      status.className = "dlg-status full err";
    }).then(function () { submitBtn.disabled = false; });
  });

  byId("smtp-clear").addEventListener("click", function () {
    if (!window.confirm("¿Quitar la configuración guardada? Se volverá a usar lo que haya en variables de entorno.")) return;
    var status = byId("smtp-status");
    fetch("/admin/api/settings/smtp", {
      method: "DELETE",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" }
    }).then(function (res) {
      if (!res.ok) return res.json().then(function (body) { throw new Error(body.error || ("HTTP " + res.status)); });
      return loadSmtpSettings();
    }).then(function () {
      return refresh();
    }).catch(function (err) {
      status.textContent = err.message;
      status.className = "dlg-status full err";
    });
  });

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
    }).then(function (body) {
      setBanner("Instancia \\"" + payload.id + "\\" guardada.", true);
      resetForm();
      return refresh().then(function () {
        if (body.mcpAuthToken) openTokenDialog(payload.id, body.mcpAuthToken, "Token de acceso MCP generado para la instancia nueva.");
      });
    }).catch(function (err) { setBanner("No se pudo guardar: " + err.message, false); });
  });

  refresh();
  loadSmtpSettings();
})();
</script>
</body>
</html>
`;
