// Shared helpers for local checks (test.mjs, ui-audit.mjs, og.mjs): a static server over docs/ that behaves
// like GitHub Pages (index.html for folders, 404.html with status 404), Playwright loading, page metas.
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { createRequire } from "node:module";
import { execSync } from "node:child_process";

export const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
export const DOCS = path.join(ROOT, "docs");

const require = createRequire(import.meta.url);
export function playwright() {
  try { return require("playwright"); } catch { return require(path.join(execSync("npm root -g").toString().trim(), "playwright")); }
}

const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2",
  ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json", ".webmanifest": "application/manifest+json",
  ".ics": "text/calendar", ".xml": "application/xml", ".txt": "text/plain" };

export function serveDocs() {
  const server = http.createServer((req, res) => {
    let f = path.join(DOCS, decodeURIComponent(req.url.split(/[?#]/)[0]));
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
    if (!f.startsWith(DOCS) || !fs.existsSync(f)) {
      const nf = path.join(DOCS, "404.html");
      res.writeHead(404, { "content-type": types[".html"] });
      return res.end(fs.existsSync(nf) ? fs.readFileSync(nf) : "");
    }
    res.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" });
    fs.createReadStream(f).pipe(res);
  });
  return new Promise((resolve) => server.listen(0, () => resolve({ server, base: `http://localhost:${server.address().port}` })));
}

// meta.teaser may be {"2026": "...", "2027": "..."} when the default result changes with the year (rates.json):
// the text for the latest year not after the current one (same clock as R.rates() in the page), else the first.
export function yearText(v, year = new Date().getFullYear()) {
  if (!v || typeof v !== "object") return v;
  const ks = Object.keys(v).sort();
  return v[ks.filter((k) => +k <= year).pop() || ks[0]];
}

export function readPages() {
  return fs.readdirSync(path.join(ROOT, "src", "pages")).filter((f) => f.endsWith(".html")).map((f) => {
    const raw = fs.readFileSync(path.join(ROOT, "src", "pages", f), "utf8");
    const slug = f.replace(/\.html$/, "");
    const meta = JSON.parse(raw.match(/^<!--meta\s*([\s\S]*?)-->/)[1]);
    if (meta.teaser) meta.teaser = yearText(meta.teaser);
    return { slug: slug === "index" ? "" : slug, meta };
  });
}

// "15 400,50 грн" → 15400.5 (Ukrainian formatting: spaces/NBSP as thousands, comma as decimal point).
export function num(s) {
  const m = String(s).replace(/[\s  ]/g, "").replace(",", ".").match(/-?\d+(\.\d+)?/);
  return m ? Number(m[0]) : NaN;
}
