status: built — 2026-12-22 (released as /kalkulyator-depozytu/ + /ru/; ОВДП left out: no ПКУ subparagraph found again on 12-22; tax rule re-read in dtkt 117070 + novyny.live 20.12.2026, both citing tax.gov.ua 1074399; guarantee re-read on the FG page of a participant bank: 100% incl. interest during martial law + 3 months, then not less than 600 000, FX paid in UAH)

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


## 3+. Checked 2026-12-20

- **Deposit guarantee (ФГВФО).** 100% of individuals' and FOP deposits (incl. FX, card balances, accrued interest) during
  martial law and 3 months after it ends; after that up to 600 000 грн; EU-style 100 000 EUR planned from January 2028
  (not adopted). Sources: finance.ua 13.02.2026 https://news.finance.ua/ua/hroshi-v-banku-yaki-sumy-harantuye-derzhava-i-yak-ih-povertayut
  («На період воєнного стану та протягом трьох місяців після його завершення … 100% гарантія»; «до 600 тисяч гривень»);
  thepage 11.12.2026 https://thepage.ua/ua/news/ukrayina-skasuye-povnu-garantiyu-depozitiv («із січня 2028 року»).
  Law of 2022 (Закон № 2473-IX per memory — NOT verified; cite fg.gov.ua or zakon.rada before printing the number).
  → FAQ «Чи гарантує держава мій депозит?» and a .note when the sum is > 600 000 (only "після воєнного стану" wording).
- **ОВДП.** kurs.com.ua 09.12.2026 https://kurs.com.ua/novost/1491769-depozit-abo-ovdp-nabagato-vigidnishe-vklasti-groshi-u-grudni :
  «їхній дохід не оподатковується ПДФО та військовим збором»; thepage 27.02.2026 https://thepage.ua/ua/news/ovdp-u-2026-roci-dohidnist-struktura-portfelya-ta-yak-kupiti-v-diyi :
  «не сплачується ні ПДФО, ні військовий збір». Neither cites ПКУ (2015 buhplatforma: пп. 165.1.2 — old). Use only as a
  one-line what-if «ОВДП під ту саму ставку дали б X без податку» with these sources, or find the ПКУ subparagraph first.
  Auction 08.12.2026 (kurs): 406 days 15,00%, 833 days 16,07%; FX ОВДП ≈ 3%.
- **Bank rates (context, early Dec 2026, kurs citing UIRD):** UAH 3 months 14,10%, 6 months 14,79%, 9 months 14,96%,
  12 months 14,37%; top 12-month offers up to 16–17,5%. → default rate **14%** (round, below UIRD, no bank named).
- **FX deposits.** Tax withheld at accrual, converted to UAH at the NBU rate of the accrual date and paid in UAH (NBU letter
  22.08.2014 № 12-111/46867, via dtkt 30365 — old, logic still ПКУ-consistent). Net in currency = 77% of interest for the
  user anyway → launch UAH-only; a currency select adds nothing except the symbol. Skip.
- **Day count (decision).** Banks accrue by actual days / 365 (366): 6 months 181 days → 6 942,47 vs months/12 → 7 000 (0,8%).
  Use months ÷ 12 for the calculator (people think in months), say «банк рахує за днями, різниця до 1%» in «Як рахуємо»;
  capitalization monthly at rate ÷ 12.

## 5+. Examples at the chosen default (node, 2026-12-20)

5. 100 000 грн, 14%, 12 months, payout/at the end: interest 14 000; ПДФО 2 520; ВЗ 700; net 10 780 (net yield 10,78%).
6. Same, monthly capitalization (tax each month, net capitalized): gross 14 712,86; net 11 328,89; balance 111 328,89.
7. 100 000, 14%, 6 months: months ÷ 12 → 7 000 gross; actual 181/365 → 6 942,47 (the «≈» note).
8. ОВДП 15% for 406 days on 100 000: 16 684,93 without tax (what-if only, see above).

Build plan: first screen sum / rate / term chips 3·6·12 / seg payout|capitalization; result net, dl gross / ПДФО / ВЗ /
balance / net yield %; split bar; chain; what-if «з капіталізацією було б» and «ставка +1 п.п.»; compare two offers (credit
page pattern); table 50 000–500 000 × 3/6/12 months at 14%; FAQ tax / declaration / guarantee / capitalization;
4 test cases = examples 1, 2, 5, 6. TG post = section 6 with the 14% numbers (10 780 / 11 328,89).

## After release (2026-12-22)
- Russian autocomplete (hl=ru): «калькулятор депозита» (+монобанк, приват, пумб, а банк, ощадбанк, «с пополнением», райффайзен,
  моно, онлайн), «налог на депозиты 2026 / в украине / 2027», «расчет депозита с капитализацией», «депозит с капитализацией
  и без разница». Idea for later: monthly top-up field («с пополнением») in a folded block — only if SC shows the demand.
- Law number of the 100% guarantee: dtkt 75635 (01.04.2022) names bill 5542-1 only → not printed on the page.
