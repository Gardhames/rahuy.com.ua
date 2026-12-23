status: built — 2026-12-23 (released as /kalkulyator-alimentiv/ + /ru/. OPEN items closed: base after ПДФО and ВЗ = Закон 1404-VIII ст. 70 ч. 1 + Міноборони 02.11.2026 + 7eminar; caps 50% / 70% = ст. 70 ч. 3; minimum per child = СК ст. 182 ч. 2 (kodeksy copy); 1/4, 1/3, 1/2 and 10 ПМ = СК ст. 183 ч. 5, court order only; military = same share, regular combat pay counts. Not built: indexation of a fixed sum, пеня, regional average wage for the unemployed / ФОП)

# Калькулятор аліментів 2026 (і 2027)

Task: money. Slug: `kalkulyator-alimentiv`. Icon: new (two figures) or reuse `salary`. Next: zarplata-na-ruky (net salary is
the base), kalkulyator-fop. Plan item: «аліменти (мінімум 50% ПМ дитини за віком; частка від доходу)». KNOWLEDGE.md demand map:
medium. Ties to the 2027 switch: ПМ for children come from the budget law → add `pmKid6` / `pmKid18` to src/data/rates.json
(2026: 2 817 / 3 512; 2027: 3 124 / 3 895, inForce with the rest) so the page switches years by itself.

## 1. Search intent (Google autocomplete uk/UA, 2026-12-22)

- «калькулятор аліментів»: 2026, онлайн, 2025, «калькулятор індексації аліментів» (+онлайн, 2026, 2025), «калькулятор
  розрахунку аліментів», «калькулятор пені аліментів».
- «аліменти 2026»: якщо батько не працює, на дитину, на двох дітей, у відсотках, до якого віку, сума, для військових,
  для непрацюючих.
- «мінімальні аліменти»: 2026, 2027, на дитину 2026, в україні, 2026 таблиця, на двох дітей (2026).
- «розрахунок аліментів»: 2026, приклад, від середньої зарплати, за неповний місяць, онлайн, калькулятор, на двох дітей,
  непрацюючого.
- «скільки аліментів»: на одну дитину 2026, платять на одну дитину, на двох дітей, на 3 дітей, платить військовий, має
  платити батько, на дитину (в україні).
- «аліменти 2027»: рік, таблиця, мінімальні, на дитину 2027 → January demand, same page with the year switch.
Sub-intents NOT for v1: індексація аліментів (needs monthly CPI from Держстат, separate tool), пеня (1% a day? verify),
after-18 / disability (legal, not arithmetic).

Proposed:
- title (≤60): «Калькулятор аліментів 2026: мінімум і частка від зарплати» (56)
- H1: «Калькулятор аліментів 2026»
- description: «Скільки аліментів на одну, двох чи трьох дітей: 1/4, 1/3, 1/2 доходу після податків, але не менше 50%
  прожиткового мінімуму: 1 408,50 і 1 756 грн. Таблиця 2026 і 2027.» (≈150; recheck length)
- card: «Калькулятор аліментів» / «Скільки на дитину з зарплати і який мінімум у 2026 році»
- h2: «Як розрахувати аліменти: частка від доходу»; «Мінімальні аліменти 2026: таблиця» (50% / 100% / 10 ПМ by age);
  «Аліменти на двох і трьох дітей»; «Якщо платник не працює» (average wage of the region — only with a source and figure);
  «Аліменти 2027» (once the law is in force); «Джерела».
- FAQ: «Скільки аліментів на одну дитину у 2026 році?»; «Які мінімальні аліменти у 2026 році?»; «Аліменти рахують з
  зарплати до чи після податків?»; «Скільки аліментів на двох дітей?»; «Скільки аліментів платить військовий?» (only if
  the rule is the same; verify).

## 2. Competitors (WebSearch 2026-12-22 «калькулятор аліментів онлайн 2026»)

Top results are foreign (Israel btl.gov.il, toolfox.ru, Kazakhstan, Uzbekistan, Russian els24) plus Ukrainian news/legal
articles (dtkt, fakty, sud.ua, legalaid) with tables but no calculator. → Clear gap: a Ukrainian calculator that takes a
salary (gross or net), children and their ages, and shows the share, the minimum floor, the 10-ПМ cap and the year table.

## 3. Rules and figures

Sources: SUD = sud.ua 365236 https://sud.ua/uk/news/ukraine/365236-alimenti-v-2026-rotsi-yaka-minimalna-ta-maksimalna-suma
(date not shown in the fetched copy); DT27 = dtkt 117312 (17.12.2026) https://news.dtkt.ua/labor/labor-relations/117312-viplata-alimentiv-u-2027-roci-iak-zminitsia-suma-cerez-novii-prozitkovii-minimum-za-derzbiudzetom ;
DTPM = dtkt 116203 (17.12.2026) https://news.dtkt.ua/labor/compensation/116203-prozitkovii-minimum-u-2027-roci-rozmiri-za-zakonom-pro-derzbiudzet-ta-pokazniki-na-iaki-vin-vpline ;
MJ = dtkt 117349 (19.12.2026, Мін'юст) https://news.dtkt.ua/labor/labor-relations/117349-stiagnennia-alimentiv-v-ukrayini-u-2026-roci-osnovni-pravila-rozraxunok-borgu-ta-prava-batkiv

- ПМ for children 2026 (SUD, DTPM): до 6 років 2 817 грн, 6–18 років 3 512 грн. 2027 (DTPM, DT27; budget adopted 10.12, NOT
  signed yet): 3 124 / 3 895 from 1 January 2027, no change during the year.
- Minimum = 50% of the child's ПМ for the age (SUD «не менше 50% прожиткового мінімуму для дитини відповідного віку»;
  DTPM cites СК ст. 182 ч. 2): 2026 → 1 408,50 / 1 756; 2027 → 1 562 / 1 947,50.
- Recommended = 100% ПМ (SUD): 2 817 / 3 512 (2027: 3 124 / 3 895).
- Max (SUD: share-of-income aliments in наказне провадження «не може перевищувати десяти прожиткових мінімумів на дитину
  відповідного віку для кожної дитини»): 28 170 / 35 120 (2027: 31 240 / 38 950). DTPM states it more broadly → print the
  наказне-провадження scope only.
- Shares of income (SUD, MJ): 1/4 one child, 1/3 two, 1/2 three or more (наказне провадження; in a lawsuit the court sets
  the amount or a fixed sum). Statute article not cited by either (СК ст. 183 from memory) → verify on zakon.rada.
- Payer not working at the time of the debt: debt counted from the average wage in the region (MJ). Same for FOP on the
  simplified system. Regional average figure: not collected → no such mode in v1, text line only.
- Withholding from wages starts within 3 days of the pay date (MJ, ст. 187 СК). Back payments up to 10 years; debt survives
  the child's 18th birthday (MJ).
- 2027 increase is not automatic for amounts above the new minimum (DT27).
- OPEN (must close before build):
  1. Base = income after ПДФО and ВЗ? (commonly yes: Перелік видів доходів, постанова КМУ № 146 від 26.02.1993; and the
     withholding is from the amount after taxes) → find a DPS/Мін'юст/Мінсоц explanation of 2025–2026 with an example.
  2. Max total withholding from salary: 50% (КЗпП ст. 128) vs 70% for aliments (Закон про виконавче провадження ст. 70) →
     verify current wording; matters for a note when 1/2 for three children + other deductions.
  3. «Мінімум на кожну дитину» with two children: is the floor 50% ПМ for EACH child (yes per SUD wording «для кожної
     дитини» on the max; check the min wording).
  4. Military: same rules (income = грошове забезпечення incl. combat payments?) — check before any FAQ.

## 4. Inputs, defaults, edge cases

First screen: «Зарплата платника» (20 000 грн, seg «до податків | на руки»), children count stepper 1–3+ (default 1),
age of each child seg «до 6 | 6–18» (default 6–18). Folded: «Встановлена судом сума» (fixed sum → compare with minimum),
year (R.rates, 2027 what-if), other deductions (for the 50%/70% cap note).
Result: big = аліменти за місяць; dl: частка (1/4…), дохід після податків, мінімум на дитину(ей), рекомендований, лишається
платнику; split bar (платнику / дитині / податки). ctx: «На кожну дитину X грн» or «Піднято до мінімуму 1 756 грн».
Edge: share below minimum → floor (sum of per-child minimums); above 10 ПМ per child → cap; three children with one under 6.
Table: salary 8 647 / 10 000 / 15 000 / 20 000 / 30 000 / 50 000 × 1/2/3 children (6–18), clickable.

## 5. Worked examples (node 2026-12-22; base after 23% taxes — pending OPEN 1)

1. Salary 20 000 gross → 15 400 net; 1 child: 15 400 ÷ 4 = 3 850 грн (> 1 756 minimum).
2. Same, 2 children: 15 400 ÷ 3 = 5 133,33 грн (2 566,67 per child; minimum 2 × 1 756 = 3 512 → OK).
3. Same, 3 children: 15 400 ÷ 2 = 7 700 грн.
4. Minimum wage 8 647 → 6 658,19 net ÷ 4 = 1 664,55 < 1 756 (child 6–18) → 1 756; for a child under 6: 1 664,55 > 1 408,50 → 1 664,55.
5. 2027 minimum (if the law is signed): 1 562 / 1 947,50; recommended 3 124 / 3 895.

## 6. Telegram post idea

«Мінімальні аліменти з 1 січня 2027: 1 562 грн на дитину до 6 років і 1 947,50 грн на дитину 6–18 років (було 1 408,50 і
1 756). Але якщо ви вже платите більше, сума сама не зміниться.» + link — only after the budget law is signed.
