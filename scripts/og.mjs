// Social preview cards (1200×630) for calculator pages: page title + a real screenshot of the calculator
// with its default inputs, so a Telegram/Facebook preview shows the same case the post talks about.
// Run locally after `node build.mjs` whenever a calculator's look or defaults change:
//   node scripts/og.mjs [slug ...]   → src/og/<slug>.png, then `node build.mjs` again.
// Needs Playwright (globally installed is fine). Defaults are what the page shows on open; meta.og.hash can
// set another state (same format as the share links), meta.og.title overrides the card title.
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { createRequire } from "node:module";
import { execSync } from "node:child_process";

const require = createRequire(import.meta.url);
let pw;
try { pw = require("playwright"); } catch { pw = require(path.join(execSync("npm root -g").toString().trim(), "playwright")); }

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const DOCS = path.join(ROOT, "docs");
const OUTDIR = path.join(ROOT, "src", "og");
fs.mkdirSync(OUTDIR, { recursive: true });

const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png" };
const server = http.createServer((req, res) => {
  let f = path.join(DOCS, decodeURIComponent(req.url.split(/[?#]/)[0]));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!f.startsWith(DOCS) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
}).listen(0);
const base = `http://localhost:${server.address().port}`;

const pages = fs.readdirSync(path.join(ROOT, "src", "pages")).filter((f) => f.endsWith(".html")).map((f) => {
  const raw = fs.readFileSync(path.join(ROOT, "src", "pages", f), "utf8");
  return { slug: f.replace(/\.html$/, ""), meta: JSON.parse(raw.match(/^<!--meta\s*([\s\S]*?)-->/)[1]) };
}).filter((p) => p.meta.card && (process.argv.length < 3 || process.argv.includes(p.slug)));

const font = (f) => `url(data:font/woff2;base64,${fs.readFileSync(path.join(DOCS, f)).toString("base64")}) format("woff2")`;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const browser = await pw.chromium.launch();
const page = await browser.newPage({ viewport: { width: 1100, height: 1000 }, deviceScaleFactor: 2, colorScheme: "light" });

for (const p of pages) {
  await page.goto(`${base}/${p.slug}/${p.meta.og?.hash ? "#" + p.meta.og.hash : ""}`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  const box = await page.evaluate(() => {
    window.scrollTo(0, 0);
    const r = document.querySelector(".calc-layout").getBoundingClientRect();
    return { x: r.x - 12, y: r.y + window.scrollY - 12, width: r.width + 24, height: 440 };
  });
  const shot = (await page.screenshot({ clip: box, fullPage: true })).toString("base64");
  const title = p.meta.og?.title || p.meta.card.title;

  const card = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await card.setContent(`<!doctype html><html><head><style>
    @font-face{font-family:U;src:${font("unbounded-cyrillic-wght-normal.woff2")};font-weight:100 900}
    @font-face{font-family:U;src:${font("unbounded-latin-wght-normal.woff2")};font-weight:100 900;unicode-range:U+0000-00FF}
    @font-face{font-family:G;src:${font("golos-text-cyrillic-wght-normal.woff2")};font-weight:400 900}
    @font-face{font-family:G;src:${font("golos-text-latin-wght-normal.woff2")};font-weight:400 900;unicode-range:U+0000-00FF}
    *{margin:0;box-sizing:border-box}
    body{width:1200px;height:630px;overflow:hidden;background:#dfe4ec;color:#172033;font-family:G,sans-serif;position:relative}
    header{position:absolute;left:52px;top:40px;right:52px;display:flex;align-items:center;gap:16px}
    .key{width:44px;height:44px;border-radius:10px;background:#ffc83d;display:grid;place-items:center;font:800 30px/1 U;box-shadow:inset 0 -4px 0 rgba(0,0,0,.12)}
    .brand{font:700 26px/1 U}
    .site{margin-left:auto;font-size:22px;color:#4a5570}
    h1{position:absolute;left:52px;right:52px;top:106px;font:700 40px/1.15 U;letter-spacing:-.01em}
    .shot{position:absolute;left:40px;right:40px;top:192px;height:470px;border-radius:18px;overflow:hidden;
      background:#eef1f5;box-shadow:0 2px 0 rgba(23,32,51,.08),0 18px 40px rgba(23,32,51,.18)}
    .shot img{display:block;width:100%}
  </style></head><body>
    <header><div class="key">=</div><div class="brand">Рахуй</div><div class="site">rahuy.com.ua</div></header>
    <h1>${esc(title)}</h1>
    <div class="shot"><img src="data:image/png;base64,${shot}"></div>
  </body></html>`);
  await card.evaluate(() => document.fonts.ready);
  const overflow = await card.evaluate(() => document.querySelector("h1").getBoundingClientRect().bottom);
  if (overflow > 186) console.warn(`${p.slug}: title wraps to two lines, set meta.og.title shorter`);
  await card.screenshot({ path: path.join(OUTDIR, p.slug + ".png") });
  await card.close();
  console.log(`src/og/${p.slug}.png`);
}
await browser.close();
server.close();
