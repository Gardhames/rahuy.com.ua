status: researching — 2026-12-19 (tax 18% + 5% and bank-as-agent confirmed by 3 sources from 07–08.12.2026 based on a DPS note; open: date/law of ВЗ 5% on deposits, ОВДП exemption in 2026, FX deposits, current bank rates)

# Калькулятор депозиту: скільки на руки після податків

Task: money. Slug: `kalkulyator-depozytu`. Icon: new «piggy» or reuse a money icon. Next: kredyt-rozstrochka (the opposite
direction), zarplata-na-ruky. Plan item: «депозит з податками (ПДФО 18% + ВЗ 5% на відсотки, капіталізація)».

## 1. Search intent (Google autocomplete uk/UA, 2026-12-19)

- «калькулятор депозиту»: приватбанк, моно, ощадбанк, а банк, пумб, приват, онлайн, «слава героям», райффайзен.
- «депозит калькулятор»: монобанк, моно, пумб, ощадбанк, приватбанк, онлайн, бцк.
- «розрахунок депозиту»: калькулятор, приватбанк, моно, онлайн, ощадбанк, формула, пумб, а банк.
- «податок на депозит»: фізичних осіб, 2026, приватбанк, в україні, «який податок на депозит», «податок на депозитний дохід становить».
- «скільки податку з депозиту», «скільки відсотків податку знімають з депозиту».
- «депозит з капіталізацією»: відсотків, калькулятор, «що таке депозит з капіталізацією»; «калькулятор депозиту з капіталізацією».
- «відсотки по депозиту»: в банках україни, приватбанк, ощадбанк, в доларах; (ФОП/юрособи/проводки = other intents).
- ОВДП: «овдп калькулятор» (+монобанк, приватбанк, сенс, райффайзен, ощадбанк), «дохідність овдп (2026, в доларах, в євро)»,
  «розрахувати дохідність овдп», «овдп депозит» (comparison intent).
Head demand is bank-branded (people use each bank's own calculator). Our angle = bank-neutral: any rate, term, payout vs
capitalization, taxes shown explicitly, «на руки», compare two offers (pattern from the credit page) and maybe ОВДП
(not taxed? — VERIFY) as the what-if. Don't put bank names in title; bank names may appear in FAQ only as "any bank" text.

Proposed:
- title (≤60): «Калькулятор депозиту: дохід після податків і капіталізація» (57)
- H1: «Калькулятор депозиту з податками»
- description: «Скільки заробите на депозиті на руки: ставка, строк, виплата щомісяця або капіталізація. Мінус ПДФО 18% і
  військовий збір 5%, які утримує банк.» (≈150)
- card: «Депозит» / «Скільки дадуть відсотків на руки після податків»
- h2: «Як розрахувати дохід за депозитом: формула»; «Податок на депозит 2026: 18% + 5%»; «Депозит з капіталізацією чи
  з виплатою щомісяця»; «Депозит: таблиця доходу» (sum 10 000–500 000 × term); «Депозит чи ОВДП» (only if verified);
  «Джерела».
- FAQ: «Який податок на депозит у 2026 році?»; «Скільки на руки з депозиту 100 000 грн під 13,5%?»; «Чи треба
  декларувати відсотки з депозиту?» (no, bank is the tax agent); «Що вигідніше: капіталізація чи виплата щомісяця?».

## 2. Competitors (2026-12-19)

- Bank calculators (Privat, mono, Oschad, PUMB, A-bank): only their own rates; most show interest before tax or a single
  «на руки» line without the split.
- minfin/finance.ua deposit pages: rate tables + simple calc; tax often a footnote.
- dtkt/7eminar/buhplatforma (07–08.12.2026): tax explainers with one example (50 000 → 5 000 interest → 3 850 net), no calculator.
Our gap: neutral calc + explicit tax per month + capitalization math done right (tax withheld at accrual, so only the net
part is capitalized) + effective net yield in % (the number people should compare).

## 3. Rules and figures

Sources: DT = dtkt 117070 (08.12.2026) https://news.dtkt.ua/taxation/pdfo/117070-vidsotki-za-depozitom-u-2026-roci-dps-podatkovi-naslidki-ta-deklaruvannia-doxodu ;
7E = 7eminar 27186 (07.12.2026) https://7eminar.ua/news/27186-podatki-z-depozitu-u-2026-roci-ci-potribno-splacuvati-samostiino ;
BP = buhplatforma 132998 (07.12.2026) https://buhplatforma.com.ua/news/132998-podatky-z-depozytiv-23-skilky-koshtiv-otrymuiut-vkladnyky ;
all three retell a DPS explanation (tax.gov.ua news 1074399 / dn.tax.gov.ua 1074459 — open these primary pages next time).
- Rates 2026: ПДФО 18% + військовий збір 5% = 23% of the interest (DT, 7E verbatim). Principal not taxed.
- The bank withholds both at accrual, also when interest is capitalized (DT verbatim «зокрема й тоді, коли відсотки
  капіталізуються»). → capitalization compounds only the net interest.
- No declaration needed when a Ukrainian bank was the tax agent (DT); same for credit-union deposits.
- Example (DT = 7E = BP): 50 000 deposit, 5 000 interest → ПДФО 900, ВЗ 250, net 3 850 (node OK).
- ВЗ 5% since 01.12.2024: Закон № 4015-IX (dtkt 93627 «новою ставкою ВЗ 5% діятиме з 1 грудня», dtkt 94538 «30 листопада
  закон опубліковано», ligazakon buh 232365 «військовий збір за законом 4015»); applies to deposits (fraza.ua headline
  «Підвищення військового збору до 5% стосуватиметься банківських депозитів»). Previous rate 1,5% = from memory, check the
  dtkt 94566 DPS explanation before printing any «раніше» line. Article text itself not opened (zakon.rada closed to fetcher).
- OPEN: ОВДП income (incl. військові облігації) exempt from ПДФО and ВЗ in 2026? Only a 2015 article found (outdated,
  buhplatforma 1771). Need tax.gov.ua / ПКУ пп. 165.1.x current text. Without it: no ОВДП section.
- OPEN: FX deposits — tax withheld in currency or UAH at the NBU rate on accrual date? Need DPS/ПКУ source.
- OPEN: day count — most UA banks accrue by actual days / 365 (366); show «≈» for monthly = rate ÷ 12, or offer both?
  Check 2–3 bank deposit agreements (public offer PDFs) before deciding.
- Context only (not a page figure): NBU key rate 16,5% (buhplatforma sidebar 18.12.2026); Privat UAH deposits up to 13,5%
  (dtkt related link, date not checked).

## 4. Inputs, defaults, edge cases

First screen: сума 100 000 грн; ставка 13,5% річних; строк chips 3/6/12 міс. (field 1–60); seg «Виплата щомісяця |
Капіталізація | В кінці строку». Collapsed: валюта (UAH/USD/EUR, only after FX rule verified), поповнення щомісяця, «ставка
вже після податків?» (some ads show net) — maybe skip.
Result: big = дохід на руки за строк; dl: нараховано відсотків, ПДФО 18%, ВЗ 5%, сума в кінці строку, ефективна дохідність
на руки % річних, щомісяця на руки (payout mode). Split bar: на руки / ПДФО / ВЗ. Chain: відсотки → −ПДФО → −ВЗ → на руки.
What-if: «З капіталізацією було б …» / «Якби ставка на 1 п.п. вища»; compare two offers (saved list like credit page).
Edge: term < 1 month; rate 0; very large sums (Фонд гарантування limit 600 000 грн? — under martial law full guarantee
of deposits — VERIFY, could be a useful note).

## 5. Worked examples (node, 2026-12-19; each tax rounded to a kopeck)

1. 100 000 грн, 13,5%, 12 months, simple (payout or at the end): interest 13 500; ПДФО 2 430; ВЗ 675; net 10 395.
2. Same with monthly capitalization (tax withheld each month, net capitalized, monthly = rate ÷ 12): gross 14 162,14;
   net 10 904,84; balance 110 904,84 → 10,90% net a year.
3. 50 000, 12%, 6 months, actual 182 days / 365: interest 2 991,78 → net 2 303,67.
4. DPS example: 5 000 interest → 900 + 250 → 3 850.

## 6. Telegram post idea

«Банк обіцяє 13,5% на депозит, а на руки буде 10,4%: 23% відсотків забирають ПДФО і військовий збір. Із 100 000 грн за рік
нарахують 13 500 грн, отримаєте 10 395. З капіталізацією щомісяця 10 905 грн.» + link.
