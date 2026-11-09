#!/usr/bin/env node
/**
 * Structural check over the exported site.
 *
 * Run `npm run build:static` first, then `npm run verify`. It reads ./out and
 * checks the things that actually break a live demo:
 *
 *   • every internal link resolves to a page that exists
 *   • every image src exists on disk
 *   • every JSON-LD block parses, and the expected @types are present
 *   • no placeholder leakage — "undefined", "NaN", "[object Object]"
 *   • no invented price anywhere (a bare "Rs" followed by digits)
 *   • <a href="#..."> targets exist in the same document
 *   • tag balance on the structural elements
 *   • both language dictionaries cover the same keys
 *
 * Exits non-zero on any failure so it can gate a deploy.
 */

import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const OUT = resolve(process.argv[2] ?? "out");
const problems = [];
const notes = [];

if (!existsSync(OUT)) {
  console.error(`No build found at ${OUT}. Run: npm run build:static`);
  process.exit(1);
}

function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) files.push(...walk(full));
    else files.push(full);
  }
  return files;
}

const allFiles = walk(OUT);
const htmlFiles = allFiles.filter((f) => f.endsWith(".html"));

if (htmlFiles.length === 0) problems.push("No HTML files in the build output");

/** Does this internal route exist as a page? */
function routeExists(route) {
  const clean = route.split("#")[0].split("?")[0].replace(/\/$/, "");
  if (clean === "") return existsSync(join(OUT, "index.html"));
  return (
    existsSync(join(OUT, `${clean}.html`)) ||
    existsSync(join(OUT, clean, "index.html")) ||
    existsSync(join(OUT, clean))
  );
}

const EXPECTED_ROUTES = ["/", "/parts", "/workshop", "/about", "/contact"];
for (const route of EXPECTED_ROUTES) {
  if (!routeExists(route)) problems.push(`Expected page missing: ${route}`);
}

const seenJsonLdTypes = new Set();
let totalLinks = 0;
let totalImages = 0;

for (const file of htmlFiles) {
  const rel = relative(OUT, file);
  const html = readFileSync(file, "utf8");

  /* ---- leaked values -------------------------------------------------- */
  for (const bad of ["undefined", "NaN", "[object Object]"]) {
    // Ignore occurrences inside the Next.js runtime payload.
    const visible = html.replace(/<script[\s\S]*?<\/script>/g, "");
    if (visible.includes(bad)) problems.push(`${rel}: visible "${bad}"`);
  }

  /* ---- no invented prices --------------------------------------------- */
  const priceLike = html.replace(/<script[\s\S]*?<\/script>/g, "").match(/Rs\.?\s?[\d,]{2,}/g);
  if (priceLike) problems.push(`${rel}: looks like a hard-coded price: ${priceLike.join(", ")}`);

  /* ---- internal links ------------------------------------------------- */
  const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  for (const href of hrefs) {
    if (href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) continue;
    if (href.startsWith("/_next") || href.endsWith(".svg") || href.endsWith(".ico")) continue;
    if (href.startsWith("#")) {
      const id = href.slice(1);
      if (id && !html.includes(`id="${id}"`)) problems.push(`${rel}: dead anchor ${href}`);
      continue;
    }
    if (href.startsWith("/")) {
      totalLinks += 1;
      if (!routeExists(href)) problems.push(`${rel}: dead link ${href}`);
    }
  }

  /* ---- images --------------------------------------------------------- */
  const srcs = [...html.matchAll(/<img[^>]+src="([^"]+)"/g)].map((m) => m[1]);
  for (const src of srcs) {
    if (!src.startsWith("/") || src.startsWith("/_next")) continue;
    totalImages += 1;
    if (!existsSync(join(OUT, src.replace(/^\//, "")))) problems.push(`${rel}: missing image ${src}`);
  }

  /* ---- every img has alt ---------------------------------------------- */
  const imgTags = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  for (const tag of imgTags) {
    if (!/\balt=/.test(tag)) problems.push(`${rel}: <img> without alt`);
  }

  /* ---- JSON-LD -------------------------------------------------------- */
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  for (const [, body] of blocks) {
    try {
      const parsed = JSON.parse(body);
      const types = parsed["@graph"]
        ? parsed["@graph"].map((n) => n["@type"])
        : [parsed["@type"]];
      types.flat().forEach((ty) => ty && seenJsonLdTypes.add(ty));
    } catch (err) {
      problems.push(`${rel}: JSON-LD does not parse — ${err.message}`);
    }
  }

  /* ---- tag balance ---------------------------------------------------- */
  for (const tag of ["div", "section", "main", "ul", "ol", "li", "a", "button", "form"]) {
    const open = (html.match(new RegExp(`<${tag}[\\s>]`, "g")) ?? []).length;
    const close = (html.match(new RegExp(`</${tag}>`, "g")) ?? []).length;
    if (open !== close) problems.push(`${rel}: <${tag}> ${open} open vs ${close} close`);
  }

  /* ---- one h1 per page ------------------------------------------------ */
  const h1s = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1s !== 1) problems.push(`${rel}: ${h1s} <h1> elements (expected 1)`);

  /* ---- metadata ------------------------------------------------------- */
  if (!/<meta name="description"/.test(html)) problems.push(`${rel}: no meta description`);
  if (!/<meta property="og:title"/.test(html)) problems.push(`${rel}: no og:title`);
  if (!/<link rel="canonical"/.test(html)) problems.push(`${rel}: no canonical link`);
}

/* ---- JSON-LD coverage ------------------------------------------------- */
for (const required of ["AutoPartsStore", "AutoRepair", "WebSite", "Product", "FAQPage", "BreadcrumbList"]) {
  if (!seenJsonLdTypes.has(required)) problems.push(`JSON-LD type never emitted: ${required}`);
}

/* ---- sitemap / robots / og ------------------------------------------- */
for (const f of ["sitemap.xml", "robots.txt"]) {
  if (!existsSync(join(OUT, f))) problems.push(`Missing ${f}`);
}
if (existsSync(join(OUT, "sitemap.xml"))) {
  const xml = readFileSync(join(OUT, "sitemap.xml"), "utf8");
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  notes.push(`sitemap lists ${urls.length} URLs`);
  if (urls.length < 17) problems.push(`sitemap has only ${urls.length} URLs, expected 17`);
}

/* ---- i18n parity ------------------------------------------------------ */
const enSrc = readFileSync("data/i18n/en.ts", "utf8");
const urSrc = readFileSync("data/i18n/ur.ts", "utf8");
const keyRe = /^\s{2,}([A-Za-z0-9_]+):/gm;
const enKeys = new Set([...enSrc.matchAll(keyRe)].map((m) => m[1]));
const urKeys = new Set([...urSrc.matchAll(keyRe)].map((m) => m[1]));
for (const k of enKeys) if (!urKeys.has(k)) problems.push(`i18n: "${k}" in en.ts but not ur.ts`);
for (const k of urKeys) if (!enKeys.has(k)) problems.push(`i18n: "${k}" in ur.ts but not en.ts`);

/* ---- report ----------------------------------------------------------- */
console.log(`\nChecked ${htmlFiles.length} pages, ${totalLinks} internal links, ${totalImages} images.`);
console.log(`JSON-LD types: ${[...seenJsonLdTypes].sort().join(", ")}`);
for (const n of notes) console.log(`· ${n}`);

if (problems.length === 0) {
  console.log("\n✓ No structural problems found.\n");
  process.exit(0);
}
console.error(`\n✗ ${problems.length} problem(s):`);
for (const p of problems) console.error(`  - ${p}`);
process.exit(1);
