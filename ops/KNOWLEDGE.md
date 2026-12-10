# Knowledge base for daily runs (started 2026-12-10)

Facts, demand data and dates collected for future work. Keep it current: when a fact here changes, fix the line and
put the check date. Raw data: ops/data/demand-2026-12-10.json (Google autocomplete, uk/UA, 25 topics × 3–5 seeds).
Site audit with measurements: ops/AUDIT-2026-12-10.md.

## 1. Where the site stands (2026-12-10)

- Indexed (GSC URL inspection): home, akumulyator-invertor, kalkulyator-fop, kredyt-rozstrochka, router-vid-poverbanka,
  zarplata-na-ruky. Not yet known to Google: kalkulyator-komunalnykh-posluh, taryfy-komunalni-posluhy, pro-sait
  (potuzhnist-invertora was not in the 08:44 sitemap run; will appear in tomorrow's check).
- Search: first impressions only (credit page avg position ~17, one query «калькулятор розстрочки» at 43).
- Real visitors: a few per day (UA, mobile ≈ 60%); US traffic is mostly bots. Telegram: 4 subscribers.
- Lighthouse mobile: performance 97–100, accessibility 96–100, best practices 100, SEO 100 (see audit).

## 2. Demand map: what people type (autocomplete 2026-12-10)

Signal = how many distinct completions Google offers and whether year variants («2026», «2027») appear.
"~" = the seed itself.

| Topic | Strong phrasings | Fits | Effort | Notes |
|---|---|---|---|---|
| ПДВ | калькулятор пдв (онлайн, 2026, 20/14/7), виділити пдв з суми, розрахунок пдв від суми / формула, як порахувати пдв 20 відсотків | money | low | evergreen, no yearly law changes; both directions (add / extract) |
| Генератор | розхід палива генератора 2/2.5/3.5/5/5.5/7/10 кВт, яка потужність генератора для будинку / холодильника, генератор для газового котла (правильна синусоїда) | light | medium | fits the outage journey (step after inverter); needs fuel per kW·h table from manufacturers |
| Аліменти | калькулятор аліментів 2026, мінімальні аліменти 2026/2027 (на дитину, на двох дітей, таблиця), індексація аліментів | money | medium | minimum = 50% of the child's ПМ (СК ст. 182); ПМ for children comes from the budget law → rates.json |
| Відпускні | калькулятор відпускних 2026 (онлайн, при звільненні, вчителя, компенсація невикористаної відпустки), розрахунок відпускних 2026, як розрахувати відпускні (приклад) | money | medium | Порядок № 100 (12 months average); «при звільненні» is a big sub-intent |
| Лікарняні | калькулятор лікарняних 2026 (днів, для ФОП), розрахунок лікарняних (менше 6 місяців, новоприйнятому), скільки оплачується лікарняний | money | high | insurance-stake %, first 5 days by employer, cap; many edge cases |
| Декретні | калькулятор декретних 2026 (ФОП), декретні виплати 2026/2027 (непрацюючим, для ФОП), скільки платять декретні | money | high | FOP case is popular; depends on ЄСВ paid |
| Депозит | калькулятор депозиту (bank names dominate), податок на депозит 2026 (18% + 5%), відсотки по депозиту (в доларах) | money | low | our angle: «скільки отримаю після податків», no bank rates to maintain |
| ОВДП | калькулятор овдп (bank names), дохідність овдп (в доларах, в євро, 2026), як купити овдп | money | medium | ОВДП income is tax-free → «ОВДП чи депозит» comparison is a strong angle |
| Розмитнення авто | розмитнення авто калькулятор 2026 (з європи, з сша, електромобіля, гібрида, для військових) | money | high | very competitive (customs, Дія, many calculators); acciz by engine + age, мито 10%, ПДВ 20%; check customs.gov.ua |
| Прилади: споживання | скільки споживає холодильник (за добу, в місяць), бойлер 50/80/100 л в місяць, обігрівач (масляний, керамічний), скільки коштує кіловат світла | home / light | low | a «скільки коштує робота приладу на місяць» calculator reuses our power tariff 4,32 грн |
| Starlink | скільки споживає старлінк (міні, 3 покоління), старлінк (міні) від повербанка / акумулятора | light | low | official: Mini 20–40 W avg, 15 W idle, needs USB-PD 100 W (20 V/5 A); Standard (Gen 3, with router) 75–100 W; Standard Actuated 50–75 W; V5 35–50 W (starlink.com support articles, checked 2026-12-10). Candidate rows for battery/inverter/router calcs |
| ДБЖ для котла | дбж для котла (з акумулятором, правильна синусоїда, lifepo4, 500 Вт), бесперебійник для газового котла | light | low | the inverter page mentions ДБЖ; add the phrasing to an H2/FAQ there |
| Зарядна станція | скільки пропрацює / на скільки вистачить зарядної станції (600 Вт) | light | low | small volume; covered by the battery calculator if we add «зарядна станція» as a battery type (Wh input) |
| Мінімалка 2027 | мінімальна зарплата 2027 (на руки, чистими, таблиця), єсв 2027, єдиний податок 2027 (1/2/3 група), прожитковий мінімум 2027, ліміти фоп 2027 | money | — | page shcho-zminytsia-2027 (draft) + salary/FOP year switch cover this; release when the law is signed |
| Військовий збір | військовий збір 2026 (1/2/3 група, фоп, сума, із зарплати), калькулятор пдфо та військового збору | money | — | FOP + salary pages cover it; use these phrasings in FAQ |
| Субсидія | калькулятор субсидії 2026 (на тверде паливо, на оренду, впо) | home | high | formula is complex and changes; skip unless done properly |
| Пенсія / стаж | калькулятор пенсії (за віком, військовим, по інвалідності), калькулятор стажу (по трудовій книжці) | money | high | stage calculator is simple (dates), pension is not |
| Паливо | калькулятор витрати палива (на 100 км, генератора), вартість поїздки | money | low | off our three situations except generator fuel |
| 3% річних / інфляційні | калькулятор 3 річних та інфляції, пені (подвійна облікова ставка НБУ), індекс інфляції 2026 | money | medium | needs monthly CPI from Держстат; audience: lawyers, debt claims |
| Опалення | скільки коштує опалення в києві / львові / дніпрі, калькулятор вартості опалення | home | medium | heating tariffs per city would extend the tariffs page |
| Автоцивілка | калькулятор автоцивілки 2026 (insurer names) | money | high | insurers' own prices, skip |

**Suggested order for new calculators** (demand × fit × effort × risk): 1) ПДВ, 2) генератор (winter outages; next step of
the light journey), 3) скільки коштує робота приладу / споживання техніки, 4) аліменти (ties to 2027 ПМ), 5) відпускні,
6) депозит + ОВДП comparison, 7) лікарняні/декретні, 8) розмитнення. Starlink rows and «ДБЖ для котла» phrasing are
small additions to existing pages (verify numbers first).

## 3. Calendar 2026–2027: what changes and what to do

| When | What | Action | Source |
|---|---|---|---|
| any day now | Law «Про Державний бюджет України на 2027 рік» (bill № 16000, adopted by the Rada 2026-12-10) signed and published | rates.json 2027 inForce=true + url; release shcho-zminytsia-2027; keywords.json; TG post | zakon.rada.gov.ua (search «Про Державний бюджет України на 2027 рік») |
| 2027-01-01 | МЗП 9 546 грн (57,50/год); ПМ працездатних 3 691; загальний ПМ 3 559; ЄСВ min 2 100,12; ЄП 1 гр ≤ 369,10, 2 гр ≤ 1 909,20; ВЗ 1–2 гр 954,60; limits 1 594 182 / 7 961 364 / 11 140 182; ПСП 1 845,50, limit 5 170 | calculators switch by date via rates.json; change «2026» in titles in January (with cooldown) | budget law; dtkt/ligazakon summaries of № 16000 |
| 2027-01-01 | Water tariffs change in Харків, Рівне (decisions in tariffs.json; switch automatically) | check other cities' 2027 decisions in January | tariffs page sources |
| 2027-01-20 / 02-09 / 02-19 | FOP 3 group: ЄСВ for Q4 2026; declaration; ЄП + ВЗ | TG reminder posts a week before | FOP page (payment schedule) |
| 2027-03-01 | FOP 1–2 group annual declaration for 2026 | TG reminder late February | FOP page |
| 2027-04-30 | End of fixed household prices: power 4,32 грн/кВт·год (КМУ № 483, extended by № 1245 of 07.10.2026), Naftogaz «Фіксований» gas 7,96 грн/м³ | watch from late March for the next decision; update tariffs.json, utilities defaults, teasers | kmu.gov.ua, naftogaz.com |
| monthly | YASNO business power price, Naftogaz business gas price | update tariffs.json | yasno.ua, naftogaz.com |
| January 2027 | NERC gas distribution tariffs for 2027 | update table | nerc.gov.ua |
| 2028-01-01 (proposed) | VAT registration for single-tax FOP with turnover > €85 000 (≈4,2 млн грн at NBU rate on 1 Jan). Not in force; in 2027 FOPs keep current rules. Law № 5064-IX (bill 16037-д, signed 2026-11-26) only simplifies VAT administration (quarterly VAT returns option) | mention on FOP / 2027 pages only after a law is adopted, with the zakon.rada.gov.ua link | news (dev.ua, life.kyiv.ua, speka.ua, 2026-11/12), re-check monthly |
| NBU | Key policy rate 16% since 2026-09-18 (raised); NBU expects easing from Q2 2027. 2027 meeting dates: bank.gov.ua → Монетарна політика → графік засідань | needed for penalty («подвійна облікова ставка») and deposit pages | bank.gov.ua |
| 2027-11 | Domain auto-renew is OFF (expires ~2027-12-06) | remind the owner | NIC.ua |

## 4. Competitors seen in search (2026-12-10)

- Battery runtime: mostly articles (mezha, telegraf/ARTLINE, thepage, fraza, itc) and shop blogs; no strong dedicated
  calculator in the top results → our calculator is the differentiator. Facts they push: usable capacity after BMS,
  inverter efficiency, idle draw of the inverter (1 kW ≈ 10–20 W, 2 kW ≈ 20–40 W per PowMr).
- FOP: buhgalter911 (calc_fop_tax), i.factor.ua calculator, 7eminar (has a 2026/2027 year switch), dtkt articles, dou.
  Strong domains; our edge is the plain answer + payment calendar + .ics reminders + currency income at the NBU rate.
- Utilities / tariffs: bankchart.com.ua (tariffs by city, monthly page), dom.ria.com (ЖКГ calculators incl. subsidy),
  minfin.com.ua. Our edge: every tariff with the decision link and date.
- Credit: minfin, bankchart, finance.ua, bank calculators. Our edge: real annual rate with commissions, «0%» exposure.

## 5. Data sources (official, free)

- NBU exchange rates API: `https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?valcode=EUR&date=YYYYMMDD&json`
  (CORS allowed, used live by the FOP page).
- data.gov.ua: KMDA tariffs dataset (used by scripts/fetch-tariffs.mjs).
- OREE day-ahead market prices (used daily for the tariffs page).
- zakon.rada.gov.ua (laws, budget), tax.gov.ua (ДПС explanations), nerc.gov.ua (gas distribution, water for big
  utilities), customs.gov.ua (car customs), Держстат (CPI for inflation-based calculators), starlink.com support
  (power specs).

## 6. Content ideas for Telegram (seasonal)

- Dec–Feb: outages. Fridge/boiler runtime on 100 А·год, Starlink Mini from a 100 W powerbank, «чи встигне зарядитись»
  between 4-hour outages, generator fuel per hour.
- January: what changed on 1 January (МЗП 9 546 → на руки 7 350,42; ФОП 2 група 4 963,92 per month).
- February: FOP declarations and payment dates; currency income at the NBU rate.
- March–April: what happens after 30 April to power and gas prices (only verified facts).

## 7. UX lessons (from this audit and the owner's feedback)

- People do not scroll long pages: reading sections fold under clear H2s; FAQ folds; one compact list of other calculators.
- Keep the answer on the first phone screen (sticky strip) and keep new extras collapsed (ui-budget).
- Long lists of links (sources, changelog) fold or show only the latest few.
- Every table must keep its first column and header row visible while scrolling; keyboard users need tabindex on
  scrollable tables.
- Fonts are most of the page weight: subset to the characters we use, one file per family, both preloaded.
