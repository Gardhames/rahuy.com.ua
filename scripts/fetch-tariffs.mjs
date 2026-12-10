// Fetch live tariff data from open official sources -> src/data/live.json (merged by build.mjs).
//  1. OREE (АТ «Оператор ринку»): day-ahead market (РДН) weighted average price per day, last 30 days.
//  2. data.gov.ua (КМДА open data, CKAN): Kyivvodokanal water/sewerage tariffs (population / non-population).
// Each source is independent: on failure the previous value is kept and the error recorded. No dependencies.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.dirname(path.dirname(new URL(import.meta.url).pathname));
const OUT = path.join(ROOT, "src", "data", "live.json");
const prev = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : {};
const live = { ...prev, checked: new Date().toISOString(), errors: {} };

async function fetchRetry(url, opts = {}, tries = 3) {
  let last;
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { ...opts, signal: AbortSignal.timeout(20000) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return r;
    } catch (e) { last = e; await new Promise((ok) => setTimeout(ok, 1500 * (i + 1))); }
  }
  throw last;
}

const ddmmyyyy = (d) => `${String(d.getUTCDate()).padStart(2, "0")}.${String(d.getUTCMonth() + 1).padStart(2, "0")}.${d.getUTCFullYear()}`;

// 1. OREE DAM daily weighted average (грн/МВт·год, без ПДВ)
try {
  const days = [];
  const today = new Date();
  for (let k = 0; k <= 30; k++) {
    const d = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() + 1 - k));
    const r = await fetchRetry("https://www.oree.com.ua/index.php/PXS/get_pxs_res", {
      method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: "day=" + ddmmyyyy(d),
    });
    const html = new TextDecoder("windows-1251").decode(await r.arrayBuffer()).replace(/<[^>]*>/g, " ");
    const m = html.match(/(\d{2}\.\d{2}\.\d{4})\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/);
    if (m && m[1] === ddmmyyyy(d)) days.push({ date: d.toISOString().slice(0, 10), price: Number(m[6]), volume: Number(m[2]) });
  }
  if (days.length < 5) throw new Error(`only ${days.length} days parsed`);
  days.sort((a, b) => a.date.localeCompare(b.date));
  const last30 = days.slice(-30);
  const wavg = last30.reduce((s, x) => s + x.price * x.volume, 0) / last30.reduce((s, x) => s + x.volume, 0);
  live.dam = {
    source: "https://www.oree.com.ua/index.php/pricectr",
    days: last30.map(({ date, price }) => ({ date, price })),
    last: last30[last30.length - 1],
    avg30: Math.round(wavg * 100) / 100,
  };
} catch (e) { live.errors.dam = String(e.message || e); }

// 2. Kyiv water (КМДА open data)
try {
  const pkg = await (await fetchRetry("https://data.gov.ua/api/3/action/package_show?id=ee463c9b-d854-45d4-b1c0-ebeb2ccb6997")).json();
  const res = pkg.result.resources.find((r) => /csv/i.test(r.format) || /\.csv$/i.test(r.url));
  if (!res) throw new Error("no CSV resource");
  const csv = await (await fetchRetry(res.url)).text();
  const rows = parseCsv(csv);
  const head = rows.shift();
  const col = (n) => head.indexOf(n);
  const today = new Date().toISOString().slice(0, 10);
  const pick = [];
  for (const r of rows) {
    if (!/Київводоканал/.test(r[col("providerName")])) continue;
    const type = r[col("type")], who = r[col("consumerType")];
    const service = /водопостачання/.test(type) ? "w" : /водовідведення/.test(type) ? "s" : null;
    const cat = /\(населення\)/.test(who) ? "hh" : /крім населення/.test(who) ? "biz" : null;
    if (!service || !cat) continue;
    const from = r[col("validFrom")], to = r[col("validThrough")];
    pick.push({ service, cat, price: Number(r[col("unitAmountValue")]), from, to: to === "null" ? null : to,
      act: `${r[col("legalActType")]} № ${r[col("legalActNumber")]} від ${r[col("legalActIssued")].split("-").reverse().join(".")}`,
      url: r[col("legalActUrl")], status: r[col("status")] });
  }
  // Group by period (from) -> {hh:[w,s], biz:[w,s]}
  const periods = {};
  for (const p of pick) {
    const k = p.from;
    periods[k] ??= { from: p.from, to: p.to, act: p.act, actUrl: p.url, hh: [null, null], biz: [null, null] };
    periods[k][p.cat][p.service === "w" ? 0 : 1] = p.price;
  }
  const list = Object.values(periods).filter((x) => x.hh[0] && x.hh[1]).sort((a, b) => a.from.localeCompare(b.from));
  if (!list.length) throw new Error("no Kyivvodokanal rows");
  live.kyivWater = { source: res.url, dataset: "https://data.gov.ua/dataset/ee463c9b-d854-45d4-b1c0-ebeb2ccb6997",
    periods: list.filter((x) => !x.to || x.to >= today || x === list[list.length - 1]) };
} catch (e) { live.errors.kyivWater = String(e.message || e); }

function parseCsv(text) {
  const out = []; let row = [], cur = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(cur); cur = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(cur); out.push(row); row = []; cur = ""; }
    else cur += c;
  }
  if (cur || row.length) { row.push(cur); out.push(row); }
  return out;
}

if (!Object.keys(live.errors).length) delete live.errors;
fs.writeFileSync(OUT, JSON.stringify(live, null, 1) + "\n");
console.log("live.json:", live.dam ? `DAM avg30 ${live.dam.avg30}, last ${live.dam.last.date} ${live.dam.last.price}` : "DAM -",
  "|", live.kyivWater ? `Kyiv water periods ${live.kyivWater.periods.length}` : "Kyiv -", live.errors ? JSON.stringify(live.errors) : "");
