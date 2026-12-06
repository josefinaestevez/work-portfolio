// Serves .output/public under the base URL, the way GitHub Pages does: index.html
// for directories and 404.html for unknown paths. Used by the browser tests.
// Usage: node scripts/serve-site.mjs [port]
import { existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";

const OUT = resolve(".output/public");
const BASE = "/work-portfolio/";
const PORT = Number(process.argv[2] || 4327);
const TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".xml": "application/xml",
};

if (!existsSync(join(OUT, "index.html"))) {
  console.error(`${OUT} not found: run \`NUXT_APP_BASE_URL=${BASE} npm run generate\` first.`);
  process.exit(1);
}

const isFile = (path) => existsSync(path) && statSync(path).isFile();

function send(res, status, file) {
  const type = TYPES[extname(file)] || "application/octet-stream";
  res.writeHead(status, { "Content-Type": type });
  res.end(readFileSync(file));
}

createServer((req, res) => {
  const { pathname, search } = new URL(req.url, "http://localhost");
  if (pathname.startsWith(BASE)) {
    const path = join(OUT, decodeURIComponent(pathname.slice(BASE.length)));
    if (`${path}${sep}`.startsWith(`${OUT}${sep}`)) {
      if (isFile(path)) return send(res, 200, path);
      const index = join(path, "index.html");
      if (isFile(index)) {
        if (pathname.endsWith("/")) return send(res, 200, index);
        res.writeHead(301, { Location: `${pathname}/${search}` });
        return res.end();
      }
    }
  }
  send(res, 404, join(OUT, "404.html"));
}).listen(PORT, "127.0.0.1", () => {
  console.log(`Serving ${OUT} at http://127.0.0.1:${PORT}${BASE}`);
});
