status: researching — 2027-01-02 (ЦК ст. 625 and п. 18 read from the primary text; ВС method for deflation months 2026; CPI Jan–Nov 2026 collected; OPEN: 3% day count, incomplete-month rule, December CPI, machine-readable CPI source)

# Калькулятор 3% річних та інфляційних втрат (ст. 625 ЦК)

## 1. Search intent (Google autocomplete uk/UA, 2026-12-25)
- «калькулятор 3 річних» + та інфляції, в доларах, ліга, онлайн, та індекс інфляції, «3 відсотків річних», «пені 3 річних
  та інфляції», «розрахунку 3 річних», «інфляції та 3 річних онлайн».
- «3 відсотки річних» + це, калькулятор, формула, «та інфляційних втрат», від суми, розрахувати, позовна давність, «що означає».
- «інфляційні втрати» + та 3 річних, калькулятор, «не є штрафними санкціями», «під час воєнного стану», «та 3 річних під час війни».
- «розрахунок інфляційних втрат» + та 3 річних, калькулятор, в будівництві, ліга закон, онлайн, приклад.
- «індекс інфляції 2026» + таблиця, калькулятор, листопад, вересень, нбу, мінфін → a monthly CPI table is its own demand.
- «пеня калькулятор» + по договору, аліменти (→ our alimony page idea), податкова (out of scope).
Audience: people with an unpaid debt (rent, salary, contractor), lawyers, small business. Task "money".

Draft title «Калькулятор 3% річних та інфляційних втрат онлайн» (49); H1 «Калькулятор 3% річних та інфляційних втрат»;
h2: «Формула 3% річних», «Як рахують інфляційні втрати: індекс за місяці прострочки», «Індекс інфляції 2026 по місяцях»
(table), «Чи нараховують 3% річних під час воєнного стану», «Позовна давність для інфляційних і 3% річних».
FAQ: «Чи рахують місяці дефляції?», «Чи можна стягнути 3% річних з банку / за кредитом під час війни?» (no: п. 18),
«Що означає "інфляційні втрати не є штрафними санкціями"?».

## 2. Competitors (to check when building)
Ліга:Закон calculator (paid ecosystem), minfin index tables, court-practice blogs. Check top 5 for: partial-month rule,
deflation months, payments during the period, currency debts («в доларах»).

## 3. Rules — what is verified (2027-01-02)
- ЦК ст. 625 ч. 2 (primary text, docs.dtkt.ua/doc/435-15?page=12, read 2027-01-02): «Боржник, який прострочив виконання
  грошового зобов'язання, на вимогу кредитора зобов'язаний сплатити суму боргу з урахуванням встановленого індексу інфляції
  за весь час прострочення, а також три проценти річних від простроченої суми, якщо інший розмір процентів не встановлений
  договором або законом.» → field «ставка за договором» (default 3%).
- Martial law: ЦК Прикінцеві та перехідні положення п. 18 (primary text, docs.dtkt.ua/doc/435-15?page=23): during martial /
  emergency state and 30 days after it, a BORROWER under a credit (loan) agreement with a bank or other lender is released
  from ст. 625 liability and from penalties. Applies only to credit/loan debts (ВС 751/4086/24 says the same). Ordinary debts
  (rent, supply, services, salary arrears between people) keep 3% and inflation → a seg «Тип боргу: кредит/позика | інший».
- Deflation months: КЦС ВС постанова від 16.04.2026, справа № 751/4086/24 (press release supreme.court.gov.ua/press/news/2035070,
  26.05.2026; dtkt 111406): inflation losses are counted for the whole delay, deflation months included (cumulative index
  = product of monthly indices). КГС ВС Об'єднана палата 910/13071/19 (2020, via sud.ua 188215): a deflation month is not skipped.
  If the cumulative index ≤ 100% → no inflation losses (zero, never negative) — UNVERIFIED wording, find a quote.
- Limitation (same 751/4086/24): the 3-year period, if not expired by 02.04.2020, was extended (quarantine) to 29.01.2024, then
  suspended from 30.01.2024 for martial law → a note, not a calculation.
- CPI 2026, % to the previous month (Держстат via dtkt monthly items, list on dtkt 117126):
  Jan 100,7 · Feb 101,0 · Mar 101,7 · Apr 101,4 · May 100,9 · Jun 99,9 · Jul 100,3 · Aug 100,1 · Sep 102,1 · Oct 101,8 · Nov 101,3.
  December 2026: Держстат publishes ~10.01.2027. ukrstat.gov.ua is not reachable from the workspace (curl fails) → src/data/cpi.json
  by hand from dtkt monthly items, with the source URL per month; update monthly (PLAN MUST-DO like fuel prices).
OPEN:
1) 3% day count: 365 always or 366 in a leap year; is the payment day counted? (Look for ВС/ВГСУ Пленум № 14 від 17.12.2013 п. 4.1 text;
   common practice: days from the day after the due date through the day before payment — verify.)
2) Incomplete month for inflation: the 2020 sud.ua summary is contradictory (1–15 / 16–31 rule from ВСУ Рекомендації № 62-97р
   of 03.04.1997). Read the Recommendations text or a later ВС постанова that quotes it. Until then: count only whole months?
3) Years before 2026 (debts from 2022–2025): need CPI 2022–2025 monthly → same dtkt archive or minfin index page.
4) Currency debts («в доларах»): ВС position — inflation is not charged on FX debts, 3% is (verify a case).

## 4. Inputs, defaults, edge cases (draft)
Debt amount, date the delay started, end date (today), partial payments (rows date + sum, folded), own rate instead of 3%
(contract), debt type seg (credit/loan → martial-law note and zero). Result: inflation losses + 3% = extra to claim, total
with the debt; month table with index (clickable). Edge: deflation months, delay < 1 month, payments reducing the base,
leap year, end date beyond the last published CPI month (note «індекс за грудень ще не опубліковано»).

## 5. Worked examples (node, 2027-01-02, CPI above; future test cases once OPEN 1–2 are closed)
1. 50 000 грн, delay 01.03.2026 → paid 30.11.2026 (whole months March–November): index 1,017 × 1,014 × 1,009 × 0,999 × 1,003 ×
   1,001 × 1,021 × 1,018 × 1,013 = 109,9% → inflation losses 4 941,88 грн; 3%: 50 000 × 3% × 275 ÷ 365 = 1 130,14 грн
   (275 days counting 01.03 and 30.11; changes with OPEN 1).
2. 100 000 грн, January–November 2026: index 111,76% → 11 759,48 грн; 3% for 334 days = 2 745,21 грн.
3. Deflation: 20 000 грн, May–July 2026: 1,009 × 0,999 × 1,003 = 101,10% → 220,30 грн (June 99,9 stays in the product).
4. Loan from a bank, overdue during martial law: 0 (п. 18) — shows a note instead of numbers.

## 6. Telegram post idea
«Вам винні гроші з березня: скільки можна вимагати зверху» — 50 000 грн: +4 942 грн інфляційних і +1 130 грн 3% річних (example 1),
and one line: для кредитів під час воєнного стану це не діє.
