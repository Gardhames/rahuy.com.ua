# Redesign research (2026-12-10, owner /goal: 3 design variants — interface, usability, retention)

Saved as I go so a cut-off session doesn't lose it.

## What keeps visitors on competitor calculator sites
- Omni Calculator (loan): fast tool first, then deep content below: plain-language result sentences, share/reload/clear next to result,
  "did this solve your problem?" yes/no, related-tool tags + "52 similar calculators", author + reviewer bios with credentials and cited
  sources, table of contents, explanatory article, glossary, 4 worked scenarios, inline cross-links. Dwell = glossary + scenarios + cross-links.
- Calculator.net (home): a working scientific calculator above the fold, search under it, 4 category blocks with visible tool names,
  "free, no registration", error-report invite. Gaps: no popular/featured tools, no task-based entry ("compare loans"), no return hooks
  (saved results, new-tool notices).
- Bankrate (mortgage): "On this page" jump menu, live-updating monthly payment, amortization behind a tab, how-to steps (too long, push the
  tool down), formula + what-if scenarios + worked example, CTA box to compare rates, "What to consider next", related calculators list.
- NN/g recommendations: modules buried at the bottom get missed; place them high (right after the main content); narrow, clearly
  labeled groups beat one broad list; say why something is recommended; immediate response builds trust.
- UA competitors for FOP (monobank knowledge base, i.factor.ua, buhgalter911, 7eminar, taxravens): calculator embedded in an article
  with deadlines/limits; 7eminar lets you switch year 2026/2027 — useful in December. Most are inside heavy media sites with ads.
- Earlier (2026-12-06, see CLAUDE.md): NN/g 10-second decision, people read 20–28% of words; users work forward and backward;
  CalculatorSoup worked examples + shareable links; Wise headline result line; Minfin power calc cluttered.

## Retention levers to design for
1. Answer in the first screen (prefilled, live). 2. Next step right under the result, narrow and explained ("because you counted X").
3. Journeys across tools (outage prep: inverter power → battery → router). 4. Depth below: examples, glossary, sources, dates.
5. Return hooks: recent calculations (localStorage), "what changed" / new tools, Telegram. 6. Feedback "did it help?". 7. Search + task entry on home.

## Variants (prototypes in src/redesign → https://rahuy.com.ua/redesign/, noindex)
- A «Кнопки» — tool-first, pocket-calculator brand pushed further: home = search + keypad grid by life task; calc = compact form,
  sticky LCD answer, "Далі" chain cards under the answer, recent calculations.
- B «Довідник» — content-led like Omni/Bankrate: calc embedded in a guide with sticky TOC, worked examples, glossary tips,
  reviewed-by/sources block, topic hubs on home.
- C «Помічник» — scenario wizard: home asks "що сталося?"; calc asks one question per step with big answers, ends with a plan
  card (amounts + deadlines + next tool), journeys combine calculators.

## Round 2 (2026-12-10 16:10, owner: "analyze competitors fully, take the best features, dig into literature, restructure")
### Literature so far
- Liu, White, Dumais (MSR, SIGIR'10) via NN/g: dwell time follows Weibull; 99% pages "negative aging" — first ~10 s decide;
  pages that survive the screening keep users. => answer + credibility in the first screen.
- NN/g 12 recommendations for calculator & quiz tools: SEO title with "калькулятор"; embed tool in the page and load fast;
  only essential inputs, rough values OK ("ballpark figures are fine"); no registration; results immediately, update live;
  easy adjust + reset; explain why an input matters; clarify inputs in context (examples, typical values, definitions,
  but long explanations overwhelm); interpret outputs with a framework users can act on (Voya user planned to return);
  avoid misleading defaults (mortgage default property tax 4× local typical scared a user off); reveal the algorithm.
- NN/g calculator expectations: rough numbers first, forward and backward use. NN/g 3 calculator types: conversion,
  prediction, recommendation — frame outputs around the user's task.
- GOV.UK "one thing per page" (GDS research, Register to vote/Verify): simplest one-question pages work best as a start,
  esp. low-confidence users and mobile; hint text; details component for help relevant to a subset.
- Google/Univ. Basel (Tuch et al. 2012): first impression within 50 ms (Lindgaard 2006); low visual complexity + high
  prototypicality = most attractive. => keep pages calm, look like a calculator site.
- Google/SOASTA: bounce probability +32% from 1 s to 3 s load; more page elements => lower conversion.
- Stanford web credibility (Fogg 2002): easy to verify (citations), real organization, contact, useful + easy, updated
  recently (show review date), restraint with promo, avoid errors of all types.
### Competitors (round 2, via search; direct fetches paused — owner away, app needs per-site approval)
- NerdWallet calculator hub: "built and reviewed by writers and editors", "Always up to date: rates, limits and formulas
  reviewed regularly"; calculators embedded in relevant pages (NN/g cites its debt-consolidation calculator).
- MoneySavingExpert (UK's biggest consumer site): success "powered by" the weekly Money Tips email (9M+ active recipients);
  tools (Income Tax Calculator, Budget Planner) + deep guides; avg session ~6 min (Semrush). => our Telegram = weekly digest.
- Wise / Xe: free rate alerts by email/push — the converter becomes a reason to come back. => "notify me when tariffs/
  rates change" (Telegram channel now; personal alerts later need a backend).
- German salary calculators (finanz.de, fuer-gruender.de, test.de): live update as you type; monthly + yearly columns;
  2026 vs 2027 side by side in December; worked scenarios ("switch health insurer", "plan a bonus"); list of common amounts.
- UA: Minfin power calc — device library by category (communications, computers, kitchen, appliances, lighting, heating,
  media, tools), outputs Wh, running W, surge W; page topped by app-install + credit ad banners (clutter). Minfin deposit
  calc = gateway to offers ("21 deposits fit"), shows update date and ratings. finance.ua salary calc: forward+reverse,
  but snippet shows military levy 1.5% (stale; 5% since 12/2024) => our dated, sourced numbers are an edge.
  bankchart: utility calculators + tariff pages per city (A–Я index). dom.ria: utility calculators incl. subsidy.
  mon.gov.ua teacher salary calc uses "i" info icons on every input. Outage-power calculators in UA media recommend
  concrete station models (EcoFlow) — recommendation-type output; future affiliate fit.
### More literature (round 2)
- NN/g information scent: users pick links by label + accompanying text + context; vague labels ("Більше") have low scent.
- NN/g "Optimize for return visits, not bounce rate": a short successful one-page visit is fine; track returning users.
- Baymard: numeric keyboards (inputmode) cut typos; touch keyboard takes ~50% of a portrait screen; labels above fields,
  never inline-only placeholders; inline validation without premature errors.
- NN/g sticky headers: increase discoverability but must stay small; Smashing: with forms on mobile the keyboard takes up
  to 60% — keep at most one small sticky element. => ONE compact sticky answer strip at the TOP on mobile, header scrolls away.
- NN/g tooltips: never for info vital to the task; brief and helpful; keyboard-accessible; tap on touch.
- GOV.UK step-by-step navigation (multi-step journeys shown as numbered steps) — fits outage prep (inverter → battery → router).

## Decisions: what goes into the live redesign ("Рахуй 2", 2026-12-10)
Structure (restructuring):
1. Three situations as the site's spine, used on home, in the menu and breadcrumbs: «Коли вимикають світло», «Гроші й
   податки», «Дім і комуналка» (labels in users' words = information scent). meta.task on every page.
2. Menu sheet "Усі калькулятори" in the header on every page: grouped by situation, each tool with one-line scent text,
   type-to-filter. Header itself not sticky.
3. Journeys (GOV.UK step-by-step): outage = 1 інвертор → 2 акумулятор → 3 роутер, strip near the top of those pages.
4. "Далі" next steps right under the result (NN/g: high placement, say why), from meta.next [{slug, why}];
   bottom "Інші калькулятори" stays as the full fallback list.
5. Return hooks: «Ви рахували» recent calculations (localStorage, this device only) on home + in the menu;
   FOP deadlines → calendar file (.ics) with a link back; Telegram CTA framed as alerts ("змінились ставки/тарифи — напишемо").
Page template:
6. Trust byline under H1: «Перевірено <дата> · джерела» (Stanford: show recent review, easy to verify).
7. Mobile: compact answer strip pinned at the TOP while the result card is off screen (replaces bottom bar: keyboard).
8. Info tips only for supplemental explanations of jargon (ПДФО, ЄСВ, ККД, глибина розряду, реальна ставка).
Home:
9. Hero = "= що рахуємо?" filter + situation chips; «Ви рахували»; situation sections with live example values;
   journey for outages; Telegram as weekly digest/alerts; «Останні зміни»; «Звідки цифри».
Skip (for now): feedback yes/no (no backend — would be fake), personal alerts (needs backend), hub pages (thin with
2–3 tools each), 2027 numbers (law not adopted), social-proof counters (no honest data).
