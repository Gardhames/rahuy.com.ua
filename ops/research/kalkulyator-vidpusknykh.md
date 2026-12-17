status: built — 2026-12-17 (released as /kalkulyator-vidpusknykh/ + /ru/; 2023-days rule shown as a note, not a separate field)

# Калькулятор відпускних 2026 (+ компенсація при звільненні)

Task: money. Slug: `kalkulyator-vidpusknykh`. Icon: new «sun» or reuse «calendar» (add to ICONS in build.mjs).

## 1. Search intent (Google autocomplete uk/UA, 2026-12-16)

- Head: «калькулятор відпускних» (+ 2026, онлайн, при звільненні, при звільненні 2026, вчителя, днів, 2025,
  «калькулятор відпускних та компенсації невикористаної відпустки»).
- «розрахунок відпускних» (+ 2026, 2026 калькулятор, 2026 онлайн калькулятор, при звільненні, «якщо була відпустка без
  збереження», «за період до 2023 року», «за 2023 рік», онлайн).
- «як розрахувати відпускні» (+ 2026, при звільненні, за 2023 рік, приклад, за попередні роки, вчителя, «якщо працівник
  пропрацював менше місяця», «менше року»).
- «компенсація за невикористану відпустку» (+ при звільненні, «якщо відпрацьовано неповний місяць», 2026, зсу, без
  звільнення, по-новому, калькулятор, військовослужбовцям).
- Sub-intents: (a) employee: «скільки я отримаю відпускних на руки»; (b) dismissal compensation; (c) worked < 12 months;
  (d) unpaid leave in the period; (e) days before 2024 (separate 2023 average) — accountant intent; (f) teachers (56 days)
  and military — other rules, out of scope (mention in FAQ only for teachers: same formula, more days).

Proposed:
- title (≤60): «Калькулятор відпускних 2026: розрахунок онлайн і на руки» (56)
- H1: «Калькулятор відпускних 2026»
- description (≤155): «Скільки відпускних нарахують і скільки дадуть на руки: середня за 12 місяців, відпустка без збереження, менше року
  роботи, компенсація при звільненні. З прикладами.»
- card: «Відпускні» / «Скільки нарахують і скільки на руки»
- h2: «Як розрахувати відпускні: формула і приклад»; «Якщо пропрацювали менше року»; «Якщо була відпустка без збереження
  зарплати»; «Компенсація за невикористану відпустку при звільненні»; «Свята і відпустка під час воєнного стану»;
  «Відпускні 2026: таблиця на руки» (salary 10–60 тис × 14/24 days, clickable); «Джерела».
- FAQ: «Як розрахувати відпускні у 2026 році?»; «Скільки відпускних за 24 дні з зарплати 20 000?» (15 780,72 / 12 151,15);
  «Чи враховуються лікарняні?» (so, days not excluded, sick pay included); «Коли мають виплатити відпускні?»;
  «Як рахують компенсацію за невикористану відпустку при звільненні?»

## 2. Competitors (top results)

- dtkt.ua (news.dtkt.ua 98166, 21.04.2026): 8 worked examples, for accountants; no calculator.
- buhplatforma.com.ua (8656, 09.03.2026): rules + dismissal with days before 2024; paywall parts.
- buhgalter911, 7eminar, kadroland: articles/consultations; calculators exist on some accounting sites but show only
  the gross sum.
Our angle: the employee's question «скільки на руки і коли», answer at once from salary + days; less than a year and
unpaid leave handled by plain inputs; dismissal mode; table; PDF report (R.report).

## 3. Rules and figures (sources, checked 2026-12-16)

zakon.rada.gov.ua is closed to our fetcher (robots), so the primary texts were not read today; rules below come from
two professional sources that agree, with law references. Before release, open the laws by the links in a browser-like
fetch if possible; if not, cite them as links (as other pages do) — the rules are long-standing.

- Порядок обчислення середньої заробітної плати, КМУ № 100 від 08.02.1995 (https://zakon.rada.gov.ua/laws/show/100-95-п).
  No material changes recently (buhplatforma 09.03.2026; dtkt 21.04.2026: changes during war only three times, last one
  renamed the ministry).
- Period: 12 calendar months before the month the vacation starts (п. 2). Worked fewer → the full months actually worked.
  Hire month counts as full only if the hire date is the first working day of that month (buhplatforma).
- Average daily pay = earnings of the period ÷ calendar days of the period (п. 7). Peacetime: minus holidays (ст. 73
  КЗпП). Under martial law ст. 73 does not apply (ч. 6 ст. 6 Закону № 2136-IX), so NO holiday days are subtracted
  (dtkt, buhplatforma). The divisor is 365 for 12 full months in 2026–2027 (366 only if the period includes 29.02.2028).
- Excluded days (and their pay): unpaid leave of any kind, downtime at 2/3, part-time at employer's initiative,
  child-care leave, periods without salary data because of hostilities. Sick leave days are NOT excluded; sick pay and
  maternity benefit are included (dtkt ex. 5 and 8). Previous paid annual leave: days kept, its pay included.
- Included: salary, supplements, recurring bonuses (monthly in its month; quarterly/annual spread over the months they
  cover), indexation, top-up to the minimum wage. Excluded: one-off payments (unused-leave compensation, material aid,
  severance), business-trip allowances, holiday/jubilee awards, etc. (п. 3–4).
- No earnings in the period → from the salary (оклад) on the calculation date; if it is below the minimum wage for full
  time, from the minimum wage (buhplatforma ex. 3: 8 647 × 12 ÷ 365 = 284,28/день). МЗП 2026 = 8 647 (budget law
  № 4695-IX, already on the salary page); 2027 = 9 546 when law 16000 is signed (rates.json).
- Salary raise inside the period: months before the raise at the old salary (dtkt ex. 6 shows month-by-month amounts; п. 10
  adjustment applies to raises under laws/collective agreements — keep out of the calculator, mention in text).
- Payment deadline: before the vacation starts (ч. 1 ст. 21 Закону «Про відпустки» as changed by Закон № 2352-IX;
  dtkt: «не за 3 дні, а просто до початку відпустки»; the contract may set otherwise). Verify wording before release.
- Taxes for the «на руки» line: ПДФО 18% + військовий збір 5% = 23% (same as salary page: ПКУ ст. 167, п. 16¹ підр. 10
  розд. XX). Employer's ЄСВ 22% on top (not deducted).
- Martial-law limits (Закон № 2136-IX ст. 12): employer MAY limit annual basic leave to 24 calendar days for the current
  working year; rest is not lost. Constitutional Court decision № 3-р/2026 of 19.05.2026 (ccu.gov.ua news 23.05.2026):
  the limit is unconstitutional for persons under 18 and persons with disabilities; the clause allowing unpaid use of
  carried-over days after martial law lost force from 19.05.2026. Since then carried-over days are paid (kadroland
  21.05.2026). Holidays inside the vacation do not extend it under martial law (dtkt).
- Compensation for unused leave on dismissal: same average (12 months before the month of dismissal). Days accrued up to
  31.12.2023 are paid from the 2023 average (months of 2023 and their pay only) — buhplatforma 09.03.2026; legal basis to
  verify (likely Закон № 3494-IX / п. 2 Порядку) before mentioning it with a law reference. Calculator: one optional
  field «з них днів, накопичених до 2024 року» + 2023 monthly salary → two averages. If not verified, only a note.

Unverified (do not publish until checked): the exact legal basis of the 2023-days rule; whether rounding the daily average
to kopecks is required (practice: rounded; dtkt examples round to kopecks, then × days).

## 4. Inputs, defaults, edge cases

Inputs (first screen): «Зарплата за місяць, нараховано» 20 000 грн; «Днів відпустки» 24 (chips 7 / 14 / 24 / 28);
mode seg «Відпустка | Компенсація при звільненні».
Collapsed «Якщо зарплата змінювалась або працюєте менше року» (details.more):
- «Місяць початку відпустки» (month input; default next month) → period months and days;
- «Повних місяців у періоді» 12 (1–12);
- «Днів без збереження зарплати, лікарняні не рахувати» 0 → excluded from divisor;
- «Усього нараховано за ці місяці» (empty = salary × months) — required when salary changed or unpaid days > 0; show a
  note «Впишіть фактично нараховане: за дні без збереження зарплату не нараховували» when unpaid > 0 and the sum is empty;
- «Премії за період» 0.
Result: big = відпускні на руки; sub = нараховано (gross); dl: середньоденна, днів у розрахунку, ПДФО, ВЗ; ctx: «Мають
виплатити до початку відпустки»; split bar (на руки / ПДФО / ВЗ).
What-if: «Якщо взяти 14 днів зараз і 10 потім» (same total), «Якщо відпустку обмежать до 24 днів» (when days > 24).
Edge cases: salary < МЗП at full time (note), months 0 (use salary), days > 56 (warn), divisor ≤ 0.
Table: salary 10 000 / 15 000 / 20 000 / 30 000 / 40 000 / 60 000 × 14 and 24 days, gross and on hand, clickable.

## 5. Worked examples (node, 2026-12-16; daily rounded to kopecks, taxes rounded separately)

1. Default: 20 000 × 12 = 240 000 ÷ 365 = 657,53; × 24 = 15 780,72 gross; ПДФО 2 840,53; ВЗ 789,04; на руки 12 151,15.
2. dtkt ex. 1: 240 000 ÷ 365 = 657,53 × 10 = 6 575,30; on hand 5 062,98.
3. dtkt ex. 2 (hired 01.12.2025, vacation from 10.08.2026, 8 months): 160 000 ÷ 243 (31+31+28+31+30+31+30+31) = 658,44 ×
   10 = 6 584,40; on hand 5 069,99.
4. dtkt ex. 3 (30 000, unpaid Jan–Mar = 90 days): 270 000 ÷ 275 = 981,82 × 10 = 9 818,20; on hand 7 560,01.
5. dtkt ex. 8 (sick 10 days in Oct, sick pay 5 000 + 8 000 salary): 178 000 ÷ 365 = 487,67 × 10 = 4 876,70.
6. Dismissal, 30 000 × 12, 14 unused days: 360 000 ÷ 365 = 986,30 × 14 = 13 808,20; on hand 10 632,31.

## 6. Telegram post idea

«Відпускні з зарплати 20 000 за 24 дні: 15 780 грн нараховано, 12 151 на руки. Чому не 20 000? Середня рахується за
календарні дні (365), а не робочі. Свята під час воєнного стану з розрахунку не віднімають.» + link.
