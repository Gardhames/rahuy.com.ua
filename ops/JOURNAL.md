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
