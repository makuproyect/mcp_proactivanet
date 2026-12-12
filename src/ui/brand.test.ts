import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { LOGO_PLACEHOLDER, PALETTE, loadBrandLogo, withBrand } from "./brand.js";
import { getAuditPrompt, reportStyleGuide } from "./report-style.js";

test("sin BRAND_LOGO_PATH no hay logo y el marcador desaparece", () => {
  assert.equal(loadBrandLogo({}), null);
  assert.equal(withBrand(`<h1>${LOGO_PLACEHOLDER}x</h1>`), "<h1>x</h1>");
});

test("BRAND_LOGO_PATH incrusta el logo como data: URI y rechaza otros formatos", () => {
  const dir = mkdtempSync(join(tmpdir(), "brand-"));
  const svg = join(dir, "logo.svg");
  writeFileSync(svg, "<svg xmlns='http://www.w3.org/2000/svg'/>");
  assert.match(loadBrandLogo({ BRAND_LOGO_PATH: svg }) ?? "", /cargado/);
  assert.match(withBrand(LOGO_PLACEHOLDER), /^<img class="brand-logo" src="data:image\/svg\+xml;base64,[A-Za-z0-9+/=]+" alt="Logo">$/);
  const gif = join(dir, "logo.gif");
  writeFileSync(gif, "x");
  assert.match(loadBrandLogo({ BRAND_LOGO_PATH: gif }) ?? "", /ignorado/);
  assert.equal(withBrand(LOGO_PLACEHOLDER), "");
});

test("la guía de informes y el prompt usan la paleta de marca", () => {
  const guide = reportStyleGuide();
  for (const color of [PALETTE.primary, PALETTE.primaryDark, PALETTE.accent, "#7d909f"]) assert.ok(guide.includes(color), color);
  assert.match(guide, /Plus Jakarta Sans/);
  const prompt = getAuditPrompt({ cliente: "Demo" });
  const text = (prompt.messages[0]?.content as { text: string }).text;
  assert.match(text, /Cliente o nombre de la instancia: Demo/);
  assert.match(text, /report_style/);
});
