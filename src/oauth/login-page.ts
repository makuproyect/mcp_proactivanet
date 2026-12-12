/**
 * Pantalla de login de /oauth/authorize. HTML estático sin JavaScript (CSP: sin scripts), con
 * todos los valores escapados. Los parámetros OAuth viajan como campos ocultos del formulario.
 */

import { UNOFFICIAL_NOTE, brandCssVars, logoImg } from "../ui/brand.js";

const AUTHORIZE_FIELDS = [
  "response_type",
  "client_id",
  "redirect_uri",
  "state",
  "code_challenge",
  "code_challenge_method",
  "resource",
  "scope",
] as const;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const STYLE = `
  :root { color-scheme: light; ${brandCssVars()}; }
  * { box-sizing: border-box; }
  body { font-family: var(--font); margin: 0; min-height: 100vh; display: grid; place-items: center;
         background: linear-gradient(180deg, var(--brand-dark) 0, var(--brand-dark) 42vh, var(--bg) 42vh); color: var(--text); }
  .wrap { width: min(400px, 92vw); }
  .brand { display: flex; align-items: center; gap: 10px; color: #fff; margin: 0 0 18px; min-height: 36px; }
  .brand-logo { height: 34px; width: auto; }
  .brand-name { font-weight: 700; font-size: 1.05rem; letter-spacing: -.01em; }
  .brand-name span { color: var(--brand-accent); }
  .card { background: var(--card); border-radius: 16px; padding: 28px; box-shadow: 0 2px 10px 1px rgba(0,0,0,.12); border-top: 4px solid var(--brand); }
  h1 { font-size: 1.25rem; margin: 0 0 6px; color: var(--brand-dark); }
  .muted { color: var(--muted); font-size: .875rem; margin: 0 0 20px; line-height: 1.45; }
  label { display: block; font-size: .85rem; font-weight: 600; margin: 14px 0 6px; }
  input[type=text], input[type=password] { width: 100%; padding: 10px 12px; border-radius: 10px; border: 1px solid var(--line);
         font: inherit; font-size: 1rem; background: #fff; color: var(--text); }
  input:focus { outline: 2px solid var(--brand); outline-offset: 1px; border-color: var(--brand); }
  .actions { display: flex; gap: 10px; margin-top: 22px; }
  button { flex: 1; padding: 11px; border-radius: 999px; border: 1px solid var(--line); font: inherit; font-weight: 600; cursor: pointer;
           background: #fff; color: var(--brand-dark); }
  button:hover { border-color: var(--brand); }
  button.primary { background: var(--brand-dark); border-color: var(--brand-dark); color: #fff; }
  button.primary:hover { background: var(--brand-ink); border-color: var(--brand-ink); }
  .error { background: #fde8e8; color: #8a1f1f; border-radius: 10px; padding: 9px 12px; font-size: .875rem; margin-bottom: 8px; }
  code { font-size: .8rem; word-break: break-all; color: var(--brand-ink); }
  .note { color: var(--muted); font-size: .75rem; text-align: center; margin: 14px 0 0; }
`;

function brandHeader(): string {
  return `<div class="brand">${logoImg()}<span class="brand-name">MCP <span>·</span> Proactivanet</span></div>`;
}

export interface LoginPageOptions {
  params: URLSearchParams;
  clientName?: string;
  redirectUri: string;
  resource?: string;
  error?: string;
}

export function renderLoginPage(options: LoginPageOptions): string {
  const hidden = AUTHORIZE_FIELDS.map((name) => {
    const value = options.params.get(name);
    return value === null ? "" : `<input type="hidden" name="${name}" value="${escapeHtml(value)}">`;
  }).join("\n      ");
  let destination = options.redirectUri;
  try {
    destination = new URL(options.redirectUri).host;
  } catch {
    /* se muestra tal cual */
  }
  const app = options.clientName ? escapeHtml(options.clientName) : "Una aplicación";
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>Conectar con Proactivanet MCP</title>
  <style>${STYLE}</style>
</head>
<body>
  <div class="wrap">
  ${brandHeader()}
  <main class="card">
    <h1>Conectar con Proactivanet MCP</h1>
    <p class="muted"><strong>${app}</strong> quiere acceder a este servidor MCP en tu nombre.
      Tras iniciar sesión volverás a <code>${escapeHtml(destination)}</code>.${
        options.resource ? `<br>Recurso: <code>${escapeHtml(options.resource)}</code>` : ""}</p>
    ${options.error ? `<div class="error" role="alert">${escapeHtml(options.error)}</div>` : ""}
    <form method="post" action="/oauth/authorize" autocomplete="on">
      ${hidden}
      <label for="username">Usuario</label>
      <input type="text" id="username" name="username" autocomplete="username" required autofocus>
      <label for="password">Contraseña</label>
      <input type="password" id="password" name="password" autocomplete="current-password" required>
      <div class="actions">
        <button type="submit" name="action" value="deny" formnovalidate>Cancelar</button>
        <button type="submit" name="action" value="allow" class="primary">Permitir</button>
      </div>
    </form>
  </main>
  <p class="note">${UNOFFICIAL_NOTE}</p>
  </div>
</body>
</html>`;
}

export function renderErrorPage(message: string): string {
  return `<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Error de autorización</title><style>${STYLE}</style></head>
<body><div class="wrap">${brandHeader()}<main class="card"><h1>No se pudo autorizar</h1><p class="muted">${escapeHtml(message)}</p></main>
<p class="note">${UNOFFICIAL_NOTE}</p></div></body>
</html>`;
}
