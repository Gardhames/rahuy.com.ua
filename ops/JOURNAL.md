# Journal

## 2026-12-06
- Business chosen with owner: utility calculators site + Telegram channel. Ad budget cap 1000 UAH/month from month 3.
- Built static site generator, layout, styles; 2 calculators: battery+inverter runtime, credit/installment real APR.
- Math checked: 30 000 UAH / 12 mo / 0% + 2.5% monthly fee → real APR ≈ 65.5%; 100 Ah AGM @ 38 W → ≈11.3 h.
- Next: owner enables Pages; then FOP tax calculator (needs 2026 figures verified).
- Domain rahuy.com.ua bought by owner at NIC.ua (712.79 UAH/yr, 2026-12-06). DNS: 4×A → GitHub Pages, www CNAME → gardhames.github.io.
  Switched baseUrl + docs/CNAME. At 17:55 the .com.ua registry still returned NXDOMAIN (fresh registration) — wait for propagation.
- Telegram channel created by owner: @rahuy_calc (public). Linked in site footer. Bot + TELEGRAM_BOT_TOKEN secret pending.
- Telegram publishing pipeline: queue files + GitHub Action (scripts/tg-publish.mjs). Launch post queued; waits until rahuy.com.ua responds.
- 18:25 rahuy.com.ua live over HTTPS (Enforce HTTPS on). Launch post published to @rahuy_calc (message 3).
  Fixed tg-publish: Node happy-eyeballs 250 ms timeout → ETIMEDOUT to api.telegram.org; now 5 s + retries.
- Search Console: domain property rahuy.com.ua verified by owner (DNS TXT). Keep the TXT record.
- Sitemap https://rahuy.com.ua/sitemap.xml submitted in Search Console — status success.
- Owner: requested indexing for both calculators, set channel avatar, created rahuy.com.ua@gmail.com (added to /pro-sait/).
- Cloudflare Web Analytics added (owner's account, cookieless); privacy note on /pro-sait/.
- Redesign per owner request: calculator/LCD visual identity, self-hosted fonts, share button with URL state, mobile answer bar, related calculators, og.png.
- Keyword research (Google autocomplete uk/UA) → rewrote titles, descriptions, H1, card titles, h2s, FAQ:
  battery: «скільки пропрацює акумулятор з інвертором», «на скільки вистачить акумулятора 100 ампер / для котла»,
  «скільки працюватиме холодильник від акумулятора», «калькулятор часу роботи акумулятора»; added runtime table 60/100/200 А·год.
  credit: «кредитний калькулятор», «розрахунок кредиту онлайн», «калькулятор розстрочки», «оплата частинами»,
  «реальна річна процентна ставка формула/калькулятор» (+ link to NBU resolution №49), «ануїтетний платіж формула».
- Owner standing request: daily search-demand audit of all pages (CLAUDE.md step 1a, ops/keywords.json, ops/keywords-log.md).
- Data access done: Search Console (service account, read-only), Cloudflare analytics token, Telegram — daily collector works. GSC still empty (new site).
- Retention/UX redesign (owner request): research NN/g dwell time + calculator guidelines, Stanford credibility, AI-tell studies → live hero mini-calc, presets, steppers, advanced settings collapsed, context lines, reset/error-report, changelog + check dates, nav, de-AI copy. Rules added to CLAUDE.md. No AI images by decision.
- Added what-if hints, jump links, static scenario buttons (visible without JS), 'three mistakes' section; studied Bankrate, Minfin power calc, EcoFlow runtime guide, Omni, Calculator.net.
- Reverse mode on battery calc (required Ah for target hours); more reference sites studied (CalculatorSoup, Wise, Bankrate, NN/g reading & calculator expectations, Baymard forms).

## 2026-12-07
- Metrics: scheduled metrics run did not fire this morning → dispatched manually; added backup cron 07:37 UTC + note in CLAUDE.md.
  GSC: 0 impressions / 0 clicks (data to 12-05/06, site is 1 day old). Cloudflare: 50 pageviews, all on "/"; US 20 visits (crawlers),
  UA 30 pageviews with referrer rahuy.com.ua and 0 visits (owner/testing) → real visitors ≈ 0. Telegram: 4 subscribers (=).
- www.rahuy.com.ua still serves *.github.io cert (ERR_CERT_COMMON_NAME_INVALID) → asked owner to re-save custom domain in Pages settings.
- Search-demand audit (all pages) → ops/keywords-log.md. No title changes (cooldown). Strong demand seen: «калькулятор зарплати 2026»,
  «скільки на руки з мінімальної зарплати 2026», «калькулятор фоп 3 група 2026», bank-specific installment calcs.
- NEW: salary calculator `zarplata-na-ruky` (gross→net and net→gross, ПСП incl. 2+ kids, ЄСВ employer, clickable table 8 647–100 000).
  Figures verified: МЗП 8 647 / 52 грн/год and ПМ працездатних 3 328 (Law 4695-IX art. 7–8, iplex text, no mid-year change incl. June
  amendments 4908-IX); ПДФО 18%, ВЗ 5%, ЄСВ 22%, max base 20 МЗП, ПСП 1 664 / limit 4 660 (×N kids) — matches dtkt examples.
  Math checked with node (8 647 → 6 658,19; dtkt example 4 100 + ПСП → 3 456,52; reverse round-trip on 9k values, 0 failures).
  Playwright 390px: no console errors (except Cloudflare beacon CORS on localhost), no horizontal scroll, answer bar visible.
- Telegram queue: today 18:30 розстрочка (queued earlier), 12-09 salary post, 12-11 boiler/battery post.
- Next: FOP calculator (groups 1–3, 2026) with full official verification; prepare 2027 update for salary page before Jan 1.
- 19:35 Kyiv: owner asked for an indexing check. Added GSC URL Inspection to the metrics collector (sources.gsc.index).
  Indexed («Надіслано та проіндексовано», crawled 12-06 ~17:00 UTC): /, /akumulyator-invertor/, /kredyt-rozstrochka/.
  /pro-sait/ discovered, not indexed yet; /zarplata-na-ruky/ unknown to Google yet (published today). Still 0 impressions in GSC (lag 2–3 days).
  TG: GitHub cron skipped most */2h runs (2 of ~12 fired) → 18:30 post was late; dispatched manually (sent), cron now :07/:37 hourly.
  www.rahuy.com.ua: certificate still invalid → owner to re-save custom domain.
- Owner: TG preview of post 4 showed the battery card (shared og.png). Added per-calculator preview cards with real calculator screenshots (scripts/og.mjs → src/og/), og:image per page with ?v=hash; edited post 4 (link ?utm_source=telegram) so Telegram refetched the card; queued posts use utm links too.
- 20:20–22:00 Kyiv (owner /goal): built FOP tax calculator `kalkulyator-fop` (groups 1–3, month/quarter/year, income in UAH/USD/EUR
  with NBU open API rate for the date of receipt (CORS ok), 5%/3% rate, ЄСВ min/own base/exempt, 15% over-limit, limit usage,
  comparison with other groups incl. restrictions, upcoming deadlines, info tips (new shared R.tips() + .tip in calc.js/style.css)).
  Figures verified 2026-12-07: ЄП 332,80/1 729,40/5%|3%, ВЗ 864,70 (1–2) / 1% (3) — tax.gov.ua news 984336, rv.tax.gov.ua;
  limits 1 444 049 / 7 211 598 / 10 091 049 (dn.tax.gov.ua); ЄСВ 1 902,34, max base 20 МЗП; deadlines per ПКУ 295–296 & Law 2464.
  Math checked (matches injobe/vchasno examples: 100k/quarter → 11 707,02; group 2 year 53 957,28). Playwright 390/1280, light/dark, no errors.
  Draft mode added to build.mjs (meta.draft → noindex, excluded from lists/sitemap). TG post queued with requireIndexable gate.

## 2026-12-08
- Metrics (08:44 UTC run, re-dispatched to get URL inspection after the 5xx retry fix): GSC 0 impressions / 0 clicks (data to 12-06).
  Indexed: /, /akumulyator-invertor/, /kredyt-rozstrochka/. Unknown to Google: /pro-sait/, /zarplata-na-ruky/.
  Cloudflare 12-07: 70 pageviews / 10 visits, UA 10 visits, referrers = rahuy.com.ua (self) + direct; 50 views of the FOP draft = testing
  → real visitors ≈ 0. Telegram 4 (=).
- Search-demand audit of all 5 pages + home: no title changes (cooldown, no SC data). Saved raw suggest snapshot
  ops/data/suggest/2026-12-08.json for real diffs. New signal: «податки фоп 3 група 2027».
- RELEASED FOP calculator `kalkulyator-fop`: removed draft (now indexable, in sitemap, home, related links). 2026 figures still valid:
  2027 budget (bill 16000) passed only 1st reading (28.10), not adopted as a whole → 2026 numbers apply through December.
  Re-checked arithmetic (ЄСВ 1 902,34; group 2 total 4 496,44; break-even 2 vs 3 = 43 235). Playwright 390px all 6 pages: no errors, no h-scroll.
- Telegram: FOP post goes today after 18:30 (gate requireIndexable will pass after Pages deploy). Added 12-13 post «ФОП 2 чи 3 група».
  Queue: 12-08 FOP, 12-09 salary, 12-11 boiler, 12-13 FOP 2 vs 3.
- www.rahuy.com.ua still has the wrong certificate (owner asked 12-07, not done yet).
- Next: owner requests indexing for /kalkulyator-fop/ and /zarplata-na-ruky/; next calculator candidates: power bank/router runtime
  («скільки працюватиме роутер від павербанку») or inverter sizing; prepare 2027 update for salary+FOP once budget law is adopted.
- 20:25 Kyiv (owner: "I visited once today", but CF showed 70 views): added a 2-day Cloudflare detail to the collector
  (sources.cloudflare.recent: hour/page/browser/OS/country/referrer). Found the cause: calc.js writes inputs to the URL via
  history.replaceState, and the CF beacon counted each change as a pageview (SPA tracking on by default) → 51 "views" of
  /zarplata-na-ruky/ from one iPhone at 14:00 Kyiv (owner), 27 FOP views yesterday (testing). Fixed: data-cf-beacon "spa": false.
  Pageview counts before 2026-12-08 evening are inflated; judge by visits and the detail rows. After the 19:43 TG FOP post:
  1 new visitor (UA, Windows Chrome, no referrer) opened /kalkulyator-fop/ → home → credit, plausibly from Telegram Desktop.

## 2026-12-09
- Metrics (08:44 UTC run): GSC first impressions — 4 on 12-07 (/kredyt-rozstrochka/ avg pos 17.5, query «калькулятор розстрочки» pos 43;
  home 1 impr pos 1), 0 clicks. Indexed now: /, /akumulyator-invertor/, /kredyt-rozstrochka/, /kalkulyator-fop/ (crawled 12-08 22:42 UTC).
  Discovered, not indexed: /zarplata-na-ruky/, /pro-sait/. Cloudflare 12-08: 0 real visits besides owner/testing + 1 UA desktop visitor after the
  FOP TG post (19:43); US/GB/CA rows = crawlers. Telegram 4 (=).
- Search-demand audit: today's autocomplete identical to 12-08 for all seeds → no changes. Snapshot ops/data/suggest/2026-12-09.json.
- NEW calculator `router-vid-poverbanka` («Скільки працює роутер від повербанка»): devices router 6 W / ONU 4 W / mesh 8 W / DSL-cable 10 W
  with presets, capacity chips 10–60k mAh, connection (PD/DC 12 V 85%, 5→12 V boost cable 75%, 5 V USB 85%), reverse mode (mAh for N hours),
  what-if, notes (two ports → 5 V, 12 V current limit), clickable table 10–40k mAh. Sources: Xiaomi PB 20000 specs (74 Wh; rated 13 000 mAh @5 V
  = 88%, 12 V 5.6 Ah = 91%; multiple ports → 5 V 3 A), Prysmian whitepaper measurements (ONT ≈3.5 W, DSL 9–11, cable 11–13, router 3–4 W),
  visnyk-nanu (AX53 6–7 W, C64 5–8 W). Cross-check: tsn «21000 mAh → 6–10 h» consistent. Math checked in node; Playwright 390/1280,
  light/dark: no errors, no h-scroll. OG card generated (router + ONT case). Link added from battery page.
- Telegram: 12-09 salary (18:30), NEW 12-10 router post, 12-11 boiler, 12-13 FOP 2 vs 3.
- www.rahuy.com.ua: certificate still invalid (owner not done yet).
- Next: inverter sizing («калькулятор потужності інвертора») or utilities; 2027 budget figures for salary/FOP once law adopted.

## 2026-12-10
- Owner /goal: utilities calculator + separate tariffs page, with flats and business, water by city, all electricity zone schemes,
  official open APIs where possible, TG post, GSC indexing link, then careful title selection.
- Research (4 parallel agents + own checks): power 4,32 (КМУ 483 дод. 3, to 30.04.2027 by №1245 of 07.10.2026), zones 2: 0,5/1; 3: 0,4/1/1,5,
  electric heating 2,64 Oct–Apr ≤2000 kWh; business: YASNO Dec 2026 9,65/10,49 (class 1/2), Ukrenergo 928,45 (NERC 1228).
  Gas: Naftogaz 7,96 (01.05.2026–30.04.2027), business 28,20 (Dec 2026); distribution tariffs for 33 operators from NERC open-data XLSX
  (data.gov.ua). Water: 23 cities, official vodokanal/council sources; same tariff for all non-utility consumers except Kyiv, Zhytomyr,
  Mykolaiv; Kryvyi Rih & Kropyvnytskyi business not confirmed (calculator asks). Approved 2027: Kharkiv 57,50/27,99, Rivne 50,64/41,184.
- Open APIs wired: scripts/fetch-tariffs.mjs → src/data/live.json: OREE (Оператор ринку) DAM daily weighted price (30-day avg 10 344 грн/МВт·год),
  KMDA open data CSV (Kyivvodokanal act 242, valid to 31.12.2026). Daily workflow tariffs.yml rebuilds the site.
- Built `kalkulyator-komunalnykh-posluh` (presets, hh/biz, city, month, readings mode, 1/2/3-zone, heating discount, gas + distribution,
  water + hot water + own tariff, other bills, what-if other meter types) and `taryfy-komunalni-posluhy` (tables from the same data, clickable
  water table). calc.js: checkboxes now saved in share links. Tests: 22 Playwright assertions (all zone/heat/biz/city/month/readings/
  restore cases), all 9 pages × light/dark at 390 px: no errors, no h-scroll, valid JSON-LD.
- Titles chosen from autocomplete research (see keywords-log). TG: utilities post today (dispatched), router 18:30, boiler moved to 12-12.

## 2026-12-10 (daily run, 10:40 Kyiv)
- Metrics (dispatched metrics.yml, snapshot 08:44 UTC): GSC still only data to 12-07 (4 impressions, 0 clicks, «калькулятор розстрочки» pos 43).
  Indexed: /, battery, credit, FOP, salary, router. Unknown to Google yet: utilities, tariffs (published today), /pro-sait/.
  Cloudflare: 12-09/12-10 real rows are UA iPhone Safari (router page, utilities, tariffs, home) = owner checking + maybe 1–2 from TG;
  US/GB/CA desktop rows = crawlers. Telegram 4 (=).
- Search-demand audit: full snapshot ops/data/suggest/2026-12-10.json (first one that includes router/utilities/tariffs seeds). Only change vs 12-09:
  home «онлайн калькулятор» → new «…базової соціальної допомоги». «тариф на розподіл газу 2027» visible. No title changes (cooldown).
- NEW calculator `potuzhnist-invertora` («Яка потужність інвертора потрібна: калькулятор»): 12 devices with running W and start multipliers
  (fridge compressor 150 W ×5 matches ITC.ua measurement 740–750 W; pumps/boiler ×3 per EcoFlow/Renogy 2–3×; microwave 1300 W ×1.5, Beko 800→1270 W),
  size = max(run × 1.25, peak ÷ 1.5) rounded to standard sizes; VA for inverter (÷0,8, Victron 1600 VA = 1300 W) and UPS (÷0,6, APC 1000 VA = 600 W);
  battery voltage by Victron Wiring Unlimited (12 V ≤3000 VA, 24 V ≤5000, 48 V above; 24 V suggested from 1,5 kW run), DC current; "check my inverter"
  mode; what-if (without the device that drives the size); clickable examples table + start-power table from the same data. Math checked in node,
  Playwright 390 px light/dark all 10 pages: no JS errors (only CF beacon CORS on localhost), no h-scroll. OG card generated.
- Fix (all calculators): mobile .calc-layout column now minmax(0,1fr) — long content could push the grid wider than the screen.
- Battery page: link to the inverter calculator under the consumption table.
- Telegram: NEW 12-11 18:30 inverter post. Queue: 12-10 router (18:30), 12-11 inverter, 12-12 boiler, 12-13 FOP 2 vs 3.
- www.rahuy.com.ua: certificate still *.github.io (not fixed).
- Next: «базова соціальна допомога» calculator research (law + formula) or credit page depth (bank «оплата частинами» section); 2027 budget for salary/FOP.

## 2026-12-10 (owner /goal: 3 redesign variants)
- Research (ops/redesign/RESEARCH.md): Omni, Calculator.net, Bankrate, NN/g recommendation guidelines, UA FOP competitors.
- Built 3 working prototypes in src/redesign → https://rahuy.com.ua/redesign/ (noindex + robots Disallow): A «Кнопки» (tool-first,
  sticky LCD on top, Далі cards, recent calcs), B «Довідник» (guide with TOC, sentence answer, examples, terms, sources),
  C «Помічник» (situations → journeys, 2-question FOP wizard, payment plan + .ics reminders). Overview page in Russian with
  comparison + recommendation (A base + B lower page + C situations/calendar). Waiting for owner's choice before rolling out.
- 16:10–18:00 (owner /goal: full competitor + literature research → redesign & restructure). Research saved in
  ops/redesign/RESEARCH.md (NN/g dwell time + calculator guidelines + info scent + return visits + sticky + tooltips,
  GOV.UK one-thing-per-page/step-by-step, Google/Basel first impression, Google/SOASTA speed, Stanford credibility,
  Baymard mobile forms; Omni, Calculator.net, Bankrate, NerdWallet, MSE, Wise/Xe, German salary calcs, Minfin,
  finance.ua, bankchart). Direct page fetches paused mid-way (owner away, per-site approvals) → used search snippets.
  Shipped «Рахуй 2»: meta.task situations (home/menu/crumbs), header menu with filter + «Ви рахували» (site.js,
  calc.js R.remember), «Далі» next steps under results (meta.next + outage journey), byline «Перевірено…», mobile answer
  strip moved to the top (sticky, in flow), jargon tips on 5 calculators, FOP .ics reminders, Telegram alert line on
  money/home calcs, new home (finder, recent, situation tiles with teasers, journey, quick battery estimate, Telegram box).
  Checked with Playwright 390/1280, light/dark, all 10 pages live with no JS errors. /redesign/ overview updated (RU).
- ~18:30 (Stop hook: competitor review incomplete) — reviewed competitors directly in a real browser from the workspace
  (owner had approved site visits in chat): NerdWallet, brutto-netto-rechner, Wise, MoneySavingExpert, Minfin power,
  finance.ua (i.factor.ua: security check, bankchart: Cloudflare block — not bypassed). Findings in RESEARCH.md round 3.
  Shipped NerdWallet-style breakdown bar (R.split) on salary, FOP, credit, utilities; overview page updated.
- ~18:15–21:00 (owner: «делаем все кроме клаудфлейр», www he fixes himself today; check the interface doesn't get overloaded).
  Search Console mail «Страница с переадресацией»: old addresses (github.io, www, no trailing slash) redirecting to real pages,
  internal links/canonicals clean, nothing to fix — told the owner.
  Shipped: 404 page (finder + situation tiles); scripts/test.mjs (27 hand-checked answers, page health, teasers vs defaults,
  404, menu, offline) + same tests in the tariffs workflow before its commit; scripts/ui-audit.mjs + ops/ui-budget.json
  (first-screen budget); «Поділитися / Зберегти PDF» row + print layout; devices carried inverter ⇄ battery («Далі» links);
  «Чи встигне зарядитись між відключеннями» (schedule + charger current → yes / almost / no + needed current) and FAQ
  «скільки заряджається акумулятор 100 ампер»; credit offers comparison (up to 4, in the share link); fix: a tap on a
  what-if button right after typing was lost (blur «change» re-render) — bind() now skips repeated states; offline mode
  (service worker, offline page, manifest, icons, home-screen how-to on /pro-sait/); waterfall diagrams (battery energy,
  salary money path); 2027: Rada adopted budget 16000 today (МЗП 9 546, ПМ 3 691), awaiting signature →
  src/data/rates.json + rates.js, year-aware salary/FOP (hidden until inForce), January payments at 2027 rates with «≈»,
  draft page shcho-zminytsia-2027 + gated TG post. PLAN.md: «2027 switch» procedure, new-calculator queue.
  Interface budget vs start of session: phone first screens of all calculators unchanged (targets, words, answer position);
  laptop +1 button (Зберегти PDF) on 3 calcs; new things are collapsed or below the answer; pages longer only in «як рахуємо».
- Next: daily — check the 2027 law signature (PLAN «2027 switch»); one new calculator per run from the queue.
- ~20:00 (owner screenshot: router calc with absurd numbers → e+78 hours, page wider than the screen). Validation on all
  calculators: every number field got min/max; fields are text + inputmode (type=number dropped «12,5» → 125); R.num
  parses comma/«20 000» and keeps values in range; inline messages under the field (too big at once; too small / whole
  number / empty on leaving); meter readings «менше за попередні» inline; long numbers wrap instead of widening the page;
  test.mjs checks absurd input, comma and spaced numbers.
- ~21:05 (owner screenshots: table labels scroll away). All tables: first column stays when scrolling sideways, header row
  stays when scrolling down (tall tables scroll inside their panel, max 75% of the screen). CSS only, every table.data.
- ~21:10 (owner: too much text to scroll on calculator pages). Reading part under every calculator folds into sections
  (H2 = title, «+»), FAQ same style, related lists merged into one names-only «Інші калькулятори», jump menu removed.
  Phone page height: battery 9 632 → 4 866 px, FOP 9 795 → 4 643, utilities 11 581 → 5 342, salary 8 147 → 3 886.
- ~21:20 (owner sent the PDF: 3 pages, empty first page, cut device list, browser URL lines). PDF is now a one-page
  report: result first, notes/payment dates, «Що враховано» in two columns, short link (only changed fields), no browser
  header/footer. All 7 calculators fit one A4 page.
- ~21:50 (owner: rewrite all site texts with rahuy-copywriter + copywriting + copy-editing skills, hide extra text in
  tips; first asked about risks to Google/reputation). Told the owner: no harm if titles/H1/URLs/H2/FAQ questions and
  numbers stay; tips only for field help (data-tip may not be indexed). Mode B edits on all 7 calculators, tariffs, home,
  /pro-sait/: shorter leads, field hints → «i» tips (dynamic ones for FOP group/income/rate and salary benefit),
  contrast/negation phrasing removed, FAQ answers start with the number. Fixes found while editing: «розстрочка 0%» is
  more than twice «комісія × 12» (was «майже вдвічі»); gas distribution example 100 × 1,788 (was «1,79 = 178,80»);
  two-zone meter is never dearer than one-zone for households, three-zone beats two-zone only if peak < 1/5 of night;
  battery: inverter idle is 1/3–1/2 of a 15 W router's draw (was «майже половина»); home: tariffs are not all daily
  (was «оновлюються щодня»); FOP 2027 note updated (budget adopted 12-10). New scripts/copy-audit.mjs: number diff
  before/after — only intended changes. Phone first screens: 3–12 fewer words, answer 28–163 px higher, +1–6 «i» taps.

## 2026-12-10 (late) — audit, knowledge base, lighter and simpler site (owner's /goal)
- Audit (ops/AUDIT-2026-12-10.md): Lighthouse mobile + axe on all pages, phone screenshots, GSC index status, SEO checks.
- Knowledge base for future runs: ops/KNOWLEDGE.md (demand map from 25 autocomplete topics → suggested order of new
  calculators: ПДВ, генератор, споживання приладів, аліменти, відпускні, депозит/ОВДП, лікарняні/декретні,
  розмитнення; 2027 calendar; competitors; data sources; TG ideas). Raw data ops/data/demand-2026-12-10.json.
- Fonts: 4 files 142 KB → 2 subset files 87 KB (fonts/subset.py, OFL texts in fonts/), both preloaded → page weight
  164–188 KB → 108–135 KB, CLS from late digits gone.
- Answer strip is in the HTML of calculator pages from the start (build.mjs) → no jump when calc.js runs late
  (CLS 0.06 → 0 on every page, 3 Lighthouse runs).
- Accessibility 96 → 100: LCD secondary text #4f5d44 (4.9:1), no faded small text in results, scrollable tables get
  tabindex + role=region + name (build tableRegions), answer strip is a named region and leaves the tab order when
  hidden, FOP table corner cell labelled. axe: 0 violations in light and dark.
- Simpler: battery/inverter show only the devices in use + «Ще техніка: …» (R.devices) → −27 tap targets, answer
  ~250–270 px higher on a phone; home «Останні зміни» = 4 short lines, same change on many pages = one line
  (−441 px); tariffs per-city water decisions folded (−1 245 px). Router description 159 → 150 chars.
- New checks in scripts/test.mjs: device rows (default/preset/all/shared link), tables reachable from the keyboard,
  folded per-city sources. All tests OK; ui-audit: no first screen heavier, reference saved.
- Next: the 2027 switch when law 16000 is signed; then the calculator queue from KNOWLEDGE.md (ПДВ first).


## 2026-12-11 — numbers out of Google snippets
- Google showed «3250,00 грн» (default monthly payment) under the credit page as if a price. Build now marks LCD answers, the phone strip and home teasers with data-nosnippet (WebApplication JSON-LD already has offers price 0). Tests OK.

## 2026-12-11 — daily run: VAT calculator
- Metrics (08:44 UTC snapshot): GSC 30 d 12 impressions (was 7), 0 clicks, 1 query («калькулятор розстрочки», pos 43); by day
  12-07 4, 12-08 3, 12-09 5 impressions. All 10 public URLs indexed. Cloudflare 30 d: 90 visits (UA 30, US 60 = mostly
  ChromeHeadless crawlers); UA visits are mostly one iPhone (owner checks). Telegram 6 subscribers (no change).
- Search-demand audit: snapshot ops/data/suggest/2026-12-11.json; no changes on any page seed; no title changes.
- 2027 budget (16000): adopted 12-10, not signed yet → rates.json stays inForce=false. VAT news checked for the 2027 page:
  FOP mandatory VAT is only a Minfin draft (85 000 EUR, from 2028); 16037-д is VAT administration only (PLAN.md note).
- NEW: /kalkulyator-pdv/ (Калькулятор ПДВ): extract or add 20/14/7%, VAT in kopecks (VAT rounded, other part = difference),
  live «not 20% of the total» line, what-if (other direction, other rates), amount in words for invoices + copy, table
  100…100 000 for the chosen rate (clickable), Excel/Sheets formulas, rates table with STS sources (tax.gov.ua «Ставки
  оподаткування» 23.01.2024, zir.tax.gov.ua VAT rates; ПКУ ст. 193). zakon.rada.gov.ua itself was not reachable today
  (bot check), so the 14% list follows the STS pages (1001, 1003, 1005, 1201, 1205, 1206 00). Icon «percent», og card,
  4 test cases (31 total OK), ui-audit OK (phone answer at 891 px), PDF one page, no console errors.
- Telegram: queue 12-11 inverter, 12-12 kotel, 12-13 FOP 2 vs 3, 12-14 2027 (gated), NEW 12-15 VAT (gated by indexable).
- www.rahuy.com.ua: certificate still invalid → asked the owner again.
- Next: check the 2027 law signature; next calculator from the queue (генератор: витрата пального, or аліменти after the law).

## 2026-12-12 — daily run: generator fuel calculator
- Metrics (snapshot 08:44 UTC): GSC 30 d 26 impressions (was 12), 0 clicks, 4 queries (розстрочка pos 39; «сколько стоит фоп
  (в месяц)» pos 70–89; «розрахунок потужності інвертора» → battery page pos 86); 12-10 alone 14 impressions. PDV page
  «Виявлено, не проіндексовано», the other 10 indexed. Cloudflare 30 d unchanged: 90 visits (UA 30, US 60 bots); real UA
  visitors on 12-11/12: the owner's iPhone + 2 Chrome visits to /kalkulyator-fop/. Telegram 6 subscribers (no change).
- Search-demand audit: snapshot ops/data/suggest/2026-12-12.json; only tail churn, no title changes (keywords-log).
- 2027 budget (16000): still not signed (news search shows only the Rada vote) → rates.json inForce stays false.
- NEW: /vytrata-palyva-heneratora/ «Витрата палива генератора»: type (звичайний / інвертор / дизель), rated kW + chips,
  load W, hours/day, fuel price (empty = average from src/data/tariffs.json "fuel": А-95 79,71 on 11.12 minfin, ДП 93,49 on
  9.12 minfin via UAPress). Model L/h = a×rated + b×load (HOMER-style straight fuel line), a/b fitted by least squares
  to run-time-per-tank specs of 14 generators (Honda EU2200i/EU32i/EU7000is/EM5000SX/EG5000, Generac GP3500iO/GP5500,
  Westinghouse WGen5300/5500, Champion 3500, K&S KS 6100HDE, Hyundai DHY8500SE/8700SE-LRS/10000SE-LRS): conv 0,20/0,44,
  inverter 0,10/0,48, diesel 0,11/0,26; 21 of 22 points within ±30% → result shows the range; all points in a table on
  the page. «Мій генератор»: tank → hours per tank; passport/measured L/h at a load rescales everything. Result: L/h,
  per day, per 30 days, cost of 1 kWh vs grid 4,32; what-if other types + smaller generator (25% headroom); notes on
  overload / under a quarter load / zero load; table 2–10 kW × 25–100%. New .seg-fill style (3 equal options on a
  phone), icon «fuel», ö/Ö added to the font subset (+0,4 KB). 5 test cases (36 OK), ui-audit OK (new reference saved),
  PDF one page, og card, no console errors at 390 px.
- Telegram: queue 12-12 kotel, 12-13 FOP 2 vs 3, 12-14 2027 (gated), 12-15 VAT (gated), NEW 12-16 generator (gated by
  indexable), NEW 12-18 two-zone meter worked example.
- www.rahuy.com.ua: certificate still *.github.io only → owner action repeated in the report.
- Next: 2027 law signature; next calculator from the queue (аліменти waits for the law → відпускні or «скільки коштує
  робота приладу»); update fuel prices monthly (PLAN).

## 2026-12-13 — daily run: appliance consumption calculator
- Metrics (snapshot 08:44 UTC, dispatched): GSC 30 d 77 impressions (was 26), 0 clicks, 12 queries; 12-11 alone 51 impressions.
  Utilities pages pick up: «ціна комунальних послуг» pos 9, «калькулятор комунальних послуг» pos 10, «тарифи на комунальні
  послуги» pos 15,5; FOP: «фоп 2 група скільки платити» pos 17, «скільки платити єдиний податок 2 група» pos 23 (FAQ already
  covers it). PDV «Виявлено, не проіндексовано», generator page «невідома Google URL» (1 day old). Cloudflare 30 d: 100 visits
  (UA 30, US 60 bots, FR 10); 12-12: 10 visits. Telegram 6 (no change).
- Search-demand audit: snapshot ops/data/suggest/2026-12-13.json; only tail churn on kredyt; no title changes.
- 2027 budget (16000): still not signed (news: only the Rada vote 12-10) → rates.json inForce stays false.
- NEW: /spozhyvannia-elektroenerhii/ «Калькулятор споживання електроенергії побутовими приладами» (H1 «Скільки споживає
  техніка»): 15 devices (W × hours a day; washer kWh per wash × washes a week), presets Квартира / З бойлером / Гріємось
  струмом / Робота з дому, price 4,32 from tariffs.json (own price possible), result грн per 30 days + kWh, per day, per year,
  an hour of the most powerful device, split bar, what-if two-zone meter (always-on devices 1/3 at night, boiler and washer on
  a timer) and AC instead of heater (SCOP 4,0). Data: Samsung UA energy-label sheets (fridges 254/300/320 kWh/year, washers
  0,54–0,81 kWh per 60/40 wash, AR09TXHQ 770/750 W, SCOP 4,0), Tesy Bilight 80 L (4,27 kWh 15→60 °C vs formula 4,19),
  Vencon 2–3 kWh/day for 80 L, Міненерго kWh definition, КМУ № 483. Default 363 грн / 83,9 kWh. Icon «plug», PDF report rows
  via new data-rep hook in calc.js, 3 test cases (39 OK), ui-audit OK (reference saved), PDF one page, og card, no console
  errors at 390 px.
- Telegram: queue 12-13 FOP 2 vs 3, 12-14 2027 (gated), 12-15 VAT, 12-16 generator, NEW 12-17 appliances, 12-18 two-zone.
- www.rahuy.com.ua: TLS still fails → owner action repeated.
- Next: 2027 law signature; next calculator (відпускні or аліменти after the law); battery page fridge default review (PLAN).

## 2026-12-16 — daily run: Starlink Mini on the router page, research files
- No metrics (statistics are Claude Duet's job from today).
- Search-demand audit: snapshot ops/data/suggest/2026-12-16.json, 0 changes vs 12-13 on all seeds; no title changes.
  SC query list used as keyword input: «тарифи жкг 2026» → «ЖКГ» added to the tariffs page lead/keywords.
- 2027 budget (16000): still not signed (news search: only the Rada vote) → rates.json inForce stays false.
- Router page: Starlink Mini (30 W, spec sheet 25–40 W; USB-C PD 100 W 20 V/5 A; DC input 12–48 V 60 W; starlink.com
  specification_sheet_mini.pdf checked today). Preset chip, device row, table row, h2 #starlink, FAQ, notes (PD 100 W
  needed; won't start from 5 V/boost cable), current shown at 20 V. Device rows now collapse to the ones in use (R.devices):
  phone answer 76 px higher, 6 fewer tap targets. calc.js: «Ще техніка» keeps Latin names capitalised (Starlink, Wi-Fi).
  2 new test cases (41 OK), ui-audit reference saved, og card regenerated, no console errors at 390 px.
- Research (step 2a): ops/research/kalkulyator-vidpusknykh.md READY (intent cluster, rules of Порядок № 100 under martial
  law, КСУ № 3-р/2026 on the 24-day limit, 6 node-checked examples matching dtkt); ops/research/tsina-hariachoi-vody.md
  researching (demand + SC signal, Kyiv 97,89 martial-law rate per minfin, bankchart list unverified, moratorium law to check).
  zakon.rada.gov.ua is closed to our fetcher (robots), so law texts were read via professional sources.
- Telegram: queue 12-16 generator (gated by indexable), 12-17 appliances, 12-18 two-zone, NEW 12-20 Starlink Mini; 12-14
  «2027» waits for the law.
- Next: build the vacation pay calculator from its research file; hot water figures from official decisions.

## 2026-12-16 — owner actions
- Owner re-added the custom domain: www + http now 301 → https://rahuy.com.ua/ (cert covers www, Enforce HTTPS on).
- Owner requested indexing for /kalkulyator-pdv/ and re-submitted the sitemap in Search Console (sitemap showed «Временная ошибка при обработке»; our sitemap.xml checked: valid, 13 URLs). Do not ask him again; just check the index status later.
## 2026-12-16 (owner request) — Russian version of the whole site, desktop input checks, security
- Owner: «локализация всего сайта на русский, видная кнопка переключения; проверь валидацию и безопасность, особенно ввод
  символов с ПК». Language law checked (ст. 27 Закону № 2704-VIII, kodeksy.com.ua; language ombudsman 13.03.2026 via
  dtkt): other language versions allowed if Ukrainian opens by default and has no less content → no auto-redirect,
  x-default = uk, Russian pages are 1:1 translations.
- /ru/: all 14 pages translated (src/ru/pages, six parallel workers, Russian titles from hl=ru autocomplete), builder
  texts in L.ru, calc.js/site.js via R.t, hreflang uk/ru/x-default, sitemap 26 URLs, UA | RU switch in the header (keeps
  the calculation when switching), Russian city names for tariffs (CITY_RU / nameRu), rates.json note_ru, fuel sourceRu,
  official names marked lang="uk". scripts/ru-parity.mjs: every result on every ru page equals the uk page (defaults,
  presets, all 41 test cases), no JS errors / sideways scroll, teasers, leftover Ukrainian letters; added to the
  tariffs workflow. Fixed on the uk utilities page: «Найбільше йде на вода» → «на воду».
- Validation on a computer keyboard: it already showed a message, but letters could be typed and the answer turned into
  «—»/0. Now letters are stopped at the key with «Тут лише цифри, кома або крапка»; a paste keeps one number
  («Зарплата: 30 000 грн» → 30 000); fullwidth/Arabic digits and the typographic minus are read. Probed every number field
  on every page (uk + ru) with 12 bad inputs: no broken results, no JS errors. New test cases in test.mjs.
- Security: injection probe through share links (#hash, every field, 5 payloads, uk + ru) and poisoned saved history:
  nothing ran. Recent list now accepts only plain site paths (fixes broken links from /ru/ too). Content-Security-Policy
  meta (self + inline, Cloudflare beacon, bank.gov.ua) + referrer policy; no violations on any page, NBU rate fetch works.
  Workflows have no pull_request triggers. Not possible on GitHub Pages: HSTS / frame-ancestors headers (after Cloudflare).
- Checks: test.mjs OK (41 + new validation), ru-parity OK (14 pages), ui-audit: only +1 tap target (the switch), saved.

## 2026-12-17 — daily run: vacation pay calculator, research (sick pay, hot water)
- No metrics (Claude Duet's job).
- Search-demand audit: snapshot ops/data/suggest/2026-12-17.json; tail churn only (keywords-log); no title changes.
- 2027 budget (16000): still not signed (KMU news «Парламент ухвалив» 10.12, signature pending) → rates.json inForce stays false.
- NEW: /kalkulyator-vidpusknykh/ «Калькулятор відпускних 2026: на руки і при звільненні» + /ru/ translation. Modes
  «Відпускні | При звільненні»; salary + days on the first screen (chips 7/14/24/28); folded block: month of vacation /
  dismissal (select from 2024-01, so the 2023 average for old days can be counted), full months (1–12), unpaid days, actual
  total, bonuses. Average = earnings ÷ calendar days of the period (Порядок № 100 п. 2, 7; no holidays subtracted under
  martial law, ч. 6 ст. 6 Закону 2136-IX), daily rounded to kopecks, ПДФО 18% + ВЗ 5%. Result: on hand, gross, daily,
  days counted, split bar, waterfall, what-if (month's salary on hand, cap to 24 days), notes (estimate without the actual
  total, below МЗП, > 56 days, old 2023 days on dismissal). Table 8 647–60 000 × 14/24. Payment deadline «до початку
  відпустки» (Закон 2352-IX, fakty 10.07.2026 + kadroland), 2023-days rule (buhplatforma 8656, п. 2 Порядку), КСУ 3-р/2026.
  4 test cases (45 OK, dtkt examples), ru-parity OK (15 pages), ui-audit reference saved, PDF one page, og card, no console
  errors, no sideways scroll at 390 px. New icon «sun».
- Research (step 2a): ops/research/kalkulyator-likarnianykh.md READY (стаж 50/60/70/100%, caps 284,07 / 5 681,34 per day
  2026, employer days 1–5, PFU from day 6, child care rules, 7 node-checked examples; primary law texts not opened);
  ops/research/tsina-hariachoi-vody.md still researching (verified: moratorium Закон 2479-IX, Kyiv 97,89, Kharkiv
  93,22/86,32; Lviv/Poltava partial; Lutsk/Khmelnytskyi open; possible moratorium cancellation promised to IMF — watch).
- Telegram: queue 12-17 appliances, 12-18 two-zone, NEW 12-19 vacation pay, 12-20 Starlink, NEW 12-22 unused-leave
  compensation; 12-14 «2027» waits for the law.
- Next: sick pay calculator from its research file; hot water figures (Lutsk, Khmelnytskyi, Lviv decision).

## 2026-12-18 — daily run: sick pay calculator, research (maternity, hot water)
- No metrics (Claude Duet's job).
- Search-demand audit: snapshot ops/data/suggest/2026-12-18.json; tail churn only (keywords-log); no title changes.
- 2027 budget (16000): Rada card — Speaker signed, «направлено на підпис Президенту» 17.12.2026; President has not signed →
  rates.json inForce stays false.
- NEW: /kalkulyator-likarnianykh/ «Калькулятор лікарняних 2026: скільки на руки за стажем» + /ru/. First screen: salary, days
  (chips 5/7/10/14), insurance стаж seg (до 3 / 3–5 / 5–8 / понад 8 → 50/60/70/100%). Folded: own illness / child care,
  «стаж < 6 місяців за останній рік» (cap МЗП ÷ 30,44 = 284,07), «право на 100%» (УБД, ЧАЕС…; donors dropped: privilege lost
  force 26.01.2026 per kadroland), month of illness (rates of that year; note while a year's law is not in force), full months,
  excluded days, actual total. Earnings capped at 20 МЗП a month, max 5 681,34 a day. Result: on hand, gross, daily average,
  pay per day, employer days 1–5 / Пенсійний фонд, ПДФО, ВЗ; split bar, waterfall, what-if (стаж понад 8 років, month's salary).
  Sections: formula + example, % by стаж table, table on hand (8 647–40 000 × 4 стаж bands), < 6 months, child care, who pays,
  maternity pointer, sources. 5 test cases (50 OK, dtkt/kodeksy examples), ru-parity OK (16 pages), ui-audit OK (saved),
  PDF one page, og card, no console errors, no sideways scroll at 390 px. New icon «med».
- Research (step 2a): ops/research/kalkulyator-dekretnykh.md READY (126/140 days, min 284,07 → 35 792,82, max 5 681,34,
  < 6 months 568,13, not taxed, FOP from ЄСВ × 100 ÷ 22, 7eminar examples reproduced in node; open: FOP ЄСВ during the leave,
  180 days for ЧАЕС). ops/research/tsina-hariachoi-vody.md READY: Lviv 95,26/87,86 (NERC № 1755), Khmelnytskyi 87,59
  (ВК № 1422 від 09.10.2025; bankchart wrong again), Poltava 118,66 (обл. рада № 1048), Ternopil 80,58 partial; Lutsk sites
  closed to automated reading; no bill cancelling the moratorium as of today.
- Telegram: queue 12-18 two-zone, 12-19 vacation pay, 12-20 Starlink, NEW 12-21 sick pay, 12-22 compensation, NEW 12-24
  child care sick leave; 12-14 «2027» waits for the law.
- Next: maternity calculator from its research file (then link from the sick pay page); hot water section on tariffs + auto-fill.

## 2026-12-19 — daily run: maternity calculator, research (deposit)
- No metrics (Claude Duet's job).
- Search-demand audit: snapshot ops/data/suggest/2026-12-19.json; only a city rotation on taryfy; sick pay seeds saved for the
  first time (they show «лікарняний по вагітності та пологах» → the new page). No title changes.
- 2027 budget (16000): still not signed (news: only «Рада ухвалила» 10.12) → rates.json inForce stays false.
- NEW: /kalkulyator-dekretnykh/ «Калькулятор декретних 2026: для працюючих і ФОП» + /ru/. First screen: «Працюю за наймом | ФОП»,
  salary or monthly ЄСВ, days (chips 126/140/180). Folded: стаж < 6 months, month the sick note opens (rates of that year,
  note while 2027 is not in force), full months, excluded days, actual total / total ЄСВ paid. Formula: earnings (FOP: ЄСВ
  × 100 ÷ 22) ÷ calendar days, daily to a kopeck, min 284,07 / max 5 681,34 / < 6 months 568,13, × days, no taxes. Result:
  on hand, daily average, pay per day, days, before/after birth (split bar), taxes 0; waterfall; what-if (126 ↔ 140, min ЄСВ
  for FOP, month's salary on hand). Sections: formula, FOP (incl. min-ЄСВ nuance 35 819,28 vs 35 792,82, neutral line on
  ЄСВ during the leave), min/max table, 126/140/180 days (ЧАЕС 180 confirmed by 3 sources), < 6 months example (7eminar ex. 3),
  table 8 647–60 000 × 126/140, taxes + who pays, sources. 5 test cases (55 OK), ru-parity OK (17 pages), ui-audit saved,
  PDF one page, og card, no console errors, no sideways scroll at 390 px. Sick pay page «А декретні?» now links to it (uk + ru).
- Research (step 2a): ops/research/kalkulyator-depozytu.md (researching): demand map (bank-branded head, neutral angle),
  23% tax and bank-as-agent from 3 sources of 07–08.12.2026 (DPS note), ВЗ 5% since 01.12.2024 (Закон 4015-IX), 4 node
  examples; open: ОВДП exemption, FX deposits, day count, deposit guarantee.
- Telegram: queue 12-19 vacation pay, 12-20 Starlink, 12-21 sick pay, 12-22 compensation, 12-24 child care, NEW 12-26 maternity;
  12-14 «2027» waits for the law.
- Next: hot water section on tariffs + auto-fill in komunalni (research ready); deposit research → ready (ОВДП, FX).

## 2026-12-20 — daily run: hot water tariffs (tariffs page + utilities calculator), research (deposit ready, percent idea)
- No metrics (Claude Duet's job).
- Search-demand audit: snapshot ops/data/suggest/2026-12-20.json; only home «онлайн калькулятор відсотків» new (→ idea file);
  hot water seeds saved for the first time. No title changes.
- 2027 budget (16000): still not signed (news: only «Рада ухвалила» 10.12) → rates.json inForce stays false.
- Moratorium on household heat/hot water tariffs (Закон № 2479-IX): still in force; no cancellation bill (novyny.live 03.10.2026
  «конкретної дати його скасування наразі немає»; nothing newer found).
- NEW on /taryfy-komunalni-posluhy/ (+ /ru/): h2 «Тариф на гарячу воду 2026: ціна за 1 м³ по містах», table generated from
  src/data/tariffs.json "hotWater" (Київ 97,89; Харків 93,22 / 86,32 без рушникосушильника; Львів 95,26 / 87,86; Полтава
  118,66, з ЦТП 122,93; Хмельницький 87,59; column «за 3 м³», each city opens the calculator with 3 м³), moratorium paragraph,
  5 decisions in sources, FAQ «Скільки коштує куб гарячої води в Києві?», jump link, changelog.
- /kalkulyator-komunalnykh-posluh/ (+ /ru/): hot water price fills itself for households in those 5 cities (placeholder in
  «Інший тариф» shows it, typed price still wins); «Рушникосушильника немає» checkbox for Kharkiv/Lviv (folded block); line
  under the water fields names the hot water price and supplier when hot water > 0; business → note to type the contract
  price; Poltava ЦТП note. Teaser/defaults unchanged (hot water 0 by default). 4 new test cases (59 known answers OK),
  ru-parity OK (17 pages; 1 accepted warn: «Київтеплоенерго» in the Russian FAQ, official name), ui-audit: only the tariffs
  page changed (+1 jump link), reference saved; no console errors (beacon only), no sideways scroll at 390 px.
- Research (step 2a): ops/research/kalkulyator-depozytu.md READY (guarantee 100% + 3 months / 600 000 грн; ОВДП tax-free from
  2 finance sources, no ПКУ article → what-if line only; UIRD UAH rates early Dec 12 months 14,37% → default 14%; FX skipped;
  months ÷ 12 with a «≈ банк рахує за днями» note; examples 10 780 / 11 328,89). NEW idea ops/research/kalkulyator-vidsotkiv.md.
- Telegram: queue 12-20 Starlink, 12-21 sick pay, 12-22 compensation, NEW 12-23 hot water, 12-24 child care, 12-26 maternity;
  12-14 «2027» waits for the law.
- Next: deposit calculator from its research file (+ /ru/, TG post); percent calculator competitor check.

## 2026-12-22 — daily run: deposit calculator, research (aliments)
- No metrics (Claude Duet's job). No run on 12-21.
- Search-demand audit: snapshot ops/data/suggest/2026-12-22.json; tail churn only (keywords-log); no title changes; registry
  last_check updated, deposit page added.
- 2027 budget (16000): still not signed (news: only «Рада ухвалила» 10.12; dtkt 17.12 still «ухвалила») → rates.json inForce false.
- NEW: /kalkulyator-depozytu/ «Калькулятор депозиту: дохід після податків і капіталізація» + /ru/. First screen: sum 100 000,
  rate 14%, term 12 (chips 3/6/12), seg щомісяця | у кінці строку | капіталізація. ПДФО 18% + ВЗ 5% (ДПС tax.gov.ua 1074399 via
  dtkt 117070 08.12.2026 + novyny.live 20.12.2026), withheld at each accrual so only the net part is capitalized; months ÷ 12
  with a «банк рахує за днями, до 1%» paragraph. Result: on hand, gross, ПДФО, ВЗ, with the deposit, net yield %; split, waterfall,
  what-if (cap ↔ no cap, +1 п.п., 6/12 months), compare up to 4 offers (#cmp in the link), table 10 000–500 000 × 3/6/12 + cap,
  guarantee section + note when > 600 000 (FG page of a participant bank, finance.ua). ОВДП left out (no ПКУ subparagraph).
  New icon «deposit». 6 test cases (65 OK), ru-parity OK (18 pages), ui-audit OK (other pages +2 targets = new related link),
  PDF one page, og card, no console errors (beacon only), no sideways scroll at 390 px.
- Research (step 2a): NEW ops/research/kalkulyator-alimentiv.md (researching): demand map, competitor gap (top results foreign),
  ПМ children 2026 2 817 / 3 512 → minimum 1 408,50 / 1 756, recommended 100%, cap 10 ПМ (наказне), shares 1/4, 1/3, 1/2;
  2027 3 124 / 3 895 → 1 562 / 1 947,50 (after signing); 5 node examples; open: base after taxes, СК 182/183 text, 50/70% cap.
  Deposit research → built (+ ru suggest «с пополнением» idea).
- Telegram: queue 12-22 compensation, 12-23 hot water, 12-24 child care, 12-26 maternity, NEW 12-28 deposit, NEW 12-30 fridge on a
  battery (7 год 23 хв / 15 год 21 хв from the page); 12-14 «2027» waits for the law.
- Next: close the aliments OPEN items (base after taxes, caps) → build; percent calculator competitor check.

## 2026-12-23 — daily run: 2027 budget signed → page released; alimony calculator; research (percent, OLX tax)
- No metrics (Claude Duet's job).
- 2027 BUDGET SIGNED today: № 5119-IX (Rada card 70773 «Повернуто з підписом від Президента України» 23.12.2026, mind.ua, glavcom).
  Official publication not confirmed → rates.json inForce stays false (its rule: signed AND published). Texts on salary, FOP and the
  status line now say «підписав 23 грудня, чекаємо офіційної публікації». Law text itself not read: zakon.rada.gov.ua refuses automated
  reading; figures from mind.ua (МЗП), dtkt 17.12, kosht.media, 7eminar (ПМ by group), all agree.
- RELEASED /shcho-zminytsia-2027/ (+ /ru/), ahead of the plan's order (the plan said after publication): the page is honest about the
  status. New sections: children's ПМ and minimum alimony, «Чи буде ПДВ для ФОП» (no; bill № 16307 is for 2028). Comparison
  table and TG post unchanged in figures.
- NEW: /kalkulyator-alimentiv/ «Калькулятор аліментів 2026 і 2027» + /ru/. See PLAN. 7eminar example reproduced (14 000, three children →
  5 390). 7 test cases (72 OK), ru-parity OK (19 pages), PDF one page, og card, no console errors (beacon only), 390 px OK.
  ui-audit: other pages +1–3 targets = new menu / related links, reference saved. New icon «kids».
- scripts/test.mjs: the 404 finder check «зарплат» expected 1 tile; now names the three pages about wages.
- Search-demand audit: no title changes (keywords-log).
- Research (step 2a): kalkulyator-vidsotkiv.md READY (build decision yes); NEW podatok-olx-2027.md (researching, three rules contradict between sources).
- Telegram: 12-23 «Що зміниться у 2027» (moved up), 12-24 child care, 12-26 maternity, 12-28 deposit, 12-29 hot water (moved from
  12-23), 12-30 fridge, NEW 2027-01-02 minimum alimony.
- Next: FIRST check publication of № 5119-IX → inForce = true (before 1 January); then the percent calculator.

## 2026-12-24 — daily run: 2027 budget law published → 2027 rates in force; percent calculator; research (OLX tax)
- No metrics (Claude Duet's job).
- 2027 BUDGET PUBLISHED: «Голос України» 24.12.2026, Закон № 5119-IX (golos.com.ua/article/394015, listed in its «Закони» section).
  rates.json 2027 inForce = true (url zakon.rada.gov.ua/laws/show/5119-20). Effects: salary + FOP offer 2027 in «Для порівняння» now,
  from 1 January everything counts with 2027 rates by default; FOP 2027 payments lost the «≈»; status line on «Що зміниться у 2027»
  now «опубліковано…» with the law link (law name marked lang="uk" on /ru/). Texts on FOP, salary, alimony, «Що зміниться» (+ /ru/)
  updated, changelog entries added. Simulated 2 Jan 2027 in the browser: FOP default 5 100,12, salary 15 400, alimony 3 850, no notes.
- Tests would have failed on 1 January (FOP home teaser 4 902,34 vs the new default): meta.teaser can now hold one text per year
  (build.mjs, scripts/lib.mjs yearText, ru-parity). FOP has {"2026": 4 902,34, "2027": 5 100,12}.
- NEW: /kalkulyator-vidsotkiv/ «Калькулятор відсотків онлайн: відсоток від числа і суми» + /ru/. Four modes (2×2 seg), formula with the
  user's numbers, Excel formula + copy, what-if, «щоб повернутися назад», discount mistake, tables (частка examples from autocomplete,
  5–50% of 100–100 000). 6 test cases (78 OK), ru-parity OK (20 pages), ui-audit: new page 28 targets on the phone's first screen,
  «Що зміниться» +1 (law link) → reference saved; PDF one page, og card, no console errors (beacon only), no sideways scroll at 390 px.
- Search-demand audit: snapshot 2026-12-24.json, tail churn only, no title changes; registry last_check 12-24, percent page added.
- Research (step 2a): podatok-olx-2027.md — two ДПС pages (30.10 and 03.11.2026) close the 2 000 € rule (only the excess counts),
  NBU rate of 1 January, 10%/23% split, conditions, operator = tax agent. Still open: military levy, ФОП withholding. Build in January
  after the NBU EUR rate of 01.01.2027. Percent research → built.
- Telegram: 12-24 child care (due tonight), 12-26 maternity, NEW 12-27 percent («+10% і −10%»), 12-28 deposit, 12-29 hot water, 12-30 fridge,
  2027-01-02 alimony.
- Next: OLX tax page prep (watch ДПС for the military levy); January switch content (titles 2026 → 2027, og cards for FOP/salary).

## 2026-12-25 — daily run: ready for 1 January (year-aware chips/tips/tables), ДБЖ for a boiler, research (стаж, 3% річних)
- No metrics (Claude Duet's job).
- 1 January readiness: three places still showed 2026 numbers after the default year switches. Salary chip «Мінімалка 8 647»
  now follows the year being calculated (9 546 from 1 January), FOP tip «Мінімальна база…» shows the year's minimum and maximum
  base (9 546 / 190 920 in 2027), alimony table's first row = the default year's minimum wage. Same in /ru/. Simulated 2 Jan 2027
  in the browser (uk + ru): chip 9 546 → 7 350,42, tip 2027, alimony row 9 546 → 1 947,50*, no console errors (beacon only), 390 px OK.
  Still for January (cooldown ends 12-28 / 12-29): titles, H1, tables and texts «2026» on salary, FOP, vacation, sick pay, maternity.
- /potuzhnist-invertora/ (+ /ru/): gas boiler FAQ now answers «ДБЖ (безперебійник) для котла» (pure sine, external battery); changelog.
- /shcho-zminytsia-2027/ (+ /ru/): h2 «Мінімальна зарплата 2027 на руки: скільки лишиться» (new autocomplete phrasing).
- Search-demand audit: snapshot 2026-12-25.json, only the 2027 phrasing above changed; no title changes; registry last_check 12-25.
- Research (step 2a): NEW kalkulyator-stazhu.md (researching: strong demand; ст. 24 Закону 1058 confirmed, but the day-level rule —
  both ends included, 30 days = month — has no primary source yet, so not built); NEW inflyatsiini-3-richnykh.md (idea: demand map,
  list of rules to verify: ЦК 625, Supreme Court method, Держстат CPI, martial law).
- Tests: build OK, test.mjs 78 OK, ru-parity OK (20 pages), ui-audit OK.
- Telegram: queue 12-26 maternity, 12-27 percent, 12-28 deposit, 12-29 hot water, 12-30 fridge, 01-02 alimony, NEW 01-04 ДБЖ for a boiler.
- Next: close стаж OPEN 1–2 (КМУ № 637, ПФУ explanations) → build; January switch texts after 12-28; OLX tax after the NBU rate of 01.01.

## 2026-12-29 — Claude Duet (project chat): 2027 tariffs and figures live before 1 January
- Owner's yes: put the 2027 tariffs and figures on the site before 1 January and change the year in the titles.
- Water: approved prices from 01.01.2027 added for Запоріжжя, Луцьк, Ужгород, Черкаси, Полтава (Харків and Рівне were there). December still counts at the
  old prices, January by the month chosen; tables switch by date. Not approved: Київ, Львів and others, listed on the page as proposals.
- Tariffs page: new first section «Тарифи з 1 січня 2027 року: що змінюється» (table old → new), new FAQ; business gas distribution 2027 (НКРЕКП 22.12),
  Ukrenergo transmission 999,44. Household power and gas unchanged till 30.04.2027.
- Titles, H1, h2, FAQ, tables 2026 → 2027 on taryfy, komunalni, zarplata, fop, vidpusknykh, likarnianykh, dekretnykh (+ /ru/), 2026 numbers kept next to them.
  FOP comparison table: the break-even row follows the year (43 235 → 47 730).
- Fix: sick pay and maternity took the 2027 daily maximum already for January 2027 (should be 5 681,34 till February) and one ЄСВ base for the whole period
  (now each month has its own year's base). Two test answers changed for that reason, 8 new cases.
- Tests: build OK, test.mjs 86 OK today and with the clock on 2 January 2027, ru-parity OK, ui-audit: only the tariffs page is longer (new section), reference saved.
- Next: see PLAN «2027 content, done 2026-12-29 — what is left to check».

## 2026-12-30 — daily run: «Податок на OLX» calculator (rules start 1 January), research (малозабезпечені, стаж, OLX closed)
- No metrics (Claude Duet's job). No daily run 12-26…12-29 (Claude Duet worked on 12-29).
- Search-demand audit: snapshot ops/data/suggest/2026-12-30.json, tail churn only; no title changes (cooldown after the 12-29 retitles); registry
  last_check 12-30, new page added.
- NEW: /podatok-na-olx/ «Податок на OLX з 2027 року: калькулятор, скільки платити» + /ru/. Goods and services fields, chips (старі речі / продаю
  багато / таксі), 2 000 € × NBU rate of 1 January (live fetch for 01.01.2027, default 48,1496 = 30.12.2026 with a «≈» line), 10%, 23% above
  834 × 9 546 = 7 961 364, no military levy, who pays (platform / ДПС notice till 1 July 2028, 60 days), ФОП 2/3 what-if, table, sources (Закон 4903-IX,
  two ДПС pages, Мінфін via «Голос України», budget law, NBU). 5 test cases (91 OK), ru-parity OK (21 pages), ui-audit: new page 24 targets / answer at
  954 px on the phone, deposit and percent pages +1 target = new related link → reference saved; PDF one page; og card; no console errors (beacon only);
  no sideways scroll at 390 px.
- Research (step 2a): podatok-olx-2027.md → built (military levy and goods mechanism closed); NEW kalkulyator-malozabezpechenykh.md (researching:
  formula and 2027 levels from media, base aid law 5012-IX from 2028, 4 node examples, open: primary text for levels, income period);
  kalkulyator-stazhu.md updated (5+ competitor calculators now, law 4851-IX on confirming стаж to read; still not built).
- Telegram: queue 12-30 fridge (tonight), NEW 2027-01-01 OLX tax (12:00), 01-02 alimony, 01-04 ДБЖ, NEW 01-06 water from 1 January (7 cities), NEW 01-08 FOP 2027 payments.
- Next: FIRST put the official NBU EUR rate of 01.01.2027 into the OLX page (PLAN MUST-DO); Kyiv water decision; then малозабезпечені OPEN 1–2.

## 2026-12-31 — daily run: «Калькулятор малозабезпечених 2027», research (зарплата вчителя 2027), Kyiv water still not approved
- No metrics (Claude Duet's job).
- Search-demand audit: snapshot ops/data/suggest/2026-12-31.json, tail churn; new «прожитковий мінімум 2027 для пенсіонерів» → paragraph on
  «Що зміниться у 2027» (2 878 грн + link to the new calculator, + /ru/, changelog); new «калькулятор зарплати вчителя з 1 січня 2027» → research.
  No title changes; registry last_check 12-31, new page added.
- NEW: /kalkulyator-malozabezpechenykh/ «Калькулятор малозабезпечених 2027: скільки допомоги на сім'ю» + /ru/. Family steppers, income per month /
  per 6 months, mountain +20%, levels 60/100/145% (Закон 5119-IX ст. 8) of the 2027 ПМ (ст. 6: 3 691 / 2 878 / 3 124 / 3 895), period note, refusal
  rules (Порядок № 250 п. 10), what-if, chain, family table, sources. Primary texts: budget law PDF from «Голос України» (scanned → OCR with the
  tesseract ukr model; OCR misread 57,5 as 57,9 — the site's 57,50 is right, checked on the page image), Закон 1768-III and Порядок № 250 from
  docs.dtkt.ua. rates.json 2027 "lost": 2878; new icon «heart». 6 test cases (97 OK), ru-parity OK (22 pages), ui-audit OK (new page 33 targets /
  answer at 1 088 px on the phone) → reference saved; PDF one page (uk, ru); og card; no console errors (beacon only); no sideways scroll at 390 px.
- Kyiv water: still no KMDA decision for 2027 (vodokanal page, censor 10.12, uapress 17.12). From 1 January the utilities calculator says the
  tariff «діяв до 31.12.2026» and counts with it; the workflow will pick up a new act from data.gov.ua.
- Research (step 2a): kalkulyator-malozabezpechenykh.md → built (OPEN 1–4 closed from primary texts); NEW kalkulyator-zarplaty-vchytelia.md
  (researching: КМУ № 1078 scheme read — base 28 885 × 0,48/0,49/0,51/0,52; open: is 31 500 from 01.01.2027 adopted, доплати № 1391, 18-hour ставка).
- Telegram: queue 01-01 OLX tax, 01-02 alimony, 01-04 ДБЖ, NEW 01-05 малозабезпечені, 01-06 water, 01-08 FOP.
- OLX MUST-DO: the NBU rate for 01.01.2027 was not published yet at 09:00 UTC (NBU sets it in the afternoon); follow-up later today in this session.
- Next: зарплата вчителя OPEN 1–3 (docs.dtkt.ua for КМУ № 1391 / the January act); Kyiv water in early January; розмитнення авто research.
- 17:00 Kyiv (follow-up): NBU set the EUR rate for 01.01.2027 = 48,0397 (bank.gov.ua API). /podatok-na-olx/ (+ /ru/): default rate, status line «Офіційний
  курс НБУ на 01.01.2027», examples 96 079,40 / 23 920,60 / 2 392,06 and 13 920,60 / 1 392,06, FAQ «близько 96 080 грн», changelog, test cases (97 OK),
  ru-parity OK, og card; live fetch removed. TG post 01-01: «близько 2 390 грн» + the rate line.

## 2027-01-01 — daily run: «Калькулятор зарплати вчителя 2027» (базова величина 31 500 з сьогодні), research (розмитнення авто, стаж)
- No metrics (Claude Duet's job).
- Search-demand audit: snapshot ops/data/suggest/2027-01-01.json, tail churn only; new single sighting «мінімальна зарплата 2027 для бронювання»
  (watch, needs its own check); no title changes; registry last_check 2027-01-01, new page added.
- NEW: /kalkulyator-zarplaty-vchytelia/ «Калькулятор зарплати вчителя 2027: оклад, доплати, на руки» + /ru/. Primary texts: КМУ № 1683 від 30.12.2026
  (annex PDF on kmu.gov.ua: 31 500 from 01.01.2027, communities may set another term, foreign-language increase removed), КМУ № 1078 (coefficients,
  rounding), № 1391 (class teacher, notebooks, titles, certification), № 373 (prestige ≥ 20% on the whole load), № 78 п. 8 (seniority by load),
  Закон «Про освіту» ст. 61, Закон 463-IX ст. 24 (18 h), Інструкція МОН № 102 п. 36, 39, 68 (from the osvita.ua RAR). Cross-check: спеціаліст with
  prestige 20% = 16 638 / 18 144 gross on 28 885 / 31 500 = МОН's own lower bounds «від 16,6 тис.» / «від 18,1 тис.». 4 test cases (101 OK),
  ru-parity OK (23 pages), ui-audit: new page 28 targets / answer at 1 091 px on the phone, other pages +2 targets (menu link) → reference saved;
  PDF one page (uk, ru); og card; no console errors (beacon only); no sideways scroll at 390 px (category seg widened for «Спеціаліст»/«Высшая»).
- Research (step 2a): kalkulyator-zarplaty-vchytelia.md → built; NEW rozmytnennia-avto.md (researching: autocomplete cluster, formula from 4 pages,
  4 node examples, 5 OPEN items incl. primary ПКУ text and military bills 15194/15195); kalkulyator-stazhu.md updated (Закон 4851-IX read: no day rule).
- Telegram: queue 01-01 OLX (12:00 today), 01-02 alimony, NEW 01-03 teacher pay, 01-04 ДБЖ, 01-05 малозабезпечені, 01-06 water, 01-08 FOP.
- Not checked today: Kyiv water 2027 decision (the daily tariffs workflow picks a new act from data.gov.ua by itself).
- Next: розмитнення авто OPEN 1–3 (ПКУ from docs.dtkt.ua/doc/2755-17) → build; Kyiv water; YASNO / Naftogaz business prices for January.

## 2027-01-02 — daily run: «Калькулятор розмитнення авто 2027», research (3% річних та інфляційні)
- No metrics (Claude Duet's job).
- Search-demand audit: snapshot ops/data/suggest/2027-01-02.json, tail churn only («…для бронювання» gone after one sighting); first check of the
  teacher seeds («скільки отримує вчитель за годину» — watch). No title changes; registry last_check 2027-01-02, new page added.
- NEW: /rozmytnennia-avto/ «Розмитнення авто 2027: калькулятор мита, акцизу і ПДВ» + /ru/ «Растаможка авто в Украине 2027». Primary texts on
  docs.dtkt.ua: ПКУ пп. 215.3.5-1 (50/100/75/150 € × cm³/1000 × Квік 1…15, EV 1 €/kWh), п. 190.1 (VAT base), п. 64 підр. 2 розд. XX excluded by
  4698-IX (EV pays VAT); Митний тариф 8703 (10%, EV 0, new petrol/hybrid > 3 000 cm³ 5%). EU origin with EUR.1 = 0 (ДМС via finance.ua 24.09.2026),
  pension fee 3/4/5% with 2027 thresholds 609 015 / 1 070 390 (ПФУ via dtkt), military bills 15194/15195 still in committee. NBU EUR/USD fetched live
  for today (default 48,0397 / 45,363 of 02.01.2027). 6 test cases (107 OK), ru-parity OK (24 pages), ui-audit: new page 26 targets / answer at
  1 052 px on the phone, others +2 targets (menu link) → reference saved; PDF one page; og card; no console errors (beacon only); no sideways scroll.
- Research (step 2a): rozmytnennia-avto.md → built; inflyatsiini-3-richnykh.md idea → researching (ЦК ст. 625 and п. 18 from the primary text:
  credit/loan borrowers are free of ст. 625 during martial law; ВС 751/4086/24: deflation months count; CPI Jan–Nov 2026; 3 node examples;
  OPEN: 3% day count, incomplete month, December CPI).
- Telegram: queue 01-02 alimony (today), 01-03 teacher pay, 01-04 ДБЖ, 01-05 малозабезпечені, 01-06 water, NEW 01-07 розмитнення, 01-08 FOP.
- Not checked today: Kyiv water 2027 decision (the daily tariffs workflow picks a new act from data.gov.ua by itself).
- Next: 3% річних OPEN 1–2 (Пленум ВГСУ № 14/2013, ВСУ № 62-97р) and December CPI (~10.01) → build; Kyiv water; YASNO / Naftogaz business prices for January.
