// Checks the generated site in .output/public (run after `npm run generate`):
// - every route in nitro.prerender.routes has an index.html
// - sitemap.xml lists exactly those routes
// - every internal link and asset in the HTML resolves, under the base URL
// Usage: NUXT_APP_BASE_URL=/work-portfolio/ node scripts/check-site.mjs
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const OUT = ".output/public";
const BASE = (process.env.NUXT_APP_BASE_URL || "/").replace(/\/?$/, "/");
const errors = [];

if (!existsSync(OUT)) {
  console.error(`${OUT} not found: run \`npm run generate\` first.`);
  process.exit(1);
}

// Routes are listed in nuxt.config.ts because link crawling is off.
// Comments go first, so a "]" or a disabled route inside them isn't read.
const config = readFileSync("nuxt.config.ts", "utf8").replace(/\/\*[\s\S]*?\*\/|(^|\s)\/\/.*$/gm, "$1");
const routesMatch = config.match(/routes:\s*\[([^\]]*)\]/);
if (!routesMatch) {
  console.error("Could not find nitro.prerender.routes in nuxt.config.ts");
  process.exit(1);
}
const routes = [...routesMatch[1].matchAll(/(["'])(.*?)\1/g)].map((m) => m[2]);
if (routes.length === 0) {
  console.error("No routes found in nitro.prerender.routes in nuxt.config.ts");
  process.exit(1);
}

for (const route of routes) {
  const file = join(OUT, route, "index.html");
  if (!existsSync(file)) errors.push(`Route ${route}: missing ${file}`);
}

// public/sitemap.xml is written by hand. It must list the canonical URL of every
// route, once each.
const canonicals = routes.flatMap((route) => {
  const file = join(OUT, route, "index.html");
  if (!existsSync(file)) return [];
  const url = readFileSync(file, "utf8").match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!url) errors.push(`Route ${route}: no canonical link`);
  return url ? [url] : [];
});
const sitemapFile = join(OUT, "sitemap.xml");
if (!existsSync(sitemapFile)) {
  errors.push(`Missing ${sitemapFile}`);
} else if (canonicals.length === routes.length) {
  const sitemap = readFileSync(sitemapFile, "utf8");
  // Comments are matched too, so that a <loc> inside one doesn't count.
  const matches = sitemap.matchAll(/<!--[\s\S]*?-->|<loc>\s*([^<\s]+)\s*<\/loc>/g);
  const locs = [...matches].flatMap((m) => (m[1] ? [m[1]] : []));
  for (const url of canonicals) {
    if (!locs.includes(url)) errors.push(`sitemap.xml: missing ${url}`);
  }
  for (const [index, loc] of locs.entries()) {
    if (!canonicals.includes(loc)) errors.push(`sitemap.xml: ${loc} is not a prerendered route`);
    else if (locs.indexOf(loc) !== index) errors.push(`sitemap.xml: ${loc} is listed twice`);
  }
}

const htmlFiles = (function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return walk(path);
    return path.endsWith(".html") ? [path] : [];
  });
})(OUT);

// Resolves a URL path under the base to a file in OUT, as a static host would.
function resolves(urlPath) {
  const rel = decodeURI(urlPath.slice(BASE.length)).split(/[?#]/)[0];
  const target = join(OUT, rel);
  if (existsSync(target) && statSync(target).isFile()) return true;
  return existsSync(join(target, "index.html"));
}

const URL_PATTERNS = [
  /\s(?:href|src|poster)="([^"]+)"/g,
  /\ssrcset="([^"]+)"/g,
  /url\((?:&quot;|&#39;|['"])?([^'")&]+)(?:&quot;|&#39;|['"])?\)/g,
];
let checked = 0;

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const urls = URL_PATTERNS.flatMap((pattern) =>
    [...html.matchAll(pattern)].flatMap((m) =>
      pattern.source.includes("srcset") ? m[1].split(",").map((part) => part.trim().split(/\s+/)[0]) : [m[1]]
    )
  );
  for (const url of new Set(urls)) {
    if (!url.startsWith("/") || url.startsWith("//")) continue;
    checked++;
    const where = relative(OUT, file);
    if (!url.startsWith(BASE)) {
      errors.push(`${where}: ${url} is outside the base URL ${BASE}`);
    } else if (!resolves(url)) {
      errors.push(`${where}: ${url} does not exist`);
    }
  }
}

if (errors.length) {
  console.error(`Site check failed (${errors.length}):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`Site check passed: ${routes.length} routes, ${checked} internal URLs in ${htmlFiles.length} HTML files.`);
