#!/usr/bin/env node
/**
 * Builds public/downloads/leroy-brothers-cv.pdf from the site's own data, so the CV
 * always matches the Practice page.
 *   - exhibitions: src/data/exhibitions.ts (solo / group)
 *   - awards:      src/data/awards.ts
 *   - publications and critical texts: src/data/press.ts
 *
 * Run after editing any of those files:
 *     node scripts/build-cv.mjs
 * Requires WeasyPrint on the PATH (pip install weasyprint).
 */
import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "public/downloads/leroy-brothers-cv.pdf");
const tmp = mkdtempSync(join(tmpdir(), "lb-cv-"));

// Bundle the TS data files into one ESM module we can import.
const entryFile = join(tmp, "entry.ts");
writeFileSync(
  entryFile,
  `export { exhibitions } from "${join(ROOT, "src/data/exhibitions.ts")}";
export { awards } from "${join(ROOT, "src/data/awards.ts")}";
export { publications, criticalTexts } from "${join(ROOT, "src/data/press.ts")}";`
);
const bundled = join(tmp, "data.mjs");
await build({ entryPoints: [entryFile], bundle: true, format: "esm", platform: "node", outfile: bundled, logLevel: "silent" });
const { exhibitions, awards, publications, criticalTexts } = await import(bundled);

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const byYearDesc = (a, b) => parseInt(b.year) - parseInt(a.year);
const solo = exhibitions.filter((e) => e.type === "solo").sort(byYearDesc);
const group = exhibitions.filter((e) => e.type === "group").sort(byYearDesc);
const today = new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" });

// One entry: year in its own column, title with the venue or detail under it.
// Each entry is kept whole on a page.
const entry = (year, main, sub) => `
  <table class="e"><tr>
    <td class="y">${esc(year)}</td>
    <td><div class="m">${esc(main)}</div>${sub ? `<div class="s">${esc(sub)}</div>` : ""}</td>
  </tr></table>`;

// A section: label in the left column, content on the right.
// Short sections never split. Long ones keep their label with the first entries.
const section = (label, items, { newPage = false, keepWhole = false, lead = 3 } = {}) => {
  const head = items.slice(0, keepWhole ? items.length : lead).join("");
  const rest = keepWhole ? "" : items.slice(lead).join("");
  return `
  <div class="sec${newPage ? " newpage" : ""}${keepWhole ? " whole" : ""}">
    <table class="sec-t"><tr>
      <td class="lab">${esc(label)}</td>
      <td class="body"><div class="whole">${head}</div>${rest}</td>
    </tr></table>
  </div>`;
};
const para = (html) => [`<div class="p">${html}</div>`];

const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
  @page { size: A4; margin: 18mm 20mm 20mm 20mm;
    @bottom-left { content: "Leroy Brothers · CV"; font-family: "Inter", sans-serif; font-size: 7pt; color: #999; }
    @bottom-right { content: counter(page) " / " counter(pages); font-family: "Inter", sans-serif; font-size: 7pt; color: #999; } }
  body { font-family: "Inter", "DejaVu Sans", sans-serif; font-size: 8.2pt; color: #141414; line-height: 1.3; margin: 0; }
  .top { border-bottom: 1.2pt solid #141414; padding-bottom: 5mm; margin-bottom: 7mm; }
  .top td { vertical-align: bottom; }
  h1 { font-family: "Inter Display", "Inter", sans-serif; font-weight: 900; font-size: 30pt; letter-spacing: -0.01em; margin: 0; line-height: 1; }
  .sub { color: #555; margin-top: 2mm; }
  .contact { text-align: right; white-space: nowrap; width: 45mm; color: #555; font-size: 8pt; line-height: 1.5; }
  table { border-collapse: collapse; width: 100%; }
  td { vertical-align: top; padding: 0; }
  .sec { margin-bottom: 7mm; }
  .newpage { page-break-before: always; }
  .whole, .e, tr { break-inside: avoid; }
  .sec.whole { break-inside: avoid; }
  .sec-t, .sec-t > tbody > tr { break-inside: auto; }
  .lab { width: 42mm; padding-right: 6mm; font-size: 7pt; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: #141414; padding-top: 0.4mm; }
  .body { border-top: 0.5pt solid #c8c8c8; padding-top: 2mm; }
  .e { margin-bottom: 1.3mm; }
  .y { width: 15mm; color: #888; font-size: 8pt; font-feature-settings: "tnum"; padding-top: 0.2mm; }
  .m { font-weight: 600; }
  .s { color: #666; }
  .p { margin-bottom: 2mm; max-width: 125mm; }
  .foot { margin-top: 8mm; padding-top: 2mm; border-top: 0.5pt solid #c8c8c8; color: #888; font-size: 7.5pt; }
</style></head><body>

<table class="top"><tr>
  <td><h1>LEROY BROTHERS</h1>
    <div class="sub">Belgian art collective, founded 1997. Nicolas (b. 1979), Gilles (b. 1978) and Gregory Leroy (b. 1975).</div></td>
  <td class="contact">Saint-Paul-de-Vence, France<br>leroybrothers.com<br>hello@leroybrothers.com</td>
</tr></table>

${section("Practice", para(`Individual authorship was dissolved at founding. All work is signed collectively.`).concat(para(`Since 1997 Leroy Brothers have taken apart the mechanisms of the art world: brands, markets, platforms and fictional artists. The practice began with four-handed painting and moved in 2003 to systems-based work with networks, platforms, algorithms and institutional structures. On 30 April 2026 the collective designated Toile Blanche, the hotel it has operated in Saint-Paul-de-Vence since 2004, an institutional readymade.`)), { keepWhole: true })}

${section("Awards and nominations", awards.map((a) => entry(a.year, a.title, a.detail)), { keepWhole: true })}

${section("Representation", [entry("", "Toile Blanche Contemporary", "Saint-Paul-de-Vence, France")], { keepWhole: true })}

${section("Publications", publications.map((p) => entry(p.year, p.title, `${p.publisher}. ${p.format}`)), { keepWhole: true })}


${section("Solo exhibitions", solo.map((e) => entry(e.year, e.title, e.venue)), { newPage: true })}

${section("Group exhibitions", group.map((e) => entry(e.year, e.title, e.venue)), { newPage: true })}

${section("Critical texts", criticalTexts.map((t) => entry(t.year, `${t.author}, "${t.title}"`, [t.authorRole, t.publishedIn].filter(Boolean).join(". "))), { newPage: true, lead: 4 })}

<div class="foot">Leroy Brothers · CV as of ${esc(today)} · leroybrothers.com</div>
</body></html>`;

const htmlPath = join(tmp, "cv.html");
writeFileSync(htmlPath, html);
execFileSync("weasyprint", ["--quiet", htmlPath, OUT]);
console.log(`Wrote ${OUT} (${(readFileSync(OUT).length / 1024).toFixed(0)} kB)`);
