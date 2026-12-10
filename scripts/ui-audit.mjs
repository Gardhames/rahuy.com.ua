// Interface budget: does a change make pages heavier for the visitor?
// For every page on a phone (390×844) and a laptop (1280×800) it measures what a person sees on opening the page:
// tap targets on the first screen and in total, words on the first screen and on the whole page (collapsed blocks
// don't count, they are not shown), where the answer number is, page height. Compares with ops/ui-budget.json.
//   node build.mjs && node scripts/ui-audit.mjs   → table + what changed against the saved numbers
//   node scripts/ui-audit.mjs --save               → save the current numbers as the new reference
// Rule (CLAUDE.md): a new feature must not add tap targets or words to a calculator's first phone screen
// and must not push the answer down; put extras into collapsed blocks or below the result.
import fs from "node:fs";
import path from "node:path";
import { ROOT, playwright, serveDocs, readPages } from "./lib.mjs";

const FILE = path.join(ROOT, "ops", "ui-budget.json");
const VIEWS = { phone: { width: 390, height: 844 }, laptop: { width: 1280, height: 800 } };

function measure() {
  const H = innerHeight;
  const shown = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) return false;
    const cs = getComputedStyle(el);
    return cs.visibility !== "hidden" && Number(cs.opacity) > 0.05;
  };
  const targets = new Set();
  for (let el of document.querySelectorAll("a[href], button, input:not([type=hidden]), select, textarea, summary")) {
    if (el.closest("footer")) continue;
    if ((el.type === "radio" || el.type === "checkbox") && !shown(el)) el = el.closest("label") || el;
    if (shown(el)) targets.add(el);
  }
  const all = [...targets];
  let words = 0, firstWords = 0;
  const tw = document.createTreeWalker(document.querySelector("main") || document.body, NodeFilter.SHOW_TEXT);
  const rng = document.createRange();
  while (tw.nextNode()) {
    const n = tw.currentNode, t = n.textContent.trim();
    if (!t || n.parentElement.closest("script, style, template")) continue;
    rng.selectNodeContents(n);
    const r = rng.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const w = t.split(/\s+/).length;
    words += w;
    if (r.top < H && r.bottom > 0) firstWords += w;
  }
  const big = document.querySelector(".result .big");
  const bar = document.querySelector(".bar");
  const barOn = !!bar && getComputedStyle(bar).display !== "none" && Number(getComputedStyle(bar).opacity) > 0.05 && !bar.classList.contains("off");
  const answerY = big ? Math.round(big.getBoundingClientRect().top + scrollY) : null;
  return {
    first: all.filter((el) => el.getBoundingClientRect().top < H).length,
    total: all.length,
    firstWords, words,
    answerY,
    answerSeen: big ? (answerY < H - 40 || barOn) : null,
    height: document.documentElement.scrollHeight,
  };
}

const { server, base } = await serveDocs();
const browser = await playwright().chromium.launch();
const pages = readPages().filter((p) => !p.meta.draft);
const now = {};
for (const [view, vp] of Object.entries(VIEWS)) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, colorScheme: "light", serviceWorkers: "block" });
  const page = await ctx.newPage();
  for (const p of pages) {
    await page.goto(`${base}/${p.slug ? p.slug + "/" : ""}`, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(350);
    (now[p.slug || "/"] ??= {})[view] = await page.evaluate(measure);
  }
  await ctx.close();
}
await browser.close();
server.close();

const old = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")).pages : {};
const rows = [];
let worse = 0;
const d = (a, b) => (b == null || a == null ? "" : a === b ? "" : ` (${a > b ? "+" : ""}${a - b})`);
for (const [slug, v] of Object.entries(now)) {
  for (const view of Object.keys(VIEWS)) {
    const m = v[view], o = old[slug]?.[view];
    const flag = o && (m.first > o.first || m.firstWords > o.firstWords * 1.1 + 3 || (m.answerY ?? 0) > (o.answerY ?? 0) + 40 || (o.answerSeen && !m.answerSeen));
    if (flag) worse++;
    rows.push(`${flag ? "!" : " "} ${(slug + " ").padEnd(32)} ${view.padEnd(6)} first screen: ${m.first}${d(m.first, o?.first)} targets, ${m.firstWords}${d(m.firstWords, o?.firstWords)} words | page: ${m.total}${d(m.total, o?.total)} targets, ${m.words}${d(m.words, o?.words)} words, ${m.height}${d(m.height, o?.height)} px | answer at ${m.answerY ?? "-"}${d(m.answerY, o?.answerY)}${m.answerSeen === false ? " NOT SEEN" : ""}`);
  }
}
console.log(rows.join("\n"));
console.log(worse ? `\n${worse} first screen(s) got heavier — check before publishing (lines marked "!")` : "\nFirst screens: not heavier than the reference.");
if (process.argv.includes("--save")) {
  fs.writeFileSync(FILE, JSON.stringify({ saved: new Date().toISOString().slice(0, 10), pages: now }, null, 1) + "\n");
  console.log(`saved → ${path.relative(ROOT, FILE)}`);
}
