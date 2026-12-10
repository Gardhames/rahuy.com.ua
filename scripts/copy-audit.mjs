// Copy safety net: when texts are rewritten, no number may change by accident.
// For every page (all folded blocks opened) it takes the visible text, the tooltip texts, title and description,
// and counts every number in them. Compare with a saved snapshot to see which numbers disappeared or appeared.
//   node build.mjs && node scripts/copy-audit.mjs --save /tmp/copy-before.json   (before editing)
//   node build.mjs && node scripts/copy-audit.mjs /tmp/copy-before.json          (after: prints the differences)
// Also writes the plain text of each page to <snapshot>.d/<slug>.txt for reading.
import fs from "node:fs";
import path from "node:path";
import { playwright, serveDocs, readPages } from "./lib.mjs";

const args = process.argv.slice(2);
const save = args.includes("--save");
const file = args.find((a) => !a.startsWith("--")) || "/tmp/copy-before.json";

const { server, base } = await serveDocs();
const browser = await playwright().chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, serviceWorkers: "block" });
await ctx.route((u) => !u.href.startsWith(base), (r) => r.fulfill({ status: 200, contentType: "text/javascript", body: "" }));
const page = await ctx.newPage();
const out = {};
for (const p of readPages()) {
  await page.goto(`${base}/${p.slug ? p.slug + "/" : ""}`, { waitUntil: "load" });
  await page.waitForTimeout(250);
  const t = await page.evaluate(() => {
    document.querySelectorAll("details").forEach((d) => { d.open = true; });
    const tips = [...document.querySelectorAll("[data-tip]")].map((e) => e.dataset.tip);
    return { title: document.title, desc: document.querySelector('meta[name="description"]')?.content || "",
      text: document.querySelector("main").innerText, tips };
  });
  const all = [t.title, t.desc, t.text, ...t.tips].join("\n");
  const nums = {};
  for (const m of all.matchAll(/\d[\d   ]*(?:[.,]\d+)?/g)) {
    const n = m[0].replace(/[\s  ]+$/g, "").replace(/[\s  ]/g, "");
    nums[n] = (nums[n] || 0) + 1;
  }
  const words = t.text.split(/\s+/).filter(Boolean).length;
  out[p.slug || "index"] = { nums, words, tips: t.tips.length };
  const dir = file + ".d";
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, (p.slug || "index") + ".txt"), `${t.title}\n${t.desc}\n\n${t.text}\n\n--- tips ---\n${t.tips.join("\n")}\n`);
}
await browser.close();
server.close();

if (save) {
  fs.writeFileSync(file, JSON.stringify(out));
  console.log(`saved ${Object.keys(out).length} pages → ${file}`);
} else {
  const old = JSON.parse(fs.readFileSync(file, "utf8"));
  for (const [slug, v] of Object.entries(out)) {
    const o = old[slug];
    if (!o) { console.log(`${slug}: new page`); continue; }
    const gone = [], added = [];
    for (const [n, c] of Object.entries(o.nums)) if ((v.nums[n] || 0) < c) gone.push(c - (v.nums[n] || 0) > 1 ? `${n}×${c - (v.nums[n] || 0)}` : n);
    for (const [n, c] of Object.entries(v.nums)) if ((o.nums[n] || 0) < c) added.push(c - (o.nums[n] || 0) > 1 ? `${n}×${c - (o.nums[n] || 0)}` : n);
    console.log(`${slug}: words ${o.words} → ${v.words}, tips ${o.tips} → ${v.tips}` +
      (gone.length ? `\n   gone:  ${gone.join("  ")}` : "") + (added.length ? `\n   added: ${added.join("  ")}` : ""));
  }
}
