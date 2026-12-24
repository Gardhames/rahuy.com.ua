// Russian version check: every page in src/ru/pages must calculate exactly like its Ukrainian original.
// For each translated page: open the uk and ru page with the same address (default, every preset chip, every
// known-answer case of scripts/test.mjs), compare the digits of every result element (ids r-*, .lcd .big), and check
// the ru page for JS errors, sideways scroll on a 390px phone, links to the Ukrainian site, leftover Ukrainian text
// (letters і ї є ґ outside lang="uk" quotes and links) and meta lengths.
//   node build.mjs && node scripts/ru-parity.mjs [slug …]
//   OUT=/tmp/x node build.mjs && DOCS=/tmp/x node scripts/ru-parity.mjs <slug>   (separate build folder)
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { ROOT, playwright, yearText } from "./lib.mjs";

const DOCS = process.env.DOCS ? path.resolve(process.env.DOCS) : path.join(ROOT, "docs");
const RU = path.join(ROOT, "src", "ru", "pages");
const only = process.argv.slice(2);
const slugs = fs.readdirSync(RU).filter((f) => f.endsWith(".html")).map((f) => f.replace(/\.html$/, "")).map((s) => (s === "index" ? "" : s))
  .filter((s) => !only.length || only.includes(s || "index"));

// known-answer cases from test.mjs (same hashes): [slug, hash]
const testSrc = fs.readFileSync(path.join(ROOT, "scripts", "test.mjs"), "utf8");
const CASES = [...testSrc.matchAll(/^\s*\["([a-z0-9-]+)", "([^"]*)",/gm)].map((m) => [m[1], m[2]]);

const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png" };
const server = http.createServer((req, res) => {
  let f = path.join(DOCS, decodeURIComponent(req.url.split(/[?#]/)[0]));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!f.startsWith(DOCS) || !fs.existsSync(f)) { res.writeHead(404); return res.end(""); }
  res.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, r));
const base = `http://localhost:${server.address().port}`;
const browser = await playwright().chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "block" });
await ctx.route((u) => !u.href.startsWith(base), (r) => r.fulfill({ status: 200, contentType: "text/javascript", body: "" }));
const page = await ctx.newPage();
let errs = [];
page.on("pageerror", (e) => errs.push(e.message));
page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
const fails = [], warns = [];

// the numbers of a text: digits, decimal commas between digits, and a minus right before a digit (not hyphens in words)
const digits = (s) => ((s || "").replace(/−/g, "-").match(/-?\d[\d\s\u00a0\u202f]*(?:,\d+)?/g) || []).map((x) => x.replace(/[\s\u00a0\u202f]/g, "")).join("|");
const snapshot = () => page.evaluate(() => {
  const o = {};
  document.querySelectorAll('[id^="r-"], .lcd .big').forEach((el, i) => {
    if (el.closest("[hidden]") || el.tagName === "UL" && el.id === "r-note") return;
    o[el.id || "big" + i] = el.textContent;
  });
  return o;
});
async function open(url) {
  errs = [];
  await page.goto("about:blank");
  await page.goto(base + url, { waitUntil: "load" });
  await page.waitForTimeout(250);
}
async function compare(slug, hash, label) {
  const p = slug ? slug + "/" : "";
  await open(`/${p}${hash ? "#" + hash : ""}`);
  const uk = await snapshot();
  await open(`/ru/${p}${hash ? "#" + hash : ""}`);
  const ru = await snapshot();
  if (errs.length) fails.push(`ru/${p} ${label}: JS errors: ${errs.join(" | ")}`);
  for (const [id, v] of Object.entries(uk)) {
    if (!(id in ru)) { fails.push(`ru/${p} ${label}: element #${id} missing`); continue; }
    if (digits(v) !== digits(ru[id])) fails.push(`ru/${p} ${label}: #${id} uk «${v.trim().slice(0, 80)}» ≠ ru «${ru[id].trim().slice(0, 80)}»`);
  }
}

for (const slug of slugs) {
  const p = slug ? slug + "/" : "";
  if (!fs.existsSync(path.join(DOCS, "ru", p, "index.html"))) { fails.push(`ru/${p}: not built`); continue; }
  await compare(slug, "", "default");
  // preset chips (data-p) on the uk page → same click on the ru page
  await open(`/${p}`);
  const chips = await page.$$eval("#presets .chip, .chips .chip[data-p]", (els) => els.map((e) => e.dataset.p).filter((x) => x != null));
  for (const c of [...new Set(chips)]) {
    const snap = async (u) => { await open(u); const b = await page.$(`.chip[data-p="${c}"]`); if (!b) return null; await b.click(); await page.waitForTimeout(150); return snapshot(); };
    const uk = await snap(`/${p}`), ru = await snap(`/ru/${p}`);
    if (!uk) continue;
    if (!ru) { fails.push(`ru/${p}: preset ${c} missing`); continue; }
    for (const [id, v] of Object.entries(uk)) if (digits(v) !== digits(ru[id] || "")) fails.push(`ru/${p} preset ${c}: #${id} uk «${v.trim().slice(0, 60)}» ≠ ru «${(ru[id] || "∅").trim().slice(0, 60)}»`);
  }
  for (const [s, h] of CASES.filter(([s]) => s === slug)) await compare(s, h, "#" + h);
  // page health and leftovers
  await open(`/ru/${p}`);
  const info = await page.evaluate(() => {
    const ov = document.documentElement.scrollWidth - innerWidth;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const left = [];
    for (let n; (n = walker.nextNode());) {
      const el = n.parentElement;
      if (!el || el.closest('script, style, [lang="uk"], a[href^="http"], .lang-switch, code')) continue;
      if (/[іїєґІЇЄҐ]/.test(n.textContent)) left.push(n.textContent.trim().slice(0, 90));
    }
    const attrs = [...document.querySelectorAll("[aria-label], [placeholder], [data-tip], [title]")].flatMap((e) =>
      ["aria-label", "placeholder", "data-tip", "title"].map((a) => e.getAttribute(a)).filter((v) => v && /[іїєґІЇЄҐ]/.test(v) && !e.closest('[lang="uk"], .lang-switch')));
    const ukLinks = [...document.querySelectorAll("main a[href]")].filter((a) => a.origin === location.origin && !a.pathname.startsWith("/ru/")).map((a) => a.getAttribute("href"));
    return { ov, left, attrs, title: document.title, desc: document.querySelector('meta[name="description"]')?.content || "", lang: document.documentElement.lang, ukLinks };
  });
  if (info.lang !== "ru") fails.push(`ru/${p}: <html lang> is ${info.lang}`);
  if (info.ov > 1) fails.push(`ru/${p}: sideways scroll ${info.ov}px at 390px`);
  if (errs.length) fails.push(`ru/${p}: JS errors: ${errs.join(" | ")}`);
  if (info.title.length > 60) warns.push(`ru/${p}: title ${info.title.length} chars`);
  if (info.desc.length > 155) warns.push(`ru/${p}: description ${info.desc.length} chars`);
  if (info.left.length) warns.push(`ru/${p}: Ukrainian letters in ${info.left.length} text node(s): ${info.left.slice(0, 8).map((x) => "«" + x + "»").join(", ")}`);
  if (info.attrs.length) warns.push(`ru/${p}: Ukrainian in attributes: ${info.attrs.slice(0, 6).map((x) => "«" + x.slice(0, 60) + "»").join(", ")}`);
  if (info.ukLinks.length) warns.push(`ru/${p}: links that leave /ru/: ${info.ukLinks.slice(0, 5).join(", ")}`);
  // home tile teaser = what the Russian page shows by default (same rule as test.mjs for the Ukrainian pages)
  const meta = JSON.parse(fs.readFileSync(path.join(RU, (slug || "index") + ".html"), "utf8").match(/^<!--meta\s*([\s\S]*?)-->/)[1]);
  if (meta.teaser) meta.teaser = yearText(meta.teaser);
  if (meta.teaser && meta.card) {
    const res = await page.evaluate(() => document.querySelector(".result")?.innerText || "");
    const want = (meta.teaser.split(/[:=]/).pop().match(/\d[\d\s\u00a0]*(,\d+)?/g) || []).map((n) => n.replace(/[\s\u00a0]/g, ""));
    const have = res.replace(/[\s\u00a0\u202f]/g, "");
    const miss = want.filter((n) => !have.includes(n));
    if (miss.length) fails.push(`ru/${p}: teaser «${meta.teaser}» does not match the default result (missing ${miss.join(", ")})`);
  }
  // text volume: the Russian page must not have more content than the Ukrainian one (law on the state language)
  const words = async (u) => { await open(u); return page.evaluate(() => (document.querySelector("main")?.innerText || "").split(/\s+/).filter(Boolean).length); };
  const wu = await words(`/${p}`), wr = await words(`/ru/${p}`);
  if (wr > wu * 1.12) warns.push(`ru/${p}: ${wr} words vs ${wu} in Ukrainian (+${Math.round((wr / wu - 1) * 100)}%): check nothing was added`);
}
await browser.close(); server.close();
for (const w of warns) console.log("warn: " + w);
if (fails.length) { console.log(fails.map((f) => "FAIL: " + f).join("\n")); process.exit(1); }
console.log(`OK: ${slugs.length} Russian page(s) calculate like the Ukrainian ones`);
