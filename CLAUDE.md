# rahuy.com.ua — operating manual (for Claude)

This repo is a business run by Claude day to day. Owner: Gardhames (GitHub). Owner handles only:
human verification, account creation, payments, domain purchase.
Business email: rahuy.com.ua@gmail.com (owner's account; Search Console is on it). Search Console: domain property rahuy.com.ua. Everything else — product,
content, SEO, promotion, paid ads — is Claude's job.

## Business
- Product: free Ukrainian-language utility calculators ("калькулятори для життя в Україні") + Telegram channel @rahuy_calc (https://t.me/rahuy_calc).
- Revenue (planned): affiliate links (power banks, inverters, batteries, etc.), Google AdSense, later paid products.
- Promotion: SEO first; Telegram channel; contextual ads (Google Ads) only from month 3 as a test.
- Ad budget cap: **1000 UAH / month**, hard limit. Never exceed; also set the cap inside the ad account.
- Never spend owner's money or sign up for paid services without explicit owner approval in chat.
- No spam, no fake reviews, no posting in other people's groups, no scraping sites against their ToS.

## Daily run checklist
1. Read `ops/PLAN.md`, the last ~5 entries of `ops/JOURNAL.md` and `ops/research/` (status of each file).
   **Statistics are not our job any more (owner, 2026-12-16): Claude Duet handles them.** Don't dispatch or fix the
   metrics collector, don't analyse traffic, don't put metrics in the report. .github/workflows/metrics.yml keeps running
   (others may use its data). The only use left: the Search Console query list in `ops/data/metrics-latest.json`
   (as it is, no dispatch) may be read as input for keyword decisions in step 1a. The time saved goes to step 2a.
1a. **Search-demand audit of ALL existing pages (owner's standing request, every run):** for each page in
   `ops/keywords.json`, fetch Google autocomplete for its seeds; compare with the registry; append what changed
   to `ops/keywords-log.md` (date, page, new/vanished phrasings). Re-read each page's title/H1/description/card
   title/h2s against current phrasing. Once Search Console data is available, use real queries/impressions/CTR too.
   Change a title/H1 only with evidence (phrase vanished or a new phrasing showing up on ≥2 checks a week apart,
   or SC data) and not within `cooldown_days` of the last change — frequent retitling resets Google's
   understanding of the page. Smaller fixes (adding a phrasing to an h2/FAQ/lead) are fine any day.
   Update `last_check` / `last_title_change` in the registry. Add every new page to the registry when published.
2. Do the next most valuable item from the plan (usually: one new calculator OR improve an existing page).
2a. **Extra research for articles and calculators (owner, 2026-12-16; replaces the time spent on statistics), every run:**
   take 1–2 items next in line (backlog in ops/KNOWLEDGE.md / PLAN.md, or a new idea from autocomplete) and prepare them
   so a later run can build them fast and right. One file per item: `ops/research/<slug>.md` with a status line at the top
   (`status: idea | researching | ready | built`, date). Content: (1) search intent: full autocomplete cluster
   (head phrase, colloquial forms, sub-intents) → proposed title/H1/description/h2/FAQ; (2) who ranks in the top 5 and what
   they lack (our angle); (3) every figure/formula with its official or primary source (zakon.rada.gov.ua, tax.gov.ua,
   bank.gov.ua, nerc.gov.ua, makers' spec sheets…), link + date checked, and what is still unverified; (4) inputs,
   defaults, edge cases, what-ifs, table ideas; (5) 2–4 worked examples with the arithmetic done in node (future test cases);
   (6) a Telegram post idea. Articles count too: an informational query where a short guide with numbers + a link to a
   calculator answers better than the current results (e.g. «чи вигідний двозонний лічильник»); same people-first rules,
   no thin or near-duplicate pages. When building a page, start from its research file and set it to `built`.
   Research for an existing page (new sub-intent, missing data such as hot water tariffs) goes to `ops/research/<slug>.md` too.
3. Facts that depend on law/tariffs/rates: verify with WebSearch against official sources
   (zakon.rada.gov.ua, tax.gov.ua, bank.gov.ua, nerc.gov.ua, customs.gov.ua), put the date in `meta.updated`
   and cite the source on the page. Wrong numbers kill trust — when unsure, don't publish.
4. Verify math with node before publishing; render the page with Playwright (390px viewport) and check console errors.
   Before every push: `node build.mjs && node scripts/test.mjs && node scripts/ru-parity.mjs` must say OK (known answers per calculator, worked out by hand,
   + no JS errors / no sideways scroll / teasers match defaults / 404 / menu). New calculator → add 2–4 cases with the
   arithmetic in a comment. A case changes only together with the page, for a stated reason (law, tariff).
   The daily tariffs workflow runs the same tests and commits nothing if they fail: check `gh run list -w tariffs.yml -L 2`.
   Interface budget: `node scripts/ui-audit.mjs` compares each page's first phone screen (tap targets, words, where the
   answer is) with ops/ui-budget.json. A new feature must not make a calculator's first screen heavier or push the answer
   down: extras go into collapsed `<details>` or below the result. Lines marked "!" = fix before pushing; after an
   intended change, `--save` the new reference.
5. `node build.mjs`, commit (src + docs), push to `main`.
5a. Telegram: keep 3–5 posts/week in `telegram/queue/` with `after` dates spread over the coming days
   (evenings ~18:30 Kyiv work well). Every new calculator gets its own post. Never let the queue run empty.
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

## SEO rules (Google Search Essentials, people-first content)
- One page = one real search intent. Before a new page, check how Ukrainians actually phrase the query
  (web search, competitors' titles) and put that phrase in title (≤60 chars), H1 and description (≤155 chars).
- Keyword research method: WebFetch Google autocomplete
  `https://suggestqueries.google.com/complete/search?client=firefox&hl=uk&gl=ua&q=<seed>` for several seeds
  (калькулятор X, скільки/на скільки X, розрахунок X), + WebSearch to see who ranks. Use the most frequent
  phrasing in title/H1/description, card title (anchor text), h2s and FAQ questions. Colloquial forms count
  (e.g. «акумулятор на 100 ампер»).
- No thin or near-duplicate pages, no mass-generated variants (Google treats it as scaled content abuse).
  A page goes live only if it answers the question better than the current top results.
- Trust (E-E-A-T): cite official sources with links and a date on every page with legal/tariff/rate numbers;
  keep /pro-sait/ with contacts; explain the formula on the page.
- Every calculator links to 2–3 related calculators (internal linking); home lists all.
- Mobile UX: the result must be visible without long scrolling (sticky/near the inputs).
- Speed: no frameworks, no heavy images, no layout shift.
- FAQ blocks only when useful for readers: Google no longer shows FAQ rich results (deprecated May 2026).
- Once Search Console is connected: weekly check queries/impressions; improve pages with impressions but low CTR
  (title/description) and pages ranking 8–20 (content depth).

## Telegram channel (@rahuy_calc)
- To post: add `telegram/queue/YYYY-MM-DD-NN-slug.html` = `<!--tg {"after": ISO-date?, "requireUrl": url?} -->` + body
  in Telegram HTML (<b>, <i>, <a href>, plain newlines). Push to main → GitHub Action publishes ONE due post per run
  (also by cron at :07/:37 every hour; GitHub often skips scheduled runs, so a due post may be late; dispatch telegram.yml manually if needed) and moves it to `telegram/sent/`. Token: repo secret TELEGRAM_BOT_TOKEN (owner set it).
- Cadence: 3–5 posts/week, each useful on its own (a worked example, a tip) + link to a calculator. Ukrainian. No clickbait.

## Design system (keep consistent)
- Idea: pocket calculator. Paper #eef1f5, ink #172033, cobalt #2347d1 for actions, yellow "=" key #ffc83d
  (brand mark only), answer on an LCD panel (.lcd, #d3dbc2). Fonts self-hosted: Unbounded (headings, big numbers),
  Golos Text (body). Dark mode via prefers-color-scheme tokens in style.css.
- Calculator page skeleton: `.calc-layout` > `form#calc.panel` (groups with h3) + `aside` > `.result.lcd`
  (`.label`, `.big`, `.sub`, `dl`) + `.notes#r-note` (`.note` warning / `.note.info`). Inputs: `.unit` wrapper with suffix.
- calc.js `R.bind(form, fn)` auto-adds: URL-hash state (shareable links), share button, mobile sticky answer bar.
- meta.icon picks an icon from ICONS in build.mjs (add new icons there). Related calculators are appended automatically.
- Social previews: each calculator has its own card = title + real screenshot of the calculator (`node scripts/og.mjs <slug>` after
  `node build.mjs`, writes src/og/<slug>.png, then build again). Run it for every new calculator and when defaults/look change;
  set the page defaults (or meta.og.hash) to the case the Telegram post talks about. og.png = shared card for home/other pages.
- Telegram caches a link preview per URL: links in posts use `?utm_source=telegram`. To fix an already sent post, put the full new
  body in `telegram/edit/<name>.html` with `<!--edit {"message_id": N} -->` (ids are in telegram/sent) — push only after Pages deployed.

## Site structure «Рахуй 2» (2026-12-10, research in ops/redesign/RESEARCH.md)
- Three situations are the spine: meta.task = "light" (Коли вимикають світло) | "money" (Гроші й податки) | "home" (Дім і
  комуналка). They drive home sections, the header menu, breadcrumbs and the related lists. Every new page MUST set meta.task.
- Journeys (build.mjs JOURNEYS): ordered steps across calculators; light = інвертор → акумулятор → роутер. Crumbs show
  «крок N з 3», «Далі» links the other steps. Add new outage tools to the journey only if they are a real step.
- meta.next [{slug, why}]: 1–2 next steps shown under the result («Далі»), "why" = the reason in the user's words.
- meta.teaser: real default result shown on the home tile (e.g. «20 000 грн нараховано: 15 400 грн на руки»). Update it
  whenever the page defaults or the law change. meta.keywords: synonyms for the menu/home filter. meta.menu: text for
  non-calculator pages that should appear in menu/home (e.g. tariffs).
- Header menu «Калькулятори» (details, works without JS) + type-to-filter + «Ви рахували» (recent results, localStorage
  only) — site.js on every page; calc.js R.remember() saves after the user changes something.
- Byline under H1 «Перевірено й оновлено <дата> · як рахуємо і джерела» is automatic from meta.updated (links #yak-rakhuiemo
  or #dzherela) — keep those ids on the "how we calculate"/sources sections.
- Mobile: ONE sticky element — the compact answer strip under the header (calc.js), never a bottom bar (keyboard covers it).
- Info tips (.tip) only for supplemental explanations of jargon; never hide something needed to use the calculator.
  Field explanations live in a tip «i» next to the label, not in visible .hint lines (owner 2026-12-10: less text on screen);
  a visible hint stays only where it is part of the answer (e.g. the source line under an auto-filled price). Text people
  search for (explanations, tables, FAQ) never goes into tips: Google may ignore data-tip text.
- Copy: skills rahuy-copywriter + copywriting + copy-editing (mode B: keep the voice, cut filler, numbers first). Keep
  titles, H1, URLs, H2s and FAQ questions unless ops/keywords.json says otherwise. Before/after any rewrite:
  `node scripts/copy-audit.mjs --save /tmp/before.json` … edit … `node scripts/copy-audit.mjs /tmp/before.json`: every
  number that disappears or appears must be intended (a fix or a new verified fact).
- Money results show a breakdown bar R.split(id, [{l, v}]) (where the money goes; legend in words). Use it on any
  new money calculator: place <div class="split" id="r-split" hidden></div> after .ctx.
- money/home calculators get the Telegram "напишемо, коли варто перерахувати" line automatically; FOP has .ics reminders.
- Prototypes of the three explored directions + the research summary for the owner: /redesign/ (noindex, robots Disallow).
- Extras live below the answer or collapsed (interface budget): what-if «Для порівняння», `details.whatif` blocks
  («Чи встигне зарядитись між відключеннями», «Порівняти з іншою пропозицією»). Inputs outside the form use `form="calc"`
  (R.fields = form.elements: they are in the share link and trigger the calc). Saved lists go into a hidden field (#cmp).
- Under the result: one row «Поділитися» / «Зберегти PDF» (window.print). Print = a one-page A4 report built by R.report
  (section.print-report under H1): date line, the result card, notes and payment dates, «Що враховано» (label → value from
  the form: chosen options, devices that are on, numbers with units; two columns), short link with only non-default
  fields, disclaimer. @page margin 0 hides the browser's URL/date lines. Check new calculators with page.pdf (1 page).
- Journey hand-off: R.handoff(slug, hash) rewrites the «Далі» links to carry devices (inverter ⇄ battery, mapping tables in
  each page: fridge = compressor power for the inverter, average power for the battery); R.arrival + a `.note.info` on arrival.
- «Як рахуємо» diagrams: R.chain(id, rows, note) waterfall (whole → losses → what is left), live from the same calc.
- Year rates: src/data/rates.json (МЗП, ПМ on 1 January, inForce, law, note) → docs/rates.js (window.RATES; every derived
  figure computed in build.mjs loadRates). Salary/FOP: R.rates("year") (hidden #year, link #year=2027), R.otherYear() for
  the what-if; payments for periods of another year use that year's rates («≈» until inForce). {{rates:compare}} /
  {{rates:status}} render the year table. To switch years: only rates.json (see ops/PLAN.md «2027 switch»).
- Offline: src/sw.js is a template (build fills the cache version + precache list: home, the light journey, offline.html,
  css/js/fonts). Pages network-first (3,5 s, then the saved copy), versioned files cache-first. manifest.webmanifest +
  icons in src/static. Keep sw paths absolute. scripts/test.mjs checks that the battery calc counts offline.
- 404.html and offline.html are generated by build.mjs (absolute links, noindex).
- Fonts: two subset files (src/static/unbounded.woff2, golos-text.woff2) made by `python3 fonts/subset.py` (character
  list + weights 500–700 / 400–700 inside). A new symbol on the site → check it is in UNICODES there, else rerun.
  Don't use other font weights in CSS without widening the range in subset.py.
- Long device lists use R.devices(box, names): only devices in use are shown + «Ще техніка: …» (call rows.show() in
  calc, rows.collapse() after R.bind, presets and table cases). Scrollable tables get tabindex/role/aria-label from
  build (tableRegions); the phone answer strip is pre-rendered by build on calculator pages (no layout shift).
- Knowledge for daily runs (demand map, 2027 calendar, competitors, data sources): ops/KNOWLEDGE.md. Audit with
  measurements and how to repeat them: ops/AUDIT-2026-12-10.md.
- Number fields are `type="text"` + `inputmode="decimal|numeric"` (never type="number": it drops «12,5» typed with a comma).
  Every one needs sensible `min` and `max` (+ `step="1"` for counts). R.num parses comma/spaces and keeps the value
  within min/max; R.check shows the message under the field («Не більше 500 Вт, рахуємо з 500»; too small / whole
  number / empty on leaving the field). Cross-field problems: R.mark(el, msg, true) from the page. maxlength 15 is auto.

## Russian version /ru/ (owner 2026-12-16: «локализация всего сайта на русский + видная кнопка»)
- src/ru/pages/<slug>.html = full Russian translation of src/pages/<slug>.html (same ids, fields, scripts, numbers);
  build.mjs builds it to /ru/<slug>/ with lang="ru", hreflang uk/ru/x-default and the UA | RU switch in the header
  (site.js carries the calculation hash over). Builder texts: L.ru in build.mjs; shared JS: R.t(uk, ru) / R.ru in calc.js.
- Language law (ст. 27 Закону № 2704-VIII): Ukrainian is the default (no redirect by browser language, x-default = uk)
  and the Russian page never has MORE content than the Ukrainian one. Official names (laws, companies, decisions)
  stay Ukrainian, marked lang="uk". Amount in words for invoices stays Ukrainian.
- EVERY change to a Ukrainian page (text, numbers, FAQ, teaser, changelog, scripts) is made in the Russian page in the
  same commit; a new page gets its Russian translation before release. Data with words shown to people needs a Russian
  field too (rates.json note_ru, tariffs.json fuel sourceRu, CITY_RU in build.mjs for water cities).
- Before every push also: `node scripts/ru-parity.mjs` must say OK (same results as the Ukrainian page on defaults,
  presets and every test.mjs case; JS errors; 390 px; leftover Ukrainian letters; teasers; text volume).
  The tariffs workflow runs it too. Russian search phrasing: autocomplete with hl=ru&gl=ua.

## Security (checked 2026-12-16)
- Content-Security-Policy meta in layout (self + inline, Cloudflare beacon, bank.gov.ua for NBU rates). A new outside
  request (API, script) must be added there or it is blocked. No inline event handlers other than onsubmit="return false".
- Never put text from the address (#hash), localStorage or the form into innerHTML without esc(); the recent list keeps
  only plain site paths. Number fields: letters are stopped at the key, a paste keeps one number (calc.js bind).
- GitHub Pages can't send HSTS / frame-ancestors / nosniff headers: add them as headers after the move to Cloudflare Pages.

## Human quality & retention rules (research 2026-12-06: NN/g, Stanford credibility, AI-tell studies)
- First 10 seconds decide stay/leave: H1 + one-sentence lead + a working answer visible at once (prefilled defaults,
  sticky answer bar on mobile). Home hero is a live mini-calculator.
- Calculators: essential inputs first, advanced ones in `<details class="group more">`; preset chips (`.chip`) for
  common scenarios; steppers for counts; result gets a plain-language context line (`.ctx`, e.g. «вистачить на 2
  відключення по 4 години»); reset + «Бачите помилку?» mailto are auto-added by calc.js. Groups = fieldset/legend
  (keep heading order H1→H2, no stray h3).
- Reference tables are generated from the same formula and are clickable (open the case in the calculator).
  Every table: `<div class="panel table-panel scroll"><table class="data">`, first row = `<th>` headers. CSS keeps the
  first column (labels) and the header row in view while scrolling; keep row labels short (≈2 lines on a phone).
- Trust: «Перевірено й оновлено <date>» + «Що змінилося» from meta.changelog (add an entry on every real change);
  sources with links; contacts on /pro-sait/. Home shows «Останні зміни на сайті».
- Copy must not read as AI: em dash only for real asides (max ~1 per paragraph; prefer period/colon/comma); no
  «не просто X, а Y», no triads by reflex, no buzzwords («ефективний», «зручний», «інноваційний»), no emoji bullets,
  no hedging filler. Concrete numbers and plain verbs. Read it aloud: would a person say it?
- No AI-generated images or illustrations (strongest AI tell; owner confirmed 2026-12-06). Use hand-made SVG icons/diagrams or nothing.
- Support both directions of use (NN/g: users work forward and backward): e.g. «скільки ємності треба на N год».
  Users start with rough numbers, so presets + defaults matter more than precision fields.
- Keep body text short and scannable (NN/g: people read ~20–28% of words): one idea per paragraph, tables for numbers.
- On calculator pages everything under the calculator folds (build.mjs foldSections, owner 2026-12-10: «никто не листает
  всю простыню»): each H2 section becomes a closed `details.sec` with the H2 as its title, so the H2 must say what is
  inside (a question or a clear topic). FAQ uses the same «+». «Інші калькулятори» is one names-only list. Links to a
  section id open it (site.js) without touching the calculator's address.
- Reference sites studied: Omni Calculator, Calculator.net, CalculatorSoup (worked examples + shareable answer links,
  embeddable widget), Bankrate (jump menu, what-if, next steps), Wise (headline result line), Minfin power calc
  (competitor: cluttered, efficiency not built in), EcoFlow runtime guide (duty cycle, idle drain, «wrong shortcut»).
- Don't hide that AI helps (keep the honest note on /pro-sait/), just don't produce slop.

## Content rules
- Site language: Ukrainian, natural and correct. Slugs: latin transliteration.
- Each calculator: H1 with the search phrase, short lead, form, live result, "how it's calculated" section,
  reference table if useful, 3–5 FAQ items (become FAQPage JSON-LD).
- Mobile first. No frameworks, no external JS, only approved tracker: Cloudflare Web Analytics (cookieless, owner's Cloudflare account,
  token in layout). Other trackers/ads only with owner approval.
- Talk to the owner in Russian, informally ("ты"), plain non-technical words.
