status: built — 2026-12-19 (released as /kalkulyator-dekretnykh/ + /ru/; days input + chips 126/140/180, ЧАЕС 180 days confirmed: buhplatforma 7282 22.04.2026, ФСС via kmu.gov.ua 05.08.2022, ПФУ Вінниця via prokadry 29.02.2024; FOP ЄСВ during the leave left neutral)

# Калькулятор декретних 2026 (працюючим і ФОП)

Task: money. Slug: `kalkulyator-dekretnykh`. Icon: reuse «med» (added 2026-12-18) or new «baby». Next: kalkulyator-likarnianykh
(sick pay, the page already has a short «А декретні?» section → link it once this page is live), kalkulyator-fop.

## 1. Search intent (Google autocomplete uk/UA, 2026-12-18)

- «декретні»: виплати 2026, виплати, фоп 2026, виплати непрацюючим 2026, виплати для фоп, виплати 2027, для працюючих,
  2026 для працюючих.
- «калькулятор декретних»: 2026, фоп 2026, фоп, виплат, 2025, онлайн, «калькулятор розрахунку декретних».
- «декретні 2026»: фоп, для працюючих, розрахунок, сума, для непрацюючих, «мінімальні декретні 2026», «декретні лікарняні 2026».
- «розрахунок декретних»: 2026, 2026 приклад, для фоп 2026, калькулятор, «якщо стаж менше 6 місяців».
- «скільки платять декретні»: якщо не працюєш, непрацюючим, «скільки місяців / за скільки днів платять декретні».
- «як розрахувати декретні»: калькулятор, фоп 2026, виплати 2026, «якщо з декрету в декрет», військовослужбовцям.
- «декретні фоп»: 2026, як оформити, 2026 розрахунок, 2 група 2026, 3 група, 2026 сума, 2027.
- «лікарняний по вагітності та пологах»: 2026, коли готовий до сплати, під час відпустки по догляду, розрахунок, оподаткування, фоп.
Sub-intents: (a) employee: how much for 126 days; (b) FOP: from ЄСВ paid (strong: half of all suggestions mention ФОП);
(c) minimum / «сума» (people want one number); (d) стаж < 6 months; (e) non-working mothers (other benefit, соцзахист —
OUT of scope, one sentence + no figure unless verified); (f) «з декрету в декрет» (period shifts back; FAQ later).

Proposed:
- title (≤60): «Калькулятор декретних 2026: для працюючих і ФОП» (46)
- H1: «Калькулятор декретних 2026»
- description: «Скільки декретних заплатять за 126 днів: середня за 12 місяців, мінімум 35 792,82 грн, для ФОП зі сплаченого
  ЄСВ, стаж менше 6 місяців. Без податків.» (≈150)
- card: «Декретні» / «Скільки заплатять за 126 днів працюючій мамі і ФОП»
- h2: «Як розрахувати декретні: формула і приклад»; «Декретні для ФОП: рахуємо з ЄСВ»; «Мінімальні і максимальні декретні
  2026»; «Скільки днів оплачують: 126, 140 або 180»; «Якщо стаж менше 6 місяців»; «Декретні 2026: таблиця» (salary 8 647–
  60 000 → total); «Чи оподатковуються декретні»; «Джерела».
- FAQ: «Скільки декретних із зарплати 20 000 грн?» (82 848,78); «Які мінімальні декретні у 2026 році?» (35 792,82);
  «Як рахують декретні для ФОП?»; «Хто платить декретні і коли?»; «Чи утримують податки з декретних?».

## 2. Competitors (2026-12-18)

- 7eminar 1926 (20.05.2026): FOP rules + 3 worked examples, accountant tone, no calculator for the mother.
- buhplatforma 7492 (12.11.2026) and 7596 (06.07.2026): long articles; 7596's summary has an arithmetic slip (33 114,06
  = 262,81 × 126, a 2025 base) → do not copy; 7492 example tables partly inconsistent.
- yankiv.com, nfront, visnyk-nanu: SEO articles «від 35 792 грн», no sources for edge cases.
- dtkt 113091 (27.07.2026): FOP + ЄСВ during the leave (DPS vs editorial disagree).
Our angle: one screen for both cases (працюю / ФОП) with the answer for 126 days, min/max/6-month caps applied live,
«з ЄСВ» input for FOP (amount paid per month, as people see it in Дія/кабінет), 140/180 options, «без податків» shown,
PDF for the PFU application.

## 3. Rules and figures (checked 2026-12-18)

Sources: 7E = 7eminar 1926 (20.05.2026) https://7eminar.ua/news/1926-dekretni-dlya-fop-prikladi-ta-umovi-naraxuvannya-dopomogi-vid-pfu ;
D3 = dtkt 107117 (16.01.2026) https://news.dtkt.ua/labor/social-protection/107117-iakii-rozmir-rozmir-likarnianix-i-dekretnix-u-2026-roci ;
BP2 = buhplatforma 7492 (12.11.2026) https://buhplatforma.com.ua/article/7492-viplata-dekretnih-2019 ;
BP3 = buhplatforma 7596 (06.07.2026) https://buhplatforma.com.ua/article/7596-dekret-dlya-fop ;
D6 = dtkt 113091 (27.07.2026) https://news.dtkt.ua/labor/social-protection/113091-ci-maje-fop-splacuvati-jesv-za-sebe-u-2026-roci-koli-ide-u-dekretnu-vidpustku-roziasnennia-vid-dps-komentar ;
law: Закон № 1105-XIV (ст. 25–26), Порядок № 1266 (zakon.rada.gov.ua closed to our fetcher).
- Amount = average daily income × calendar days of the leave, «не залежить від загального страхового стажу» (7E).
  100% of the average (sick-pay research D1/BP2 table «100% за рахунок ПФУ»).
- Period: 12 calendar months before the month the sick note opens (7E verbatim; BP3 example June 2026 → June 2025–May 2026).
  Fewer months → full calendar months (7E). Employee: excluded days as for sick pay (Порядок 1266 п. 3, BP2 summary).
- Days: 126 (70 + 56) normal; 140 complicated birth or 2+ children (second note +14, BP2; 70 + 70, D6); ЧАЕС categories 1–3:
  180 (90 + 90) — D6 only, VERIFY before offering it. Paid in full regardless of when the leave starts (D6).
- Minimum per day 2026: МЗП ÷ 30,44 = 8 647 ÷ 30,44 = 284,07 (7E verbatim, D3) → 126 days 35 792,82 (7E verbatim).
- Maximum per day 2026: 172 940 ÷ 30,44 = 5 681,34 (7E, D3).
- Стаж < 6 months in the 12 months before the event: max 2 МЗП ÷ 30,44 = 568,13 per day (7E verbatim, D3) → 126 days
  71 584,38 (7E ex. 3). Minimum 284,07 still applies.
- Who pays: ПФУ from day 1 (7E). Employer charges ЄСВ 22% on it (BP2 table). Not taxed: no ПДФО, no ВЗ (пп. 165.1.1 ПКУ; 7E
  verbatim; D6). → «на руки = нараховано» (the big selling point vs sick pay).
- FOP: base = income on which ЄСВ was paid = ЄСВ paid × 100 ÷ 22 per month (7E ex. 2: 5 000 → 22 727,27); ЄСВ must be paid
  for every month of the period AND the month the note opens (BP3 step 5, 7E). Months where the ПФУ/employer paid ЄСВ are
  excluded (7E ex. 4). Min ЄСВ 2026 = 1 902,34 (22% × 8 647).
- OPEN: does a FOP pay ЄСВ during the leave? ДПС ІПК 16.07.2026 № 4101 says yes (min); dtkt editorial says no (ПФУ pays it).
  Page must not decide it: one neutral sentence + «уточніть у своїй ДПС», or skip.
- 2027: МЗП 9 546 (budget law 16000 sent to the President 17.12.2026, not signed on 12-18) → min 313,60/day (39 513,60 for
  126), max 6 272,01, < 6 months 627,20 (node). Use R.rates by the year of the start month, «≈» until inForce.

## 4. Inputs, defaults, edge cases

First screen: seg «Працюю за наймом | ФОП»; employee: «Зарплата за місяць» 20 000; FOP: «ЄСВ сплачую за місяць» 1 902,34
(chips «мінімальний», 3 000, 5 000); seg days «126 | 140 | 180?» (180 only after verification).
Collapsed: «Місяць, коли відкрито лікарняний» (period days; rates year), «Повних місяців у періоді» 12, «Днів, які не
рахуються», «Усього нараховано / з якої сплачено ЄСВ», checkbox «За останні 12 місяців стажу менше 6 місяців».
Result: big = сума за весь період (= на руки); dl: середня за день, оплата за день (after min/max/cap), днів, «податки: 0»;
ctx «Пенсійний фонд платить усю суму, податки не утримують»; split bar? (no deductions → show «до пологів 70 днів /
після 56 днів» instead); what-if: «Якби ЄСВ був мінімальний / 5 000»; «Зарплата за 126 днів на руки для порівняння».
Edge: period that mixes 2025 (МЗП 8 000, min ЄСВ 1 760) and 2026 months — FOP min-ЄСВ income averages below 284,07 →
minimum applies; all-2026 months at min ЄСВ give 284,28/day (8 647 × 12 ÷ 365) → 35 819,28, slightly above the «35 792,82»
everyone quotes. Show that honestly in a note («мінімальні декретні» = the floor).

## 5. Worked examples (node, 2026-12-18; daily to kopecks × days)

1. Employee 20 000, 12 months, 365 days: 240 000 ÷ 365 = 657,53 × 126 = 82 848,78 (140 days: 92 054,20). No taxes.
2. FOP ЄСВ 5 000/month (7E ex. 2): 5 000 × 100 ÷ 22 = 22 727,27; × 12 ÷ 365 = 747,20; × 126 = 94 147,20 (matches 7E).
3. FOP registered 12.02.2026, 2 months, 61 days, ЄСВ 7 040 (7E ex. 3): 32 000 × 2 ÷ 61 = 1 049,18 > 568,13 cap (< 6 months)
   → 568,13 × 126 = 71 584,38 (matches 7E).
4. Minimum: average below 284,07 → 284,07 × 126 = 35 792,82 (7E). Max: 5 681,34 × 126 = 715 848,84.
5. 2027 (≈ until the law is in force): 313,60 × 126 = 39 513,60.

## 6. Telegram post idea

«Декретні не оподатковуються: скільки нарахували, стільки й отримаєте. Із зарплати 20 000 грн за 126 днів: 82 848,78 грн,
усе платить Пенсійний фонд. Мінімум у 2026 році 35 792,82 грн. ФОП рахують зі сплаченого ЄСВ: 5 000 грн на місяць дають
94 147 грн.» + link.
