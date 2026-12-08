// Daily metrics collector (runs in GitHub Actions before Claude's daily shift).
// Writes ops/data/metrics-latest.json and appends a one-line summary to ops/data/metrics-history.jsonl.
// Each source is optional: missing secrets are skipped, errors are recorded, never fatal.
import fs from "node:fs";
import crypto from "node:crypto";
import net from "node:net";

net.setDefaultAutoSelectFamilyAttemptTimeout?.(5000);
const out = { generated_at: new Date().toISOString(), sources: {} };
const day = (offset) => new Date(Date.now() + offset * 864e5).toISOString().slice(0, 10);

async function j(url, opts = {}) {
  const r = await fetch(url, { ...opts, signal: AbortSignal.timeout(30000) });
  const text = await r.text();
  let data; try { data = JSON.parse(text); } catch { data = text; }
  if (!r.ok) throw new Error(`${r.status} ${typeof data === "string" ? data.slice(0, 300) : JSON.stringify(data).slice(0, 300)}`);
  return data;
}

// ---------- Google Search Console (service account, read-only) ----------
async function gsc() {
  const raw = process.env.GSC_SA_KEY;
  if (!raw) return { skipped: "GSC_SA_KEY secret not set" };
  const key = JSON.parse(raw);
  const now = Math.floor(Date.now() / 1000);
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const unsigned = `${b64({ alg: "RS256", typ: "JWT" })}.${b64({
    iss: key.client_email, scope: "https://www.googleapis.com/auth/webmasters.readonly",
    aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600,
  })}`;
  const sig = crypto.createSign("RSA-SHA256").update(unsigned).sign(key.private_key, "base64url");
  const tok = await j("https://oauth2.googleapis.com/token", {
    method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${unsigned}.${sig}` }),
  });
  const site = encodeURIComponent(process.env.GSC_SITE || "sc-domain:rahuy.com.ua");
  const q = (body) => j(`https://www.googleapis.com/webmasters/v3/sites/${site}/searchAnalytics/query`, {
    method: "POST", headers: { authorization: `Bearer ${tok.access_token}`, "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const range = { startDate: day(-30), endDate: day(-1) };
  const [byQueryPage, byDate, byPage] = await Promise.all([
    q({ ...range, dimensions: ["query", "page"], rowLimit: 1000 }),
    q({ ...range, dimensions: ["date"], rowLimit: 100 }),
    q({ ...range, dimensions: ["page"], rowLimit: 500 }),
  ]);
  // URL Inspection: is each sitemap URL crawled / indexed? (quota 2000/day, we use ~10)
  let index = [];
  try {
    const sm = await (await fetch("https://rahuy.com.ua/sitemap.xml", { signal: AbortSignal.timeout(30000) })).text();
    const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    for (const url of urls) {
      try {
        const call = () => j("https://searchconsole.googleapis.com/v1/urlInspection/index:inspect", {
          method: "POST", headers: { authorization: `Bearer ${tok.access_token}`, "content-type": "application/json" },
          body: JSON.stringify({ inspectionUrl: url, siteUrl: decodeURIComponent(site), languageCode: "uk" }),
        });
        // Google sometimes answers 500 INTERNAL for a single URL; one retry after a pause usually works.
        const r = await call().catch(async (e) => { if (!/^5\d\d/.test(String(e.message))) throw e; await new Promise((ok) => setTimeout(ok, 5000)); return call(); });
        const s = r.inspectionResult?.indexStatusResult || {};
        index.push({ url, verdict: s.verdict, coverage: s.coverageState, lastCrawl: s.lastCrawlTime || null,
          fetch: s.pageFetchState, canonical: s.googleCanonical || null, sitemaps: s.sitemap || [] });
      } catch (e) { index.push({ url, error: String(e.message || e).slice(0, 200) }); }
    }
  } catch (e) { index = [{ error: String(e.message || e).slice(0, 200) }]; }
  return { range, queries: byQueryPage.rows || [], daily: byDate.rows || [], pages: byPage.rows || [], index };
}

// ---------- Cloudflare Web Analytics (API token: Account Analytics Read) ----------
async function cloudflare() {
  const token = process.env.CF_API_TOKEN;
  if (!token) return { skipped: "CF_API_TOKEN secret not set" };
  const H = { authorization: `Bearer ${token}`, "content-type": "application/json" };
  const accounts = await j("https://api.cloudflare.com/client/v4/accounts", { headers: H });
  const accountTag = process.env.CF_ACCOUNT_ID || accounts.result?.[0]?.id;
  // Map beacon token -> siteTag via the RUM site list; if the token lacks that permission, fall back to the token itself.
  let site = process.env.CF_SITE_TAG ? { host: "rahuy.com.ua", site_tag: process.env.CF_SITE_TAG } : null;
  if (!site) try {
    const sites = await j(`https://api.cloudflare.com/client/v4/accounts/${accountTag}/rum/site_info/list`, { headers: H });
    site = (sites.result || []).find((s) => s.site_token === process.env.CF_SITE_TOKEN || s.host === "rahuy.com.ua") || sites.result?.[0];
  } catch (e) { console.log("rum site list unavailable:", String(e.message).slice(0, 120)); }
  if (!site) site = { host: "rahuy.com.ua", site_tag: process.env.CF_SITE_TOKEN };
  const query = `query($a:String!,$t:String!,$s:Date!,$e:Date!){viewer{accounts(filter:{accountTag:$a}){
    daily: rumPageloadEventsAdaptiveGroups(limit:60,filter:{siteTag:$t,date_geq:$s,date_leq:$e},orderBy:[date_ASC]){count sum{visits} dimensions{date}}
    pages: rumPageloadEventsAdaptiveGroups(limit:50,filter:{siteTag:$t,date_geq:$s,date_leq:$e},orderBy:[count_DESC]){count sum{visits} dimensions{requestPath}}
    refs: rumPageloadEventsAdaptiveGroups(limit:30,filter:{siteTag:$t,date_geq:$s,date_leq:$e},orderBy:[count_DESC]){count sum{visits} dimensions{refererHost}}
    countries: rumPageloadEventsAdaptiveGroups(limit:15,filter:{siteTag:$t,date_geq:$s,date_leq:$e},orderBy:[count_DESC]){count sum{visits} dimensions{countryName}}
    devices: rumPageloadEventsAdaptiveGroups(limit:5,filter:{siteTag:$t,date_geq:$s,date_leq:$e},orderBy:[count_DESC]){count sum{visits} dimensions{deviceType}}
  }}}`;
  const g = await j("https://api.cloudflare.com/client/v4/graphql", {
    method: "POST", headers: H,
    body: JSON.stringify({ query, variables: { a: accountTag, t: site.site_tag, s: day(-30), e: day(0) } }),
  });
  if (g.errors?.length) return { error: g.errors.map((e) => e.message).join("; ") };
  // Detail of the last 2 days: who exactly (hour, page, browser/OS, country, referrer) + sampling interval,
  // so we can tell the owner's own visits, our tests and crawlers apart from real users. Separate call: may fail alone.
  let recent;
  try {
    const rq = `query($a:String!,$t:String!,$s:Date!,$e:Date!){viewer{accounts(filter:{accountTag:$a}){
      rows: rumPageloadEventsAdaptiveGroups(limit:200,filter:{siteTag:$t,date_geq:$s,date_leq:$e},orderBy:[datetimeHour_ASC]){
        count sum{visits} avg{sampleInterval}
        dimensions{datetimeHour requestPath countryName deviceType userAgentBrowser userAgentOS refererHost}}
    }}}`;
    const r = await j("https://api.cloudflare.com/client/v4/graphql", {
      method: "POST", headers: H,
      body: JSON.stringify({ query: rq, variables: { a: accountTag, t: site.site_tag, s: day(-1), e: day(0) } }),
    });
    recent = r.errors?.length ? { error: r.errors.map((e) => e.message).join("; ") } : r.data.viewer.accounts[0].rows;
  } catch (e) { recent = { error: String(e.message).slice(0, 200) }; }
  return { site: site.host, ...g.data.viewer.accounts[0], recent };
}

// ---------- Telegram channel ----------
async function telegram() {
  const token = process.env.TG_TOKEN;
  if (!token) return { skipped: "TELEGRAM_BOT_TOKEN secret not set" };
  const r = await j(`https://api.telegram.org/bot${token}/getChatMemberCount?chat_id=${encodeURIComponent("@rahuy_calc")}`);
  return { subscribers: r.result };
}

for (const [name, fn] of Object.entries({ gsc, cloudflare, telegram })) {
  try { out.sources[name] = await fn(); }
  catch (e) { out.sources[name] = { error: String(e.message || e).slice(0, 500) }; }
  console.log(name, JSON.stringify(out.sources[name]).slice(0, 200));
}

fs.mkdirSync("ops/data", { recursive: true });
fs.writeFileSync("ops/data/metrics-latest.json", JSON.stringify(out, null, 1));
const s = out.sources;
const sum = (rows, f) => (rows || []).reduce((a, r) => a + (f(r) || 0), 0);
fs.appendFileSync("ops/data/metrics-history.jsonl", JSON.stringify({
  date: day(0),
  gsc_clicks_30d: s.gsc?.daily ? sum(s.gsc.daily, (r) => r.clicks) : null,
  gsc_impr_30d: s.gsc?.daily ? sum(s.gsc.daily, (r) => r.impressions) : null,
  gsc_queries: s.gsc?.queries ? s.gsc.queries.length : null,
  cf_visits_30d: s.cloudflare?.daily ? sum(s.cloudflare.daily, (r) => r.sum?.visits) : null,
  cf_pageviews_30d: s.cloudflare?.daily ? sum(s.cloudflare.daily, (r) => r.count) : null,
  tg_subscribers: s.telegram?.subscribers ?? null,
}) + "\n");
