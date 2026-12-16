status: researching — 2026-12-16

# Гаряча вода: тарифи по містах (addition to existing pages, not a new page yet)

Targets: `taryfy-komunalni-posluhy` (new section/table «Тариф на гарячу воду 2026») and `kalkulyator-komunalnykh-posluh`
(hot water price auto-filled by city; today the user must type it — the page shows a note asking for it).

## 1. Search intent (autocomplete uk/UA 2026-12-16 + Search Console)

- «гаряча вода тариф» (+ київ, київ 2026, полтава, харків, хмельницький, львів, черкаси); «тариф на гарячу воду» (+ київ
  2026, харків, полтава, хмельницький 2026, львів, полтава 2026, «київ євро реконструкція»); «ціна гарячої води» (+ київ,
  львів, хмельницький, полтава, луцьк, київ 2026, вінниця, тернопіль, харків); «калькулятор гарячої води» (+ київ,
  полтава, львів).
- Search Console (ops/data/metrics-latest.json, used only as keyword input): «1 куб гарячої води ціна луцьк 2026»
  → taryfy (pos 36); «калькулятор горячей воды» → komunalni (pos 60). We already get shown for it without content.
- Proposed h2 on taryfy: «Тариф на гарячу воду 2026: ціна за 1 м³ по містах»; FAQ «Скільки коштує куб гарячої води в
  Києві?». Calculator: city select fills the hot water price + source line (like cold water now).

## 2. Competitors

- index.minfin.com.ua/ua/tariff/kiev/hotwater/: Kyiv, 6 variants (ІТП/ЦТП/metering), martial-law rate 97,89.
- bankchart.com.ua tarify_na_goryachu_vodu (title «в грудні 2026»): 25 suppliers, with/without towel dryer, effective
  dates as old as 2017, NO sources; Kyiv row (97,89 / 90,54 from 01.04.2020) contradicts minfin. Our angle: every figure
  with the decision link and date, the moratorium explained, «рушникосушарка» difference explained.

## 3. Figures (secondary sources — NOT publishable until each is checked at the supplier / city council / NERC)

- Kyiv, КП «Київтеплоенерго»: economically justified 121,84–141,22 грн/м³ by variant (КМДА розпорядження № 673 від
  30.09.2022, per minfin); households pay 97,89 during martial law and 6 months after it ends (minfin quote). Check:
  kyivcity.gov.ua news «тарифи на тепло і гарячу воду для населення залишаються незмінними» (fetch failed today) and the
  КМДА act.
- Moratorium on raising heating/hot water tariffs for households during martial law: believed to be Закон № 2479-IX
  (29.07.2022) — NOT verified today (zakon.rada.gov.ua closed to our fetcher). Must confirm the law and its end condition.
- bankchart list (with towel dryer / without), unverified: Вінниця 95,28/95,28; Дніпро 97,39/88,19; Запоріжжя 87,76;
  Івано-Франківськ 110,05/76,29; Львів (Львівтеплоенерго) 95,26/87,86; Миколаїв ТЕЦ 98,95/90,36; Одеса 75,12/69,48;
  Полтава 118,66; Рівне 105,78/97,78; Суми 91,37/84,42; Харків 93,22/80,62; Херсон 82,81/76,35; Хмельницький 93,46/80,95
  and 95,32/88,38; Черкаси 94,49/87,26; Чернігів 77,97 and 149,00. Luck: Луцьк not listed (SC query!) → find
  Луцьктепло decision.
- NERC sets tariffs only for big licensees; most cities' heat suppliers are set by executive committees (as for water).

## 4. Inputs / edge cases

- Several suppliers per city (Київ: Київтеплоенерго vs Євро-Реконструкція; Львів, Суми, Черкаси, Чернігів, Хмельницький)
  → supplier select under the city.
- Towel dryer connected or not → two prices; default «з рушникосушаркою» only where the supplier gives one price.
- Hot water ≠ cold water + heating in the bill: some cities bill «послуга з постачання гарячої води» per m³, others
  «компонент на гарячу воду» + heat for heating it (Гкал/м³). Calculator must follow the city's bill structure — decide per
  city after reading decisions.
- Водовідведення is charged on hot water volume too (already in the calculator: checkbox «Водовідведення рахувати й за
  гарячу воду»).

## 5. Worked examples (to compute when figures are verified)

- Kyiv 3 м³ hot water: 3 × 97,89 = 293,67 грн + водовідведення 3 × (Kyiv sewer tariff from tariffs.json).

## 6. Telegram post idea

«Скільки коштує куб гарячої води у вашому місті: від 75 до 149 грн (рушникосушарка додає до 34 грн)» — only after the
table is verified.

Next steps: Kyiv (КМДА act + moratorium law), Lutsk, Kharkiv, Lviv, Poltava, Khmelnytskyi first (demand order).
