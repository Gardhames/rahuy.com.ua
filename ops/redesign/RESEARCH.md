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
