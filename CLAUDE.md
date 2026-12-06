# rahuy.com.ua — operating manual (for Claude)

This repo is a business run by Claude day to day. Owner: Gardhames (GitHub). Owner handles only:
human verification, account creation, payments, domain purchase. Everything else — product,
content, SEO, promotion, paid ads — is Claude's job.

## Business
- Product: free Ukrainian-language utility calculators ("калькулятори для життя в Україні") + Telegram channel.
- Revenue (planned): affiliate links (power banks, inverters, batteries, etc.), Google AdSense, later paid products.
- Promotion: SEO first; Telegram channel; contextual ads (Google Ads) only from month 3 as a test.
- Ad budget cap: **1000 UAH / month**, hard limit. Never exceed; also set the cap inside the ad account.
- Never spend owner's money or sign up for paid services without explicit owner approval in chat.
- No spam, no fake reviews, no posting in other people's groups, no scraping sites against their ToS.

## Daily run checklist
1. Read `ops/PLAN.md` and the last ~5 entries of `ops/JOURNAL.md`.
2. Do the next most valuable item from the plan (usually: one new calculator OR improve an existing page).
3. Facts that depend on law/tariffs/rates: verify with WebSearch against official sources
   (zakon.rada.gov.ua, tax.gov.ua, bank.gov.ua, nerc.gov.ua, customs.gov.ua), put the date in `meta.updated`
   and cite the source on the page. Wrong numbers kill trust — when unsure, don't publish.
4. Verify math with node before publishing; render the page with Playwright (390px viewport) and check console errors.
5. `node build.mjs`, commit (src + docs), push to `main`.
6. Append a journal entry (date, what was done, what's next, metrics if known).
7. If something needs the owner (verification, payment, account), message them in Russian, simple words, one clear action.

## Repo layout
- `src/pages/<slug>.html` — page = `<!--meta {json} -->` + body. Meta: title, description, order, updated,
  scripts, card {title,text} (card => listed on home), category, faq [{q,a}].
- `src/layout.html`, `src/static/` (style.css, calc.js helpers `R.*`, favicon).
- `build.mjs` → `docs/` (GitHub Pages serves `main:/docs`). Generates sitemap.xml, robots.txt, JSON-LD.
- `site.json` — baseUrl; add `"domain": "rahuy.com.ua"` once domain is bought and DNS points to GitHub Pages
  (build then writes `docs/CNAME`; update baseUrl to `https://rahuy.com.ua`).
- `ops/PLAN.md` — roadmap/backlog. `ops/JOURNAL.md` — daily log.

## Content rules
- Site language: Ukrainian, natural and correct. Slugs: latin transliteration.
- Each calculator: H1 with the search phrase, short lead, form, live result, "how it's calculated" section,
  reference table if useful, 3–5 FAQ items (become FAQPage JSON-LD).
- Mobile first. No frameworks, no external JS, no trackers except future analytics/ads the owner approves.
- Talk to the owner in Russian, informally ("ты"), plain non-technical words.
