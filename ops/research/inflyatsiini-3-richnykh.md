status: idea — 2026-12-25 (demand map + plan of what to verify; no figures verified yet)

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
(table), «Чи нараховують під час воєнного стану», «Інфляційні втрати не є штрафними санкціями: що це означає».

## 2. Competitors (to check next run)
Ліга:Закон calculator (paid ecosystem), minfin index tables, court-practice blogs. Check top 5 for: partial-month rule,
deflation months, payments during the period, currency debts («в доларах»).

## 3. Rules to verify (primary sources only)
- ЦК ст. 625 ч. 2: debt × inflation index for the whole delay + 3% a year unless the contract/law sets another rate
  (zakon.rada.gov.ua/laws/show/435-15 — not readable by automation: use a mirror copy + court decisions quoting it).
- 3%: amount × 3% × days ÷ 365 (366 in a leap year?) — find the Supreme Court's position (ВС/ВГСУ постанова № 14/2013?
  verify the number) on day count and leap years.
- Inflation losses: method of the Supreme Court (index of a month counts if the debt existed the whole month? payments
  mid-month; deflation months reduce or not) — ВС decisions 2019–2025, cite one with the number and date.
- Monthly CPI 2025–2026: Держстат (ukrstat.gov.ua) «Індекси споживчих цін» — find a machine-readable source; the table must be
  updated monthly (like fuel prices) — a data file src/data/cpi.json with source + date.
- Martial law: ЦК Прикінцеві та перехідні положення п. 18 (consumer credit: no penalties/fines during martial law) — confirm text
  and whether it touches ст. 625 for ordinary debts. Autocomplete asks exactly this.
- Позовна давність 3 years (ЦК ст. 257) and its extension during quarantine/martial law (п. 19 Прикінцевих?) — verify.

## 4. Inputs, defaults, edge cases (draft)
Debt amount, date the delay started, end date (today), partial payments (rows date + sum), own rate instead of 3% (contract).
Result: debt + inflation losses + 3% = total to claim; table by months with index. Edge: deflation months, debt < 1 month,
payments reducing the base, leap year.

## 5. Worked examples — TODO after the rules are verified (node).

## 6. Telegram post idea
«Вам винні гроші вже рік: скільки можна вимагати зверху» — 3% річних + інфляція on 50 000 грн, with the real 2026 index.
