status: researching — 2026-12-30 (strong demand, formula clear from media; 2027 levels and the averaging period NOT read in a primary text yet)

# Калькулятор малозабезпечених 2027 (допомога малозабезпеченим сім'ям)

Task: money. Slug idea: `kalkulyator-malozabezpechenykh`. Title must carry the year (searches do).

## 1. Search intent (autocomplete uk/UA, 2026-12-30)
- «калькулятор малозабезпечених» + 2026 онлайн, 2026, **2027**, **2027 онлайн**, 2025, сімей, «онлайн калькулятор малозабезпечених» (also seen in the
  «онлайн калькулятор» seed of the credit page: «онлайн калькулятор малозабезпечених 2027»). Demand is calculator-shaped (people want a number).
- Neighbours: «калькулятор субсидії» (2026, на тверде паливо, на оренду житла, впо) — separate, more complex (subsidy formula), later.
- Proposed title «Калькулятор малозабезпечених 2027: скільки допомоги на сім'ю» (≈58), H1 «Калькулятор допомоги малозабезпеченим сім'ям 2027».
  h2: «Як рахують допомогу малозабезпеченим у 2027 році», «Прожитковий мінімум і рівень забезпечення 2027: таблиця», «Який дохід
  враховують», «Базова соціальна допомога: що зміниться з 2028 року», «Приклади». FAQ: «Скільки допомоги на дитину?», «Чи можна
  отримувати, якщо працюю?», «Коли перейдуть на базову соціальну допомогу?».

## 2. Competitors / sources seen (2026-12-30)
- fakty.com.ua 17.12.2026 (cites msp.gov.ua, kmu.gov.ua, pfu.gov.ua, zakon 371-2025-п, 5012-20); uapress.info 26.12.2026 (example 5 392 грн);
  7eminar 18560 (29.10.2026, law 5012-IX); zagittya, mignews. Articles with one example each; no calculator seen in these. Check the
  calculators that rank for «калькулятор малозабезпечених 2026» before building (the head term may have tools).
- Our angle: family builder (adults / disabled / children by age) → level, income → payment, table, what-if «+1 дитина», link to alimony.

## 3. Rules and figures
FROM MEDIA (agree with each other; primary not read):
- Payment = рівень забезпечення ПМ for the family − середньомісячний сукупний дохід (Закон 1768-III «Про державну соціальну допомогу
  малозабезпеченим сім'ям»). Levels 2027 (fakty, uapress): працездатні 60% of 3 691 = 2 214,60; непрацездатні / з інвалідністю 100% of
  2 878 = 2 878; діти до 6 років 145% of 3 124 = 4 529,80; діти 6–18 145% of 3 895 = 5 647,75. Fakty: «Ці відсотки у 2027 році залишаються незмінними».
  ПМ 3 691 / 3 124 / 3 895 = our rates.json 2027 (law 5119-IX). **2 878 (непрацездатні) is not in rates.json — verify in the budget law.**
- Base social aid: Закон № 5012-IX «Про базову соціальну допомогу» (adopted 13.10.2026, published «Голос України» 29.10.2026 per 7eminar);
  in force for payments from **1 January 2028** (7eminar, fakty, uapress; znaj.ua 15.10 said 2027 = outdated), transition during 2028.
  2027: the old benefit continues + КМУ experiment № 371 (25.03.2025): base 4 500 грн, 100% first applicant, children and I–II group
  disability, 70% (3 150) other members (fakty citing ПФУ; znaj says 100%: contradiction, check постанова 371 text).
OPEN (must close before building):
1. Primary text for the 2027 levels (are the 60/100/145% in the budget law 5119-IX art. 7–8 or in Закон 1768-III / КМУ?). Read zakon.rada
   copies via kodeksy or ПФУ regional pages.
2. Averaging period of income (Порядок КМУ № 250 від 24.02.2003: 6 months? quarter before application) and which incomes count.
3. Eligibility filters worth showing as notes (unemployed able-bodied, property, deposits, purchases > 50 000 грн…). Only with a source.
4. Cap: допомога не більше 75% рівня? (Some sources mention a cap for families with working-age members not working: check.)

## 4. Inputs
Steppers: працездатні дорослі, непрацездатні / з інвалідністю, діти до 6, діти 6–18; «Сукупний дохід сім'ї за місяць» (average). Result: level,
payment per month, ×6 months. Table of levels. What-if: +1 child, income +1 000 грн. Base aid (experiment) as a collapsed comparison only if № 371 is read.

## 5. Worked examples (node 2026-12-30, media figures)
1. Mother (працездатна) + children 4 and 9: 2 214,60 + 4 529,80 + 5 647,75 = 12 392,15; income 7 000 → 5 392,15 грн (uapress: «близько 5392»).
2. Two working-age adults + child 12, income 6 000: 2 × 2 214,60 + 5 647,75 = 10 076,95 → 4 076,95 грн.
3. Single person with disability, income 2 000: 2 878 − 2 000 = 878 грн.
4. Base aid (experiment): mother + 2 children 4 500 × 3 = 13 500, income 8 000 → 5 500 грн (fakty).

## 6. Telegram idea
«Скільки допомоги отримає мама з двома дітьми у 2027 році»: example 1 + a link with the family in the address.
