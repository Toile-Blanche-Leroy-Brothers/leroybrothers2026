#!/usr/bin/env node
/**
 * Generates sitemap.xml from dist folder when @astrojs/sitemap has issues.
 * Run after build: node scripts/generate-sitemap.js
 */
import { readdirSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, '..', 'dist');
const site = 'https://www.leroybrothers.com';

function findUrls(dir, base = '') {
  const urls = [];
  const entries = readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const path = join(dir, e.name);
    const rel = base ? `${base}/${e.name}` : e.name;
    if (e.isDirectory()) {
      urls.push(...findUrls(path, rel));
    } else if (e.name === 'index.html') {
      // Skip redirect stubs and pages marked noindex
      const html = readFileSync(path, 'utf8');
      if (/http-equiv="refresh"|name="robots" content="noindex/i.test(html)) continue;
      const url = rel === 'index.html' ? '' : rel.replace(/\/index\.html$/, '');
      urls.push(url ? `${site}/${url}/` : `${site}/`);
    }
  }
  return urls;
}

const urls = findUrls(distDir);

// Group the language versions of each page (/x/, /fr/x/, /nl/x/) for hreflang alternates.
const LANGS = ['en', 'fr', 'nl'];
const pathOf = (u) => u.slice(site.length);
const langOf = (p) => (p.match(/^\/(fr|nl)\//) || [null, 'en'])[1];
const baseOf = (p) => p.replace(/^\/(fr|nl)\//, '/');
const groups = new Map();
for (const u of urls) {
  const p = pathOf(u);
  const base = baseOf(p);
  if (!groups.has(base)) groups.set(base, {});
  groups.get(base)[langOf(p)] = u;
}

const entry = (u) => {
  const g = groups.get(baseOf(pathOf(u)));
  const langs = LANGS.filter((l) => g[l]);
  if (langs.length < 2) return `  <url><loc>${u}</loc></url>`;
  const links = langs.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${g[l]}"/>`);
  if (g.en) links.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${g.en}"/>`);
  return `  <url>\n    <loc>${u}</loc>\n${links.join('\n')}\n  </url>`;
};

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map(entry).join('\n')}
</urlset>`;

writeFileSync(join(distDir, 'sitemap.xml'), xml);
console.log(`Wrote sitemap.xml with ${urls.length} URLs`);
