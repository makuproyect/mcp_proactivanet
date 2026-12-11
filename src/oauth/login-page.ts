/**
 * Pantalla de login de /oauth/authorize. HTML estático sin JavaScript (CSP: sin scripts), con
 * todos los valores escapados. Los parámetros OAuth viajan como campos ocultos del formulario.
 */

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
  :root { color-scheme: light dark; }
  body { font-family: system-ui, -apple-system, sans-serif; margin: 0; min-height: 100vh; display: grid;
         place-items: center; background: #f4f4f5; color: #18181b; }
  .card { background: #fff; border: 1px solid #e4e4e7; border-radius: 12px; padding: 28px; width: min(380px, 90vw); }
  h1 { font-size: 1.25rem; margin: 0 0 4px; }
  .muted { color: #52525b; font-size: .875rem; margin: 0 0 20px; line-height: 1.4; }
  label { display: block; font-size: .875rem; margin: 12px 0 4px; }
  input[type=text], input[type=password] { width: 100%; box-sizing: border-box; padding: 9px 10px; border-radius: 8px;
         border: 1px solid #d4d4d8; font-size: 1rem; }
  .actions { display: flex; gap: 8px; margin-top: 20px; }
  button { flex: 1; padding: 10px; border-radius: 8px; border: 1px solid #a1a1aa; font-size: .95rem; cursor: pointer;
           background: transparent; color: inherit; }
  button.primary { background: #2563eb; border-color: #2563eb; color: #fff; }
  .error { background: #fee2e2; color: #991b1b; border-radius: 8px; padding: 8px 10px; font-size: .875rem; margin-bottom: 8px; }
  code { font-size: .8rem; word-break: break-all; }
  /* Al final: debe ganar a las reglas base de .card, input y .muted. */
  @media (prefers-color-scheme: dark) { body { background: #18181b; color: #f4f4f5; }
    .card { background: #27272a; border-color: #3f3f46; } input { background: #18181b; color: #f4f4f5; border-color: #52525b; }
    .muted { color: #a1a1aa; } }
`;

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
</body>
</html>`;
}

export function renderErrorPage(message: string): string {
  return `<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Error de autorización</title><style>${STYLE}</style></head>
<body><main class="card"><h1>No se pudo autorizar</h1><p class="muted">${escapeHtml(message)}</p></main></body>
</html>`;
}
