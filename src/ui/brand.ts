/**
 * Identidad visual común a todas las pantallas del conector (login OAuth, dashboard, panel de
 * administración) y a la guía de estilo que se entrega al LLM para los informes (tool report_style).
 *
 * Los colores se toman de la web de Proactivanet para que el conector se integre con su imagen.
 * El conector NO es un producto oficial de Proactivanet: las pantallas lo dicen, y el logo oficial
 * no se incluye en el repositorio. Si la organización tiene derecho a usarlo, se configura con
 * BRAND_LOGO_PATH (fichero SVG o PNG local, máx. 200 KB) y se incrusta como data: URI.
 */

import { readFileSync, statSync } from "node:fs";
import { extname } from "node:path";

export interface BrandPalette {
  /** Color principal de marca (cabeceras, botones primarios, enlaces). */
  primary: string;
  /** Variante oscura del principal (hover, texto sobre fondo claro del principal). */
  primaryDark: string;
  /** Fondo suave del principal (chips, filas destacadas). */
  primarySoft: string;
  /** Acento secundario de marca (detalles, segundo color de los degradados). */
  accent: string;
  /** Fondo de página y de tarjetas. */
  background: string;
  surface: string;
  /** Texto principal, secundario y líneas. */
  text: string;
  muted: string;
  line: string;
}

export const PALETTE: BrandPalette = {
  primary: "#00a0dd",
  primaryDark: "#0b2540",
  primarySoft: "#e6f5fb",
  accent: "#8fd0ea",
  background: "#f5f8fb",
  surface: "#ffffff",
  text: "#0b2540",
  muted: "#5b6b7a",
  line: "#e1e8ef",
};

/** Azul de marca oscurecido para texto y enlaces sobre blanco (contraste AA; #00a0dd no lo alcanza). */
export const BRAND_INK = "#0077a8";

/** Gris de marca para totales y elementos neutros de los gráficos. */
export const NEUTRAL = "#7d909f";

/** Pila tipográfica: la de la web primero (si está instalada), luego la del sistema. Sin fuentes externas (CSP). */
export const FONT_STACK = "\"Plus Jakarta Sans\", PlusJakartaSans, \"Segoe UI\", system-ui, -apple-system, Roboto, Helvetica, Arial, sans-serif";

export const PRODUCT_NAME = "Conector MCP para Proactivanet";
export const UNOFFICIAL_NOTE = "Conector independiente; no es un producto oficial de Proactivanet.";

/** Variables CSS de marca, para insertar en :root de cada página. */
export function brandCssVars(): string {
  const p = PALETTE;
  return [
    `--brand:${p.primary}`, `--brand-dark:${p.primaryDark}`, `--brand-soft:${p.primarySoft}`, `--brand-accent:${p.accent}`,
    `--bg:${p.background}`, `--card:${p.surface}`, `--text:${p.text}`, `--muted:${p.muted}`, `--line:${p.line}`,
    `--neutral:${NEUTRAL}`, `--brand-ink:${BRAND_INK}`, `--font:${FONT_STACK}`,
  ].join("; ");
}

const MAX_LOGO_BYTES = 200 * 1024;
let logoDataUri: string | null = null;

/** Carga el logo de BRAND_LOGO_PATH (si existe). Devuelve un mensaje para el log de arranque. */
export function loadBrandLogo(env: NodeJS.ProcessEnv = process.env): string | null {
  const path = (env.BRAND_LOGO_PATH ?? "").trim();
  logoDataUri = null;
  if (path === "") return null;
  const type = ({ ".svg": "image/svg+xml", ".png": "image/png" } as Record<string, string>)[extname(path).toLowerCase()];
  if (!type) return `BRAND_LOGO_PATH ignorado: solo se admiten .svg o .png (${path}).`;
  try {
    if (statSync(path).size > MAX_LOGO_BYTES) return `BRAND_LOGO_PATH ignorado: el fichero supera ${MAX_LOGO_BYTES / 1024} KB.`;
    logoDataUri = `data:${type};base64,${readFileSync(path).toString("base64")}`;
    return `Logo de marca cargado desde ${path}.`;
  } catch {
    return `BRAND_LOGO_PATH ignorado: no se pudo leer ${path}.`;
  }
}

/** <img> del logo configurado, o "" si no hay. El data: URI solo contiene base64 (seguro en un atributo). */
export function logoImg(className = "brand-logo"): string {
  return logoDataUri ? `<img class="${className}" src="${logoDataUri}" alt="Logo">` : "";
}

export const LOGO_PLACEHOLDER = "<!--BRAND_LOGO-->";

/** Sustituye el marcador del logo en una página estática. */
export function withBrand(html: string): string {
  return html.split(LOGO_PLACEHOLDER).join(logoImg());
}
