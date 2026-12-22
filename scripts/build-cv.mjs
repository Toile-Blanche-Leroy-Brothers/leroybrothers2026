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
 * Requires wkhtmltopdf on the PATH.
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
const entry = join(tmp, "entry.ts");
writeFileSync(
  entry,
  `export { exhibitions } from "${join(ROOT, "src/data/exhibitions.ts")}";
export { awards } from "${join(ROOT, "src/data/awards.ts")}";
export { publications, criticalTexts } from "${join(ROOT, "src/data/press.ts")}";`
);
const bundled = join(tmp, "data.mjs");
await build({ entryPoints: [entry], bundle: true, format: "esm", platform: "node", outfile: bundled, logLevel: "silent" });
const { exhibitions, awards, publications, criticalTexts } = await import(bundled);

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const row = (year, main, sub) =>
  `<tr><td class="y">${esc(year)}</td><td><span class="m">${esc(main)}</span>${sub ? `<br><span class="s">${esc(sub)}</span>` : ""}</td></tr>`;
const table = (rows) => `<table>${rows.join("")}</table>`;

const byYearDesc = (a, b) => parseInt(b.year) - parseInt(a.year);
const solo = exhibitions.filter((e) => e.type === "solo").sort(byYearDesc);
const group = exhibitions.filter((e) => e.type === "group").sort(byYearDesc);
const today = new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" });

const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
  @page { margin: 18mm 18mm 20mm 18mm; }
  body { font-family: "DejaVu Sans", Helvetica, Arial, sans-serif; font-size: 9pt; color: #111; line-height: 1.4; }
  h1 { font-size: 22pt; letter-spacing: 0.04em; margin: 0 0 2mm; }
  .lede { color: #555; margin: 0 0 8mm; }
  h2 { font-size: 8pt; letter-spacing: 0.25em; text-transform: uppercase; color: #777; border-bottom: 0.5pt solid #bbb; padding-bottom: 1.5mm; margin: 8mm 0 3mm; }
  table { width: 100%; border-collapse: collapse; }
  tr { page-break-inside: avoid; }
  td { vertical-align: top; padding: 1.2mm 0; }
  td.y { width: 16mm; color: #777; font-family: "DejaVu Sans Mono", monospace; font-size: 8.5pt; }
  .m { font-weight: bold; }
  .s { color: #555; }
  p { margin: 0 0 2.5mm; }
  .foot { margin-top: 10mm; color: #777; font-size: 8pt; }
</style></head><body>
<h1>LEROY BROTHERS</h1>
<p class="lede">Belgian art collective, founded 1997. Nicolas (b. 1979), Gilles (b. 1978) and Gregory Leroy (b. 1975).<br>
Individual authorship dissolved at founding. All work is signed collectively. Lives and works in Saint-Paul-de-Vence, France.</p>

<h2>Practice</h2>
<p>Since 1997 Leroy Brothers have taken apart the mechanisms of the art world: brands, markets, platforms and fictional artists. The practice began with four-handed painting and moved in 2003 to systems-based work with networks, platforms, algorithms and institutional structures. On 30 April 2026 the collective designated Toile Blanche, the hotel it has operated in Saint-Paul-de-Vence since 2004, an institutional readymade.</p>

<h2>Solo exhibitions</h2>
${table(solo.map((e) => row(e.year, e.title, e.venue)))}

<h2>Group exhibitions</h2>
${table(group.map((e) => row(e.year, e.title, e.venue)))}

<h2>Awards and nominations</h2>
${table(awards.map((a) => row(a.year, a.title, a.detail)))}

<h2>Publications</h2>
${table(publications.map((p) => row(p.year, p.title, `${p.publisher}. ${p.format}`)))}

<h2>Critical texts</h2>
${table(criticalTexts.map((t) => row(t.year, `${t.author}, "${t.title}"`, [t.authorRole, t.publishedIn].filter(Boolean).join(". "))))}

<h2>Representation</h2>
<p>Toile Blanche Contemporary, Saint-Paul-de-Vence, France</p>

<p class="foot">leroybrothers.com · hello@leroybrothers.com · CV as of ${esc(today)}</p>
</body></html>`;

const htmlPath = join(tmp, "cv.html");
writeFileSync(htmlPath, html);
execFileSync("wkhtmltopdf", ["--quiet", "--encoding", "utf-8", "--page-size", "A4", "--disable-smart-shrinking", htmlPath, OUT]);
console.log(`Wrote ${OUT} (${(readFileSync(OUT).length / 1024).toFixed(0)} kB)`);
