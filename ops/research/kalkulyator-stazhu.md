status: researching — 2027-01-01 (day rule still without a primary source; Закон № 4851-IX read 01-01: confirmation of pre-2004 стаж, no day arithmetic; ст. 24 ч. 3 Закону 1058 re-read: страховий стаж «обчислюється в місяцях»)

# Калькулятор стажу (по трудовій книжці)

## 1. Search intent (Google autocomplete uk/UA, 2026-12-25)
- «калькулятор стажу» + роботи, онлайн, по трудовій книжці, державної служби, «по трудовій книжці безкоштовно»,
  «онлайн без реєстрації», «онлайн безкоштовно україна».
- «розрахунок стажу» + калькулятор, онлайн, роботи, державної служби, по трудовій книжці, для пенсії.
- «калькулятор стажу роботи» + онлайн, (вислуги), для листка непрацездатності, україна, загального стажу.
- «як порахувати стаж» + роботи, державної служби, по трудовій книжці, для лікарняного, для пенсії, в екселі / ексель,
  «по довідці ок 5».
- Neighbour intents: «стаж для пенсії» (2026, 2027, для жінок, в 60 / 63 роки, по інвалідності) → a future
  «скільки стажу треба для пенсії» table (law 1058 ст. 26 thresholds rise every year; needs its own research);
  «калькулятор днів між датами» (+ робочих, календарних) — separate small tool, could be a mode later.
- Fit: task "money" (стаж decides sick pay %, pension). Our sick pay page already has a стаж seg (до 3 / 3–5 / 5–8 /
  понад 8 років) → «Далі» from the стаж result to /kalkulyator-likarnianykh/ with the right seg preselected.

Proposed: title «Калькулятор стажу роботи онлайн: по трудовій книжці» (49), H1 «Калькулятор стажу роботи по трудовій
книжці», description «Додайте періоди з трудової книжки: калькулятор складе стаж у роках, місяцях і днях. Для
лікарняного, пенсії, державної служби. Як рахують стаж до і після 2004 року.» (≈150).
h2: «Як порахувати стаж по трудовій книжці» (method + example), «Стаж для лікарняного: скільки відсотків»
(link), «Стаж до 2004 року і після: що рахує Пенсійний фонд», «Як порахувати стаж в Excel» (formula — autocomplete asks),
«Що робити, якщо періоди перетинаються».
FAQ: «Чи рахується день звільнення в стаж?», «Скільки днів у місяці стажу?», «Чи входить навчання в стаж?»,
«Де подивитися свій стаж у Пенсійному фонді?» (portal.pfu.gov.ua / Дія — verify the menu names before writing).

## 2. Competitors (search 2026-12-25)
- prokadry.com.ua/article/3909 (08.10.2026): describes a calculator hosted at ek.expertus.com.ua; uses «середню кількість
  днів у місяці — 30»; cites no legal act; no example; says nothing about overlaps.
- netfreedom.org.ua, i.factor.ua (2019 article) — not readable by our fetcher (robots).
- Russian sites dominate «калькулятор стажа» (t-j.ru, ppt.ru, profi.ru, tbank) — Russian law, wrong for Ukraine.
Our angle: Ukrainian rules with sources, both «трудовий» (книжка) and «страховий» (ПФУ, months with ЄСВ) explained,
overlap handling shown, sick-pay % straight from the result, share link with the periods (hash), Excel formula.

## 3. Figures, rules, sources
CONFIRMED
- Закон № 1058-IV ст. 24 ч. 1, 3 (copy on kodeksy.com.ua, read 2026-12-25; official zakon.rada.gov.ua/laws/show/1058-15
  not readable by automation): «Страховий стаж обчислюється в місяцях». Incomplete month = full month if contributions
  ≥ minimum contribution; otherwise ТП = Св : В (paid ÷ minimum for that month) unless a top-up is paid.
  Стаж counts once («в одинарному розмірі»), except cases set by law. ст. 24 ч. 4: periods before the law → by earlier law.
- Before 01.01.2004: стаж from трудова книжка records (lpnu consultation 2020; ПФУ Луганська via dtkt 97427, 28.03.2025:
  «Трудовий стаж, отриманий до 1 січня 2004 року, автоматично прирівнюється до страхового стажу»). Law 1788-XII for
  these periods (prokadry 92676, 28.03.2025).
- From 2004: ПФУ counts from personalised records (ПФУ letter 01.10.2015 № 43826/02-12 via dtkt 36629).
- Study before 2004: daytime form only; after 2004 only with voluntary contributions (ст. 10 Закону № 2464-VI).
OPEN (must close before building)
1. Day-level arithmetic for periods from the книжка: are both the hiring and the dismissal day included? Do sums of days
   convert 30 days = 1 month and 12 months = 1 year? Widely used in practice, but no Ukrainian primary text found yet.
   Look for: «Порядок підтвердження наявного трудового стажу» (КМУ № 637 від 12.08.1993), ПФУ regional explanations,
   Мінсоцполітики letters; old «Положення про порядок підрахунку стажу» (if it was ever adopted in Ukraine).
2. Overlaps (two jobs, study + work at once): ст. 24 says «в одинарному розмірі» → count once — find an explicit ПФУ line.
3. Sick-pay стаж (Закон 1105-XIV): our sick pay page already uses «страховий стаж»; confirm which article and wording.
4. Державна служба стаж (Закон 889-VIII ст. 46, Порядок КМУ № 229/2016): separate list of periods; probably out of scope
   at first (mention + link only).

## 4. Inputs, defaults, edge cases
- Rows «з – по» (type="date" or dd.mm.yyyy text with inputmode="numeric"; date inputs are OK here: not number fields),
  «+ Додати період», each row removable; default: one example row prefilled (01.09.2015 – today) so the answer shows at once.
- Checkbox «Працюю досі» → end = today.
- Result: «8 років 3 місяці 12 днів» big; sub: calendar days total; «Для лікарняного: 70%» (5–8 років) → link with seg.
- Overlaps: merge overlapping date ranges before summing (show a note «Періоди перетинаються: спільні N днів пораховано один раз»).
- Edge: end before start (R.mark error); same day = 1 day; month-end starts (31.01 – 01.03: naive borrow gives «1 місяць −1 день»,
  see example 4 → must clamp; calendar days = 30); leap day 29.02.
- What-if: «Скільки буде на 1 січня 2027 / на дату …», «Скільки бракує до 8 років (лікарняний 100%)».
- Table idea: стаж → % лікарняного (до 3 років 50%, 3–5 60%, 5–8 70%, понад 8 100%: same figures as our sick pay page).
- Excel h2: =DATEDIF(A2;B2+1;"y") / "ym" / "md" with the +1 day for an inclusive end (check in LibreOffice too: DATEDIF exists).

## 5. Worked examples (node, candidate method: both days included; years, months, days per row; sum with 30 d → 1 m, 12 m → 1 y)
1. 01.09.2015 – 31.08.2020 → 5 р 0 м 0 д.
2. 15.03.2010 – 14.03.2011 → 1 р 0 м 0 д.
3. 10.02.2021 – 25.06.2021 → 0 р 4 м 16 д (136 calendar days).
   Sum 1+2+3 → 6 р 4 м 16 д.
4. 31.01.2022 – 01.03.2022 → naive borrow = 1 м −1 д (bug); calendar days 30 → expected «1 місяць» or «30 днів»
   depending on OPEN 1. Must be a test case.
5. Row 3 twice → 0 р 8 м 32 д → 0 р 9 м 2 д after carrying (shows the 30-day rule).

## 6. Telegram post idea
«Скільки у вас стажу і скільки буде лікарняний»: стаж 7 років 11 місяців → 70%, ще місяць → 100%. Example with three rows
from a трудова книжка, link to the calculator with the periods in the address.

## 7. Check 2026-12-30
- Competitors now (search «калькулятор стажу»): hifund.org.ua (18.11.2026: periods, «Досі працюю тут», overlaps once, pension thresholds 33/23/15 for
  2026 by birth date, no sick pay %), calcilo.com (22.12.2026: periods, overlaps once, links a sick pay calc, sources 1058 ст. 24 / 2464), uplan.com.ua
  (robots-blocked), superbusiness.com.ua, «калькулятор-стажу» on a .укр domain. All use both days included + 30 d = month; none cites an act for it.
  Kadroland expert 09.05.2026: «від дати звільнення віднімаєте дату прийняття та додаєте один день (оскільки день звільнення ще є днем роботи)».
  Kadrovik.ua (2011/2022): months → 30 days, years → 12 months, no act. → OPEN 1 = universal practice, still no primary text.
- legalaid.wiki (edit 17.08.2026): страховий стаж «в місяцях»; before 2004 by трудова книжка; from 2004 only months with contributions; minimum
  contribution 1 902,34 (2026); cites Закон № 4851-IX of 9 April 2026 «on confirming стаж» (content unknown: read before building — it may
  change how pre-2004 стаж is confirmed, e.g. digital records). Дія: «Послуги» → «Довідки» → ОК-5 / ОК-7.
- ПФУ regional pages (pfu.gov.ua/rv/161136, /od/260348) returned server errors: retry.
- Decision: our edge vs 5 tools = sick pay % + link with the right seg, share link with the periods, Excel formula, honest note
  «ПФУ рахує страховий стаж у місяцях з внесків, калькулятор рахує трудовий стаж за записами». Build only after 4851-IX is read.

## Update 2027-01-01
- Закон № 4851-IX від 09.04.2026 (docs.dtkt.ua/doc/4851-20, read 2027-01-01): amends Закон 1058 ст. 44, 64 and розд. XV п. 3-1, 3-2. Pension files
  are built from public registers (no paper request if the data is there); for periods before personified accounting the main document is the
  трудова книжка; without it or with wrong entries: registry data, payroll records, bank transactions, archive documents, two witnesses, court
  decision; КМУ must adopt a new Порядок for that. In force 3 months after publication (≈ July 2026). Nothing on counting days → OPEN 1 stays open.
- Закон 1058 ст. 24 ч. 3 (docs.dtkt.ua/doc/1058-15, page 3, read 2027-01-01): «Страховий стаж обчислюється в місяцях»; a month with contributions
  below the minimum counts as ТП = Св ÷ В. For the book-based (pre-2004) part the 30-day month convention is still practice only.
- Page idea stays: two modes (по трудовій книжці — periods with dates; страховий з 2004 — months from ОК-5/ОК-7), the day rule shown as «як рахує
  більшість кадровиків» with a note, not as law.
