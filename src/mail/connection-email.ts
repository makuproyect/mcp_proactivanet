/**
 * Compone el correo (texto plano + HTML) que el panel de administración envía con la
 * configuración de conexión de una instancia (ver src/admin/admin.ts, ruta
 * POST /admin/api/instances/:id/send-email). Reutiliza la paleta de marca de src/ui/brand.ts para
 * que se vea igual que el resto de pantallas del conector.
 *
 * Dos métodos de conexión, cada uno opcional (se omite su sección si no hay dato para mostrarlo):
 * - oauth: inicio de sesión web (claude.ai, apps de escritorio/móvil). Igual en cualquier sistema.
 * - token: token Bearer fijo, para Claude Code (CLI) o, en Claude Desktop, vía el puente
 *   "mcp-remote" (Desktop no admite todavía servidores remotos con cabeceras propias). Aquí sí
 *   cambia la ruta del fichero de configuración entre Windows y Mac, así que se muestran ambas.
 */

import { BRAND_INK, FONT_STACK, PALETTE, UNOFFICIAL_NOTE } from "../ui/brand.js";

export interface ConnectionEmailInput {
  readonly instanceId: string;
  /** Esquema+host del propio servidor MCP, sin barra final (p. ej. https://mcp.example.com). */
  readonly baseUrl: string;
  /** Token Bearer a mostrar, o null si no hay ninguno configurado para esta ruta. */
  readonly token: string | null;
  /** Usuario de OAuth a mostrar, o null si OAuth no está activo en este servidor. */
  readonly oauthUser: string | null;
  /** Contraseña del login de la instancia (su token MCP); null/ausente = no va en el correo. */
  readonly oauthPassword?: string | null;
  /** URL del dashboard de métricas, si se puede entrar con usuario = id y contraseña = token. */
  readonly dashboardUrl?: string | null;
  /** Qué secciones incluir (ya filtradas por admin.ts según lo disponible y lo pedido). */
  readonly include: { readonly token: boolean; readonly oauth: boolean };
}

export interface ComposedEmail {
  readonly subject: string;
  readonly text: string;
  readonly html: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function buildConnectionEmail(input: ConnectionEmailInput): ComposedEmail {
  const mcpUrl = `${input.baseUrl}/mcp/${input.instanceId}`;
  const subject = `Proactivanet · Configuración de conexión MCP — instancia "${input.instanceId}"`;
  const showOauth = input.include.oauth && input.oauthUser !== null;
  const showToken = input.include.token && input.token !== null;

  // mcp-remote rechaza URLs http:// que no sean localhost salvo con --allow-http.
  const allowHttp = /^http:\/\//i.test(mcpUrl) && !/^http:\/\/(localhost|127\.0\.0\.1|\[::1\])(:|\/)/i.test(mcpUrl);
  const text = buildText({ ...input, mcpUrl, showOauth, showToken, allowHttp });
  const html = buildHtml({ ...input, mcpUrl, showOauth, showToken, allowHttp });
  return { subject, text, html };
}

interface Resolved extends ConnectionEmailInput {
  mcpUrl: string;
  showOauth: boolean;
  showToken: boolean;
  allowHttp: boolean;
}

function buildText(r: Resolved): string {
  const lines: string[] = [];
  lines.push(`Configuración de conexión MCP Proactivanet — instancia "${r.instanceId}"`, "");
  lines.push(
    "Te compartimos el acceso para conectar tu asistente de IA (Claude Code, Claude Desktop o",
    "claude.ai) a Proactivanet a través del conector MCP de tu organización.",
    "",
  );

  if (r.showOauth) {
    lines.push(
      "OPCIÓN RECOMENDADA: iniciar sesión (igual en Windows, Mac, Linux o móvil)",
      "---------------------------------------------------------------------",
      "1. En claude.ai, o en la app de escritorio/móvil: Ajustes > Conectores > Añadir conector",
      "   personalizado.",
      `2. Pega esta URL: ${r.mcpUrl}`,
      `3. Te pedirá iniciar sesión. Usuario: ${r.oauthUser}`,
      ...(r.oauthPassword
        ? [`   Contraseña: ${r.oauthPassword}`]
        : ["   (La contraseña te la debe dar quien administra el servidor; no va en este correo.)"]),
      "",
    );
  }

  if (r.showToken) {
    lines.push(
      "OPCIÓN AVANZADA: conexión directa con token",
      "--------------------------------------------",
      "Para Claude Code (línea de comandos; mismo comando en Windows -PowerShell- y Mac -Terminal-):",
      "",
      `  claude mcp add --transport http proactivanet-${r.instanceId} ${r.mcpUrl} --header "Authorization: Bearer ${r.token}"`,
      "",
      "Para Claude Desktop (necesita Node.js instalado; usa el puente \"mcp-remote\"):",
      "",
      "  Windows: %APPDATA%\\Claude\\claude_desktop_config.json",
      "  Mac:     ~/Library/Application Support/Claude/claude_desktop_config.json",
      "",
      "  Contenido (igual en los dos sistemas, solo cambia la ruta del fichero):",
      "  {",
      '    "mcpServers": {',
      `      "proactivanet-${r.instanceId}": {`,
      '        "command": "npx",',
      '        "args": [',
      '          "-y",',
      '          "mcp-remote",',
      `          "${r.mcpUrl}",`,
      ...(r.allowHttp ? ['          "--allow-http",'] : []),
      '          "--header",',
      `          "Authorization: Bearer ${r.token}"`,
      "        ]",
      "      }",
      "    }",
      "  }",
      "",
      "  Si tu versión de mcp-remote no acepta --header tal cual, revisa \"npx -y mcp-remote --help\".",
      "",
    );
  }

  if (r.dashboardUrl && r.oauthPassword) {
    lines.push(
      "MÉTRICAS DE USO",
      "---------------",
      `Panel con las llamadas, errores y rendimiento de tu instancia: ${r.dashboardUrl}`,
      `Usuario: ${r.instanceId}`,
      `Contraseña: ${r.oauthPassword}`,
      "",
    );
  }

  lines.push(
    "SEGURIDAD",
    "---------",
    "No reenvíes este correo: el token o el acceso de arriba permite usar Proactivanet en tu",
    "nombre. Si crees que se ha filtrado, pide que lo roten desde el panel de administración.",
    "",
    UNOFFICIAL_NOTE,
  );
  return lines.join("\n");
}

function codeBlock(text: string): string {
  const p = PALETTE;
  return (
    `<pre style="margin:10px 0 0;padding:12px 14px;background:${p.primarySoft};border:1px solid ${p.line};` +
    `border-radius:8px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12.5px;` +
    `line-height:1.5;color:${p.text};white-space:pre-wrap;word-break:break-all">${escapeHtml(text)}</pre>`
  );
}

function card(title: string, bodyHtml: string): string {
  const p = PALETTE;
  return (
    `<div style="margin:0 0 18px;padding:16px 18px;background:${p.surface};border:1px solid ${p.line};border-radius:10px">` +
    `<h2 style="margin:0 0 10px;font-size:15px;color:${p.primaryDark}">${escapeHtml(title)}</h2>${bodyHtml}</div>`
  );
}

function buildHtml(r: Resolved): string {
  const p = PALETTE;
  const sections: string[] = [];

  if (r.showOauth) {
    sections.push(
      card(
        "Opción recomendada: iniciar sesión",
        `<p style="margin:0 0 8px;color:${p.text}">Igual en Windows, Mac, Linux o móvil: es un inicio de sesión web, sin nada que instalar.</p>` +
          `<ol style="margin:0;padding-left:20px;color:${p.text}">` +
          `<li style="margin-bottom:6px">En claude.ai, o en la app de escritorio/móvil: <b>Ajustes → Conectores → Añadir conector personalizado</b>.</li>` +
          `<li style="margin-bottom:6px">Pega esta URL:${codeBlock(r.mcpUrl)}</li>` +
          `<li>Te pedirá iniciar sesión. Usuario: <b>${escapeHtml(r.oauthUser ?? "")}</b><br>` +
          (r.oauthPassword
            ? `Contraseña:${codeBlock(r.oauthPassword)}</li>`
            : `<span style="color:${p.muted};font-size:12.5px">La contraseña te la debe dar quien administra el servidor; no va en este correo.</span></li>`) +
          `</ol>`,
      ),
    );
  }

  if (r.showToken) {
    const tokenHeader = `Authorization: Bearer ${r.token}`;
    const claudeCodeCmd = `claude mcp add --transport http proactivanet-${r.instanceId} ${r.mcpUrl} --header "${tokenHeader}"`;
    const desktopJson = [
      "{",
      '  "mcpServers": {',
      `    "proactivanet-${r.instanceId}": {`,
      '      "command": "npx",',
      '      "args": [',
      '        "-y",',
      '        "mcp-remote",',
      `        "${r.mcpUrl}",`,
      ...(r.allowHttp ? ['        "--allow-http",'] : []),
      '        "--header",',
      `        "${tokenHeader}"`,
      "      ]",
      "    }",
      "  }",
      "}",
    ].join("\n");

    sections.push(
      card(
        "Opción avanzada: conexión directa con token",
        `<p style="margin:0 0 4px;font-weight:600;color:${p.text}">Claude Code (línea de comandos)</p>` +
          `<p style="margin:0 0 4px;color:${p.muted};font-size:12.5px">Mismo comando en Windows (PowerShell) y Mac (Terminal):</p>` +
          codeBlock(claudeCodeCmd) +
          `<p style="margin:18px 0 4px;font-weight:600;color:${p.text}">Claude Desktop (requiere Node.js instalado)</p>` +
          `<p style="margin:0 0 4px;color:${p.muted};font-size:12.5px">Usa el puente "mcp-remote". Abre o crea el fichero de configuración:</p>` +
          `<table style="width:100%;border-collapse:collapse;margin:6px 0 10px;font-size:12.5px">` +
          `<tr><td style="padding:3px 8px 3px 0;color:${p.muted};white-space:nowrap">Windows</td>` +
          `<td style="padding:3px 0;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:${p.text}">%APPDATA%\\Claude\\claude_desktop_config.json</td></tr>` +
          `<tr><td style="padding:3px 8px 3px 0;color:${p.muted};white-space:nowrap">Mac</td>` +
          `<td style="padding:3px 0;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:${p.text}">~/Library/Application Support/Claude/claude_desktop_config.json</td></tr>` +
          `</table>` +
          `<p style="margin:0 0 4px;color:${p.muted};font-size:12.5px">El mismo contenido sirve para los dos sistemas:</p>` +
          codeBlock(desktopJson) +
          `<p style="margin:10px 0 0;color:${p.muted};font-size:12px">Si tu versión de mcp-remote no acepta <code>--header</code> tal cual, revisa <code>npx -y mcp-remote --help</code>.</p>`,
      ),
    );
  }

  if (r.dashboardUrl && r.oauthPassword) {
    sections.push(
      card(
        "Métricas de uso",
        `<p style="margin:0 0 8px;color:${p.text}">Panel con las llamadas, errores y rendimiento de tu instancia:</p>` +
          codeBlock(r.dashboardUrl) +
          `<p style="margin:10px 0 0;color:${p.text}">Usuario: <b>${escapeHtml(r.instanceId)}</b></p>` +
          `<p style="margin:4px 0 0;color:${p.text}">Contraseña:</p>` +
          codeBlock(r.oauthPassword),
      ),
    );
  }

  return `<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="margin:0;padding:24px 12px;background:${p.background};font-family:${FONT_STACK}">
<div style="max-width:600px;margin:0 auto">
  <div style="background:${p.primaryDark};color:#ffffff;padding:20px 22px;border-radius:10px 10px 0 0">
    <div style="font-size:12px;letter-spacing:.04em;text-transform:uppercase;opacity:.75">Proactivanet · Conector MCP</div>
    <h1 style="margin:4px 0 0;font-size:18px">Configuración de conexión — instancia "${escapeHtml(r.instanceId)}"</h1>
  </div>
  <div style="background:${p.surface};padding:20px 22px;border:1px solid ${p.line};border-top:none">
    <p style="margin:0 0 18px;color:${p.text}">
      Te compartimos el acceso para conectar tu asistente de IA (Claude Code, Claude Desktop o
      claude.ai) a Proactivanet a través del conector MCP de tu organización.
    </p>
    ${sections.join("")}
    <div style="margin-top:4px;padding:14px 16px;background:${p.primarySoft};border-radius:8px">
      <p style="margin:0 0 6px;font-weight:600;color:${p.primaryDark};font-size:13px">Seguridad</p>
      <p style="margin:0;color:${p.text};font-size:12.5px">
        No reenvíes este correo: el acceso de arriba permite usar Proactivanet en tu nombre. Si
        crees que se ha filtrado, pide que lo roten desde el panel de administración.
      </p>
    </div>
    <p style="margin:18px 0 0;color:${p.muted};font-size:11.5px">
      <a href="${mcpOrigin(r.baseUrl)}" style="color:${BRAND_INK}">${escapeHtml(r.baseUrl)}</a> ·
      ${escapeHtml(UNOFFICIAL_NOTE)}
    </p>
  </div>
</div>
</body>
</html>`;
}

function mcpOrigin(baseUrl: string): string {
  try {
    return new URL(baseUrl).origin;
  } catch {
    return "#";
  }
}
