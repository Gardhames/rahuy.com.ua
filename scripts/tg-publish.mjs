// Publishes at most one due post from telegram/queue to the Telegram channel, then moves it to telegram/sent.
// Post file: <!--tg {"after": ISO date (optional), "requireUrl": url that must return 200 (optional)} --> + Telegram-HTML body.
import fs from "node:fs";
import path from "node:path";
import net from "node:net";

// Node's happy-eyeballs gives each address only 250 ms; Telegram over IPv4 from runners can be slower.
net.setDefaultAutoSelectFamilyAttemptTimeout?.(5000);

async function fetchRetry(url, opts, tries = 4) {
  for (let i = 1; ; i++) {
    try { return await fetch(url, { ...opts, signal: AbortSignal.timeout(30000) }); }
    catch (e) {
      if (i >= tries) throw e;
      console.log(`fetch failed (${e.cause?.code || e.message}), retry ${i}/${tries - 1}`);
      await new Promise((r) => setTimeout(r, 5000 * i));
    }
  }
}

const TOKEN = process.env.TOKEN;
const CHAT = process.env.CHAT || "@rahuy_calc";
const QUEUE = "telegram/queue";
const SENT = "telegram/sent";

if (!TOKEN) { console.error("TELEGRAM_BOT_TOKEN secret is missing"); process.exit(1); }

// Edits of already published posts: telegram/edit/<name>.html = <!--edit {"message_id": N} --> + full new body.
// Used e.g. to refresh a link preview (change the link URL so Telegram fetches a fresh card). Done → file removed.
const EDIT = "telegram/edit";
if (fs.existsSync(EDIT)) {
  for (const f of fs.readdirSync(EDIT).filter((f) => f.endsWith(".html"))) {
    const raw = fs.readFileSync(path.join(EDIT, f), "utf8");
    const m = raw.match(/^<!--edit\s*([\s\S]*?)-->\s*/);
    if (!m) { console.log(`${f}: no <!--edit--> header, skipped`); continue; }
    const meta = JSON.parse(m[1]);
    const res = await fetchRetry(`https://api.telegram.org/bot${TOKEN}/editMessageText`, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: CHAT, message_id: meta.message_id, text: raw.slice(m[0].length).trim(),
        parse_mode: "HTML", link_preview_options: { is_disabled: false } }),
    });
    const data = await res.json();
    if (!data.ok) console.error(`${f}: edit failed ${data.error_code}: ${data.description}`);
    else console.log(`${f}: message ${meta.message_id} edited`);
    fs.rmSync(path.join(EDIT, f));
  }
}

if (!fs.existsSync(QUEUE)) { console.log("queue empty"); process.exit(0); }
const files = fs.readdirSync(QUEUE).filter((f) => f.endsWith(".html")).sort();
for (const f of files) {
  const raw = fs.readFileSync(path.join(QUEUE, f), "utf8");
  const m = raw.match(/^<!--tg\s*([\s\S]*?)-->\s*/);
  const meta = m ? JSON.parse(m[1]) : {};
  const text = (m ? raw.slice(m[0].length) : raw).trim();

  if (meta.after && new Date(meta.after) > new Date()) { console.log(`${f}: not due yet`); continue; }
  if (meta.requireUrl) {
    try {
      const r = await fetch(meta.requireUrl, { redirect: "follow" });
      if (!r.ok) { console.log(`${f}: ${meta.requireUrl} returned ${r.status}, waiting`); continue; }
    } catch (e) { console.log(`${f}: ${meta.requireUrl} unreachable (${e.cause?.code || e.message}), waiting`); continue; }
  }

  // requireIndexable: the linked page must be released (not a draft with noindex) before the post goes out.
  if (meta.requireIndexable) {
    try {
      const html = await (await fetch(meta.requireIndexable, { redirect: "follow" })).text();
      if (/<meta name="robots" content="noindex/.test(html)) { console.log(`${f}: ${meta.requireIndexable} is still a draft, waiting`); continue; }
    } catch (e) { console.log(`${f}: ${meta.requireIndexable} unreachable, waiting`); continue; }
  }

  const res = await fetchRetry(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: CHAT, text, parse_mode: "HTML", link_preview_options: { is_disabled: false } }),
  });
  const data = await res.json();
  if (!data.ok) { console.error(`${f}: Telegram error ${data.error_code}: ${data.description}`); process.exit(1); }

  fs.writeFileSync(path.join(SENT, f), `<!--sent ${JSON.stringify({ message_id: data.result.message_id, at: new Date().toISOString() })} -->\n${text}\n`);
  fs.rmSync(path.join(QUEUE, f));
  console.log(`${f}: published as message ${data.result.message_id}`);
  break; // one post per run
}
