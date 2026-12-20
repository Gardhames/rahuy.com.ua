status: built — 2026-12-20 (section «Тариф на гарячу воду 2026» on taryfy + auto-fill in komunalni for Kyiv, Kharkiv, Lviv, Poltava, Khmelnytskyi; data in src/data/tariffs.json hotWater; moratorium re-checked 2026-12-20: still in force, no cancellation bill; Lutsk/Ternopil/others still open)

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
  dates as old as 2017, NO sources. Proven wrong on 2026-12-17: Kharkiv «93,22 / 80,62»: 80,62 is a NERC tariff that was
  never billed to households; the real «без рушникосушильника» price is 86,32 (see below). minfin's city list is frozen
  «на 1 лютого 2021» (Kharkiv 92,87, Lviv 101,86, Poltava 95,00, Khmelnytskyi 93,46) and is also not what people pay.
  Our angle: every figure with the decision link and date, the moratorium explained, «рушникосушильник» difference
  explained, and the «економічно обґрунтований тариф vs що платить населення» gap shown.

## 3. Figures

### 3a. Verified 2026-12-17 (primary or official sources; checked 2026-12-17)

**Moratorium (all cities).**
- Закон України № 2479-IX від 29.07.2022 «Про особливості регулювання відносин на ринку природного газу та у сфері
  теплопостачання під час дії воєнного стану та подальшого відновлення їх функціонування», in force 19.08.2022.
  Ст. 1 ч. 1: during martial law and for **six months after the month in which martial law ends or is cancelled**, it is
  forbidden to raise tariffs for gas distribution, heat energy (production, transport, supply) and the heat supply and
  **hot water supply services**. Ч. 2 freezes the household gas price at the 24.02.2022 level.
  Sources: kmu.gov.ua news 18.08.2022 (Мінрегіон: law signed, «протягом дії воєнного стану та шести місяців після його
  закінчення») https://www.kmu.gov.ua/news/oleksii-chernyshov-prezydent-pidpysav-zakony-iaki-zabezpechat-iak-tsinovu-stabilnist-u-sferi-teplopostachannia-tak-i-finansovu-spromozhnist-pidpryiemstv-teplokomunenerho-pid-chas-opaliuvalnoho-sezonu ;
  Держпродспоживслужба 27.09.2022 https://dpss.gov.ua/news/do-uvahy-spozhyvachiv-vstanovleno-moratorii-na-pidvyshchennia-taryfiv-na-komunalni-posluhy ;
  law text (FAOLEX copy) https://faolex.fao.org/docs/pdf/ukr213401.pdf ; Київтеплоенерго notice 09.2022 quoting the
  same wording https://kte.kmda.gov.ua/wp-content/uploads/2022/09/KTE-taryf-z-01.10.2022.pdf . zakon.rada.gov.ua still
  not fetchable from here.
- **Now households only:** Закон № 3220-IX від 30.06.2023 amended 2479-IX; since then budget/other/religious consumers pay
  economically justified tariffs, households keep the old ones (Київтеплоенерго notice 10.2024
  https://kte.kmda.gov.ua/wp-content/uploads/2024/10/Informuyemo.pdf ; Lviv council info sheet 2023 mentions 3220-IX
  «з 27.07.2023»). Also КМУ постанова № 502 від 29.04.2022 recommends not raising household heat/hot water/water tariffs.
- Household price = the tariff that applied on 24.02.2022 (Kyiv/Kharkiv notices say so). In practice most cities = the
  2021 (Kyiv: 2019) level.
- **Risk to watch:** lb.ua 28.09.2026 — the Cabinet committed (IMF memorandum, Ukraine Facility) to cancel the moratorium
  by end of 2026 and draft a gradual tariff path; increases would start only after martial law ends. No bill number found
  on 2026-12-17. https://lb.ua/economics/2026/09/28/768934_kabmin_skasuie_moratoriy.html . Re-check before publishing and
  on every tariffs update; the page must say «поки діє мораторій».

**Київ — КП «Київтеплоенерго».** Households: **97,89 грн/м³** (з ПДВ per minfin; one price, no towel-dryer split),
heat 1654,41 грн/Гкал. Set by розпорядження КМДА від 22.12.2018 № 2340, in force since 01.01.2019; unchanged since.
- Supplier article: «тарифи на теплову енергію для населення … незмінними, як і вже шість років поспіль … один кубічний
  метр гарячої води – 97,89 грн» https://kte.kmda.gov.ua/taryfy-na-opalennya-ne-zminyuvatymutsya-a-jogo-vartist-zalezhyt-vid-teplospozhyvannya-kozhnogo-budynku-kyyivteploenergo/
  and «на послугу гарячого водопостачання – 97,89 грн/м³. Такий тариф затверджено розпорядженням КМДА від 22.12.2018
  №2340 і він діє з 1 січня 2019 року» https://kte.kmda.gov.ua/pro-taryfy-na-opalennya-i-garyachu-vodu-v-tsogorichnomu-opalyuvalnomu-sezoni/
- Season 2026/27: «Тарифи КП «КИЇВТЕПЛОЕНЕРГО» … в опалювальному сезоні 2026-2027 рр. ЗАЛИШАЮТЬСЯ НЕЗМІННИМИ ДЛЯ
  КАТЕГОРІЇ СПОЖИВАЧІВ «НАСЕЛЕННЯ»»; economically justified tariffs from 01.10.2026 = розпорядження КМДА від 29.09.2026
  № 248 (https://kyivcity.gov.ua/npa/NPA_1052762/ , behind a Cloudflare check for us)
  https://kte.kmda.gov.ua/wp-content/uploads/2026/12/Taryfy-KP-z-01.10.2026.pdf ; tariffs page https://kte.kmda.gov.ua/tarufu/
- Justified 121,84–141,22 грн/м³ by variant (КМДА № 673 від 30.09.2022, per minfin) are what households would pay without
  the moratorium; 2022 act superseded by № 51 (15.09.2025) and № 248 (29.09.2026), figures of those not read.
- Bill: single per-m³ price «постачання гарячої води» + водовідведення on the hot water volume (cold water is inside the
  hot water price).

**Харків — КП «Харківські теплові мережі».** Households (з ПДВ):
**93,22 грн/м³ з рушникосушильником, 86,32 грн/м³ без рушникосушильника**; heat 1539,50 грн/Гкал with house/flat
meters, 39,38 грн/м² per month without meters.
- Рішення виконкому Харківської міської ради від 30.12.2021 № 1051 (amending № 872 від 27.10.2021): from 06.10.2021
  households pay no more than the 2020/2021 prices, п. 1.2 «за умови підключення рушникосушильників … – 93,22 грн за
  1 куб. м, з урахуванням податку на додану вартість; за відсутності рушникосушильників – 86,32 грн за 1 куб. м».
  Scan: https://www.hts.kharkov.ua/docs/2021_tarifi_1051.pdf (read as image 2026-12-17).
  Same figures = NERC постанова № 1776 від 10.12.2018 (from 01.01.2019; паливна складова 68,38 / 62,70)
  https://www.hts.kharkov.ua/tariffs_whw_all.php?pg=tariffs
- 2026/27: рішення виконкому ХМР від 19.08.2026 № 446 sets justified tariffs «при умові застосування для населення
  тарифів на рівні, що діяли станом на 24 лютого 2022 року» https://www.hts.kharkov.ua/tariffs_whw_all.php?pg=tariffs_2026_10
- Also on the bill: ТО внутрішньобудинкових систем ГВП 0,266 грн/м² (2022 figure, recheck if used). Since 06.2025 one
  sheet with Харківводоканал (cold water/sewer).

**Львів — ЛМКП «Львівтеплоенерго».** Households: **95,26 грн/м³** «з лічильниками і без», 2025 value, data provider
ЛМКП «Львівтеплоенерго», on the Lviv City Council open dashboard
https://dashboard.city-adm.lviv.ua/taryf_na_tsentralizovane_postachannya_garyachoi_vody_naselennyu_(z_i_bez_lichylnykiv)
(category page https://dashboard.city-adm.lviv.ua/statystyka/teplopostachannya?subCategory=292 ; heat for households
1468 грн/Гкал; budget/other consumers 236,88 грн/м³). Official but NOT the decision itself: VAT, towel-dryer variant
(bankchart: 95,26 with / 87,86 without) and the act number still open. Justified tariffs for households per рішення ВК ЛМР
від 25.11.2022 № 1137: 127,15 (ЦТП) / 139,76 (ІТП) грн/м³ без ПДВ (council info sheet 10.2023, read via fetch).


### 3a+. Verified 2026-12-18 (primary or official sources)

- **Львів — ЛМКП «Львівтеплоенерго»: 95,26 грн/м³ з рушникосушильником / 87,86 без, з ПДВ.** Постанова НКРЕКП від
  10.12.2018 № 1755 («Урядовий кур'єр» № 234, 11.12.2018): «95,26 грн за 1 куб. м, з урахуванням податку на додану
  вартість» / «87,86 грн за 1 куб. м …» https://www.nerc.gov.ua/acts/pro-vstanovlennya-tarifiv-na-poslugi-z-tsentralizovanogo-opalennya-ta-tsentralizovanogo-postachannya-garyachoi-vodi-shcho-nadayutsya-naselennyu-lvivskim-miskim-komunalnim-pidpri-616da71bac913 .
  Still billed in wartime: galinfo 27.04.2023, zaxid.net 25.09.2023 («95,26 грн»), city dashboard 2025 (above); supplier
  notice 2023 «зростати не будуть». Gap: no page literally says «on 24.02.2022 = постанова 1755» (consistent with all).
  Other Lviv supplier ЛКП «Залізничнетеплоенерго» not checked.
- **Хмельницький — МКП «Хмельницьктеплокомуненерго»: 87,59 грн/м³ з ПДВ** (one price). Рішення виконкому Хмельницької
  міськради від 09.10.2025 № 1422 (replaces № 1665 від 24.10.2024), п. 4: «Застосовувати, під час воєнного стану та протягом
  шести місяців після місяця, в якому воєнний стан буде припинено … 4.3.1. для потреб населення 87,59 грн./м³ (з ПДВ).»
  Set-but-not-applied household tariff 129,79 (п. 1.3.1). https://www.khm.gov.ua/uk/node/66761 (attachment
  202510091422.doc). bankchart's 93,46/80,95 is WRONG. Second supplier КП «Міськтепловоденергія» (bankchart 95,32/88,38) unverified.
- **Полтава — ПОКВПТГ «Полтаватеплоенерго»: 118,66 грн/м³ з ПДВ** (base); 122,93 with ЦТП upkeep; houses with own boiler
  105,72–127,98 by address. Supplier page «ТАРИФИ на послугу постачання гарячої води», рішення Полтавської обласної ради
  № 1048 від 30.09.2025 https://old.te.pl.ua/tarifi/tarifi-dlya-potreb-naselennya/ . Not a pre-war level: обласна рада
  рішення № 286 від 21.10.2021, applied from 01.05.2022 (poltava.to 09.06.2022: «з 96,71 грн до 118,66 грн/м³»; Суспільне
  15.09.2025 «населення – 118,66 (без змін)»). Show 118,66 + note «з ЦТП 122,93».
- **Тернопіль — КП «Тернопільміськтеплокомуненерго»: 80,58 грн/м³ з ПДВ** (ЦТП and ІТП) — supplier notice annex
  https://ternopilcity.gov.ua/app9/inform-namir-23-24-dod-3.pdf («існуючий» tariff kept for households from 01.10.2023);
  act per annex 1: рішення виконкому № 1105 від 01.12.2021 (із змінами) — figure-to-act link not confirmed → partial.
- **Луцьк — still no figure.** Council 11.09.2024: «Для населення залишаються тарифи, які діють ще з 24 лютого 2022 року»
  https://www.lutskrada.gov.ua/publications/z-pershoho-zhovtnia-u-lutskii-hromadi-diiatymut-novi-taryfy-na-teplo-ta-hariachu-vodu .
  The 2021 decision PDF (lutskrada download 116102) and teplo-dkp.lutsk.ua/ua/taryfy/ are closed to automated reading.
  History (do not publish): 2019 № 635-1: 95,41/87,43; 2020–21: 90,60; 02.2021: 117,72/122,75. Do NOT use 199,87/213,58/198,71.
  → owner could open https://teplo-dkp.lutsk.ua/ua/taryfy/ in a browser (only if Lutsk demand grows; SC had 1 impression).
- **Moratorium status 2026-12-18:** no registered bill and no adopted act cancelling it (lb.ua 28.09.2026 commitment only;
  MP Kamelchuk 09.10.2026 «питання … немає»; Kucherenko 05.11.2026: Naftogaz wants it after the 2026/27 season; LIGA360
  23.10.2026: in force during martial law + 6 months). Re-check before publishing.
- **Bill structure (national rule):** cold water is inside the hot water price (постанова КМУ № 869 від 01.06.2011, п. 70,
  via kodeksy.com.ua); водовідведення for the hot volume is billed by the vodokanal (Kyiv consumer annex
  https://kyivcity.gov.ua/img/item/general/11020.pdf).
- Vinnytsia, Cherkasy: still only bankchart → do not publish.

### 3b. (2026-12-17, superseded where 3a+ covers the city) Confirmed by a professional source only

- **Полтава — ПОКВПТГ «Полтаватеплоенерго»: 118,66 грн/м³** for households, «залишаються на рівні 2021 року», heat
  1925,76 грн/Гкал (Суспільне Полтава 15.09.2025
  https://suspilne.media/poltava/1115602-poltavateploenergo-planue-pidvisiti-tarifi-dla-castini-spozivaciv-kogo-stosuetsa/ ;
  bankchart agrees). Tariffs are set by the **Полтавська обласна рада** (oblast-owned company): рішення від 30.09.2025
  № 1048, amended at the 52nd session 27.03.2026 (agenda https://oblrada-pl.gov.ua/sites/default/files/field/docs/115_5.pdf).
  Open: text of № 1048, VAT, towel dryer, any 2026/27 decision.
- **Луцьк — ДКП «Луцьктепло»:** households keep tariffs set by рішення виконкому Луцької міськради від 30.09.2021
  № 775-1 (volynnews.com 16.09.2026). **No household figure found.** vsn.ua / 24.lutsk.ua give 199,87 (Т1) / 213,58 (Т2)
  / 198,71 (Т3) грн/м³ з ПДВ, but that is the new (justified) tariff for other consumers, NOT what households pay; don't
  use. lutskrada.gov.ua blocks our fetcher (Akamai «Access Denied»), its downloads come back as binary.
- **Хмельницький — МКП «Хмельницьктеплокомуненерго»:** executive committee decision 28.05.2026 № 823 (read, docx on
  khm.gov.ua) says tariffs are kept «на рівні 2021 року»; the company's 2025 report says the household hot water tariff
  contains cold water at 7 грн/м³. Current tariff act = рішення виконкому від 24.10.2024 № 1665 (cited in a NERC
  document). **No figure verified** (bankchart 93,46/80,95 and 95,32/88,38 — two suppliers?; minfin 93,46 as of 2021).

### 3c. Unverified (secondary only — do not publish)

- Євро-Реконструкція (Київ, Darnytsia CHP area): minfin 2021 = 75,96 грн/м³; no 2026 confirmation found.
- bankchart list: Вінниця 95,28/95,28; Дніпро 97,39/88,19; Запоріжжя 87,76; Івано-Франківськ 110,05/76,29;
  Миколаїв ТЕЦ 98,95/90,36; Одеса 75,12/69,48; Рівне 105,78/97,78; Суми 91,37/84,42; Херсон 82,81/76,35;
  Черкаси 94,49/87,26; Чернігів 77,97 and 149,00. Given the Kharkiv error, treat every row as suspect.
- NERC sets tariffs only for big licensees; most cities' heat suppliers are set by executive committees (Poltava: oblast
  council).

## 4. Inputs / edge cases

- Several suppliers per city (Київ: Київтеплоенерго vs Євро-Реконструкція; Львів: also ЛКП «Залізничтеплоенерго»; Суми,
  Черкаси, Чернігів, Хмельницький) → supplier select under the city.
- Towel dryer connected or not → two prices where the decision gives two (Kharkiv: 93,22 / 86,32, difference 6,90 грн/м³);
  Kyiv has one price. Default «з рушникосушильником» (most old buildings have it connected).
- Bill structure (checked): Kyiv and Kharkiv bill «послуга з постачання гарячої води» as one price per m³ (cold water
  inside it) + водовідведення on the hot volume + small fixed items (абонплата / ТО ВБС). No «компонент + Гкал» structure
  found in the cities checked; keep the calculator per-m³.
- Водовідведення is charged on hot water volume too (already in the calculator: checkbox «Водовідведення рахувати й за
  гарячу воду»).
- Moratorium text for the page: «Поки діє воєнний стан і ще 6 місяців після місяця, коли його скасують, тариф на гарячу
  воду для населення не підвищують (Закон № 2479-IX). Тому в Києві платять 97,89 грн, хоча обґрунтований тариф вищий.»

## 5. Worked examples (node, 2026-12-17)

- Kyiv 3 м³: 3 × 97,89 = 293,67 грн (+ водовідведення 3 × Kyiv sewer tariff from tariffs.json).
- Kharkiv 3 м³ with towel dryer: 3 × 93,22 = 279,66 грн; without: 3 × 86,32 = 258,96 грн; difference 20,70 грн
  (6,90 грн/м³).
- Lviv 3 м³: 3 × 95,26 = 285,78 грн (VAT/variant still to confirm).
- Kyiv gap to justified tariff: 121,84 − 97,89 = 23,95 … 141,22 − 97,89 = 43,33 грн/м³ (2022 justified figures).

## 6. Telegram post idea

«Скільки коштує куб гарячої води: Київ 97,89, Харків 93,22 (86,32 без рушникосушильника), Львів 95,26 грн. Чому ціни
не змінювались з 2019–2021 і що буде після мораторію» — only after Lviv details + Poltava act are confirmed.

Next steps:
1. Poltava: read рішення обласної ради від 30.09.2025 № 1048 (+ changes 27.03.2026, any 09.2026 decision) on
   oblrada-pl.gov.ua — confirm 118,66, VAT, towel dryer.
2. Lviv: find the household act (ухвала/рішення ВК ЛМР) with 95,26 and the «без рушникосушильника» price; check
   ЛКП «Залізничтеплоенерго».
3. Lutsk (SC query): household figure from рішення № 775-1 від 30.09.2021 — lutskrada.gov.ua blocks us; try Луцьктепло's
   own site, a Volyn news piece quoting the figure, or ask the owner to open the PDF in a browser.
4. Khmelnytskyi: рішення виконкому від 24.10.2024 № 1665 text (khm.gov.ua), household hot water price.
5. Kyiv: Євро-Реконструкція household price; the КМДА act № 2340 text if kyivcity.gov.ua becomes reachable.
6. Before publishing: re-check the moratorium status (lb.ua 28.09.2026: Cabinet plans to cancel it by end of 2026).
2026-12-18: steps 1, 2, 4 done (3a+); Lutsk still blocked; status → ready for 5 cities (Kyiv, Kharkiv, Lviv, Khmelnytskyi, Poltava) + Ternopil partial.
Build plan: tariffs.json «hotWater» per city {price, priceNoDryer?, supplier, act, url, checked, sourceRu}; taryfy h2 «Тариф на гарячу воду 2026: ціна за 1 м³ по містах» + moratorium note; komunalni: auto-fill hot water price by city + source line; ru parity; test cases Kyiv 3 м³ = 293,67, Khmelnytskyi 3 м³ = 262,77.
