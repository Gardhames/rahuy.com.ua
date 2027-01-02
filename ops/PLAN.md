# Plan

## Month 1 (Dec 2026)
### Week 1
- [x] Site skeleton, build, sitemap, JSON-LD
- [x] Calculator: battery + inverter runtime (`akumulyator-invertor`)
- [x] Calculator: credit / installment with real APR (`kredyt-rozstrochka`)
- [x] GitHub Pages enabled — live at gardhames.github.io/rahuy.com.ua (2026-12-06)
- [x] Redesign + UX (2026-12-06): sticky result (desktop) / answer bar (mobile), related links, og:image, share links
- [x] Query research + rewrite titles/descriptions/H1/sections for both calculators and home (2026-12-06)
- [x] Calculator: salary net/gross 2026 (`zarplata-na-ruky`), ПДФО 18% + ВЗ 5%, ПСП incl. 2+ kids, ЄСВ 22% employer (2026-12-07)
- [ ] **Before 2027-01-01:** salary page → 2027 figures once the 2027 budget law is signed (planned МЗП 9 546, check прожитковий
      мінімум → ПСП/limit, ЄСВ max base; check ВЗ rate unchanged). Keep 2026 table as «2026» or switch title to 2027 — decide with SC data.
      Same for FOP calc. Re-verify on zakon.rada.gov.ua.
- [ ] Salary page ideas: підвищена ПСП 150%/200% (verify per-child rules first), hourly (52 грн/год 2026), vacation pay («калькулятор відпусток» in suggest)
- [x] Calculator: FOP single tax + ЄСВ + військовий збір 2026 (groups 1–3) — `kalkulyator-fop`, released 2026-12-08
- [x] Calculator: car customs clearance (розмитнення авто) — released 2027-01-02
- [x] Calculator: utilities `kalkulyator-komunalnykh-posluh` + tariffs page `taryfy-komunalni-posluhy` (2026-12-10, owner /goal).
      Data: src/data/tariffs.json (hand-verified) + src/data/live.json (scripts/fetch-tariffs.mjs, .github/workflows/tariffs.yml daily:
      OREE DAM price, Kyiv water from data.gov.ua). MUST-DO: Kyiv water tariff expires 2026-12-31 (auto-picks new KMDA act if published
      in open data; else check manually early Jan); Lutsk to 2026-12-31; Kharkiv/Rivne switch 2027-01-01 automatically (daily rebuild);
      other 2027 water proposals: Чернігів, Чернівці, Тернопіль, Ужгород, Дніпро, Запоріжжя, Полтава, Біла Церква — re-check in January.
      Business water not confirmed: Кривий Ріг, Кропивницький. Household power 4,32 and gas 7,96 valid to 2027-04-30. Gas distribution
      tariffs for 2027 (NERC) — check in January. YASNO business price + Naftogaz business gas price change monthly: update each month.
      Titles contain «2026» — switch to 2027 in January. DONE 2026-12-29 (Claude Duet), see «2027 content» below.
- [x] Contact email on /pro-sait/ (rahuy.com.ua@gmail.com)
### Ideas from query research (2026-12-06)
- [x] Power bank: «скільки працює роутер від повербанка» — `router-vid-poverbanka`, released 2026-12-09 (router/ONT/mesh/DSL, 5 V / PD 12 V / boost cable, reverse mode)
- [x] Inverter sizing: `potuzhnist-invertora`, released 2026-12-10 (start multipliers, 25% headroom, surge 1.5×, VA/W for inverter 0,8 and UPS 0,6,
      12/24/48 V by Victron limits, DC current, "check my inverter" mode, what-if). Ideas: add hybrid/solar sizing only with solid sources.
- [ ] Battery capacity for inverter: "розрахунок ємності акумулятора для інвертора" (maybe a mode of the battery calc)
### Week 2
- [ ] 5 more calculators (ideas: «базова соціальна допомога 2026» calculator (new in home suggest 12-10, verify law first), generator fuel consumption, power station sizing, salary net from gross,
      deposit income after tax, subsidy estimate, ОСАГО? (only if a reliable source exists), BMI? (low priority))
- [ ] Telegram channel: owner creates channel + bot; Claude posts via GitHub Actions (bot token in repo secrets)
### Before monetization (must)
- [ ] Move hosting GitHub Pages → Cloudflare Pages (GitHub Pages ToS: not for running an online business).
      Prepare config, then guide owner (~20 min): Cloudflare Pages project from repo, output dir docs/, custom domain.
### Growth ideas (owner discussion 2026-12-06)
- [ ] Embeddable calculator widget for other sites (iframe) with a branded, nofollow/plain credit link — no keyword-anchor links
- [ ] Linkable asset: data table/article media can cite (e.g. «скільки протримає акумулятор»), then owner sends pitches I draft
- [ ] Google Ads Keyword Planner (free) for real search volumes once owner has an Ads account
- [ ] Month 3 ads test can double as title A/B test (headline CTR → page titles)
### Week 3
- [ ] Internal linking between related calculators, page speed check
- [ ] Affiliate programs for electronics stores (owner signs up)
- [x] Google Search Console verified (domain property, 2026-12-06); [x] sitemap submitted (2026-12-06, status OK)
- [ ] AdSense application once ≥10 solid pages
### Week 4
- [ ] Review Search Console impressions, improve pages that get impressions; first report to owner

## Release 2026-12-08: FOP calculator — DONE 2026-12-08 (draft removed, in sitemap/home/related; TG post today 18:30 + 12-13)
- Page src/pages/kalkulyator-fop.html is built with `"draft": true` (noindex, not in sitemap/home/related). Preview: https://rahuy.com.ua/kalkulyator-fop/
- Release steps (daily run 2026-12-08): re-check that figures still hold (2027 budget not yet in force), remove `"draft": true`
  and `draft_until_release` in ops/keywords.json, `node build.mjs`, commit+push; ask owner to request indexing for the URL in Search Console.
  TG post telegram/queue/2026-12-08-01-fop.html waits for the page to lose noindex (requireIndexable), after 18:30.
- When the 2027 budget law is in force: update MZP/PM-based numbers on salary + FOP pages (MZP 9 546 per draft).
  Status 2026-12-08: bill 16000 passed 1st reading 28.10.2026; govt approved 2nd-reading version; not adopted as a whole yet.
  Draft 2027 numbers (7eminar 21355, unverified until law): МЗП 9 546 (57,5/год), ПМ працездатних 3 691, ЄСВ min 2 100,12,
  ЄП 1 гр 369,10 / 2 гр 1 909,20, ВЗ 1–2 гр 954,60, limits 1 594 182 / 7 961 364 / 11 140 182. Demand «податки фоп 3 група 2027» already in suggest.

## 2027 switch (law № 5119-IX, adopted 2026-12-10, SIGNED 2026-12-23; official publication not confirmed yet)
Everything is prepared; one data change turns it on. EVERY daily run until done:
1. Check whether the law «Про Державний бюджет України на 2027 рік» is signed and published (zakon.rada.gov.ua; search news).
   Re-check МЗП 9 546 and ПМ для працездатних 3 691 in the published text.
2. When published: in src/data/rates.json set "2027".inForce = true, "url" = the zakon.rada.gov.ua link, "law" = the law's
   name and number. Effects: FOP + salary calculators offer «У 2027 році» in «Для порівняння» (what-if) until 31.12, and from
   1 January 2027 calculate with 2027 rates by default (2026 stays one tap away for declarations); payment amounts for 2027
   periods lose the «≈». No other code change needed (calc.js R.rates / R.otherYear).
3. Release src/pages/shcho-zminytsia-2027.html (remove "draft": true; table + status line are generated from rates.json),
   add it to ops/keywords.json (seeds: мінімальна зарплата 2027, єсв 2027, податки фоп 2027, ліміти фоп 2027,
   прожитковий мінімум 2027), ask the owner to request indexing. TG post telegram/queue/2026-12-14-01-zminy-2027.html is
   gated by requireIndexable and goes out by itself after the release.
   BEFORE releasing: check other 2027 tax changes for FOP (e.g. any adopted bill on VAT for single-tax FOP, IMF benchmark);
   if adopted, add a section with sources, otherwise keep the page's scope sentence (only changes from МЗП/ПМ).
   DONE 2026-12-23 (step 3, before step 2): signed (Rada card 70773: «Повернуто з підписом від Президента України» 23.12.2026; mind.ua, glavcom).
   A signed law's figures don't change, so the page was released with an honest status line («підписав…, чекаємо офіційної публікації»).
   rates.json inForce is still false: publication is not confirmed. zakon.rada.gov.ua is closed to automated reading, so look for
   news «опубліковано в Голосі України» / a published date on the Rada card. THEN: inForce = true + url https://zakon.rada.gov.ua/laws/show/5119-20.
   MUST happen before 2027-01-01, otherwise salary/FOP/alimony keep 2026 as the default year.
   DONE 2026-12-24: published in «Голос України» 24.12.2026 (golos.com.ua/article/394015 in its «Закони» section, PDF z-5119-ix.pdf;
   Rada card: «Закон підписано», «Розсилання акта» 23.12). rates.json 2027 inForce = true, url zakon.rada.gov.ua/laws/show/5119-20.
   Page texts (FOP, salary, alimony, «Що зміниться») say «опубліковано 24 грудня». Simulated 2 Jan 2027: FOP default 5 100,12
   (3 група 50 000), salary 15 400 and alimony 3 850 unchanged, no notes, no JS errors.
   meta.teaser may now be {"2026": …, "2027": …} (build.mjs + scripts/lib.mjs yearText): FOP uses it, so tests stay green on 1 January.
   og cards for FOP and salary with 2027 numbers: DONE 2026-12-29 (made with the clock set to 2 January).
   Other 2027 changes: FOP mandatory VAT = only bill № 16307 (from 01.01.2028, not adopted); platforms tax № 4903-IX = own research file.
   Status 2026-12-22: still not signed (news search: only «Рада ухвалила» 10.12; dtkt 17.12 articles still say «ухвалила»).
   Status 2026-12-20: still not signed (news search: only «Рада ухвалила» 10.12, KMU «Парламент ухвалив»).
   Status 2026-12-19: still not signed (news search: only «Рада ухвалила» 10.12; KP «підписав» article = 2026 budget amendments, June).
   Status 2026-12-18: Rada card — signed by the Speaker and «направлено на підпис Президенту» 17.12.2026 (file label «№ 5119-ІХ»,
   not confirmed as the law number); not signed by the President yet. Status 2026-12-17: still not signed (KMU news only «Парламент ухвалив», 10.12). Status 2026-12-16: still not signed (news only about the Rada vote 12-10). Status 2026-12-11: FOP mandatory VAT = only a Minfin draft (published 24.11.2026: 85 000 EUR, from 1 Jan 2028, 7eminar 16882);
   bill 16037-д (VAT administration: monthly/quarterly periods, VIN/IMEI in invoices from 2027) adopted 11.11.2026, signature
   not confirmed; it does not move single-tax FOP to VAT. Budget 16000: not signed as of 12-11, 12-12 and 12-13 (news search: only «Рада ухвалила» articles).
4. January (content, after the switch): salary + FOP pages still say «2026» in titles, H1, tables, FAQ and text
   (FOP table rows 1 902,34 / 864,70 / limits; salary «Мінімалка 8 647» chip and table). Rewrite them for 2027, keep a short
   «як було у 2026» line. Mind the title cooldown in ops/keywords.json; teasers (meta.teaser) must match the new defaults
   (scripts/test.mjs checks it).

   DONE 2026-12-29 (Claude Duet, owner's yes in the project chat): all of step 4 + the og cards.

## 2027 content, done 2026-12-29 — what is left to check
- Water from 01.01.2027 (tariffs.json water.cities[].next): Харків, Рівне (before), + Запоріжжя (ВК № 939, 14.12), Луцьк (ВК № 765-1, 16.12),
  Ужгород (ВК № 650, 21.12), Черкаси (ВК 14.12, act number not found), Полтава (облрада 24.12, act number not found; till 31.12.2027).
  Lutsk: the city page lists 33,81 / 37,77 under «з ПДВ», but these are the prices WITHOUT VAT (volynnews; other media 40,57 / 45,32 with VAT;
  29,86 / 37,56 before was with VAT). Cherkasy: 24,49 / 28,85 read as without VAT, like the current 23,81 / 23,45 (council post says «без ПДВ» only for those).
- NOT approved on 29.12 (check daily in early January): Київ (current act till 31.12, +6% asked), Львів 76,65, Дніпро 88,75, Чернівці 85,54, Тернопіль 98,99,
  Одеса 101,89, Кривий Ріг 108,15, Чернігів 92,98 (draft for the ВК of 3.12, outcome not found), Біла Церква (≈121 asked in autumn).
  Кропивницький: rejected 22.12, back in March. Миколаїв: postponed. Вінниця, Житомир, Суми, Хмельницький, Івано-Франківськ: nothing found.
  The paragraph «Ще в кількох містах…» on the tariffs page is dated 29 December: rewrite it when decisions come.
  Status 2026-12-31: Kyiv still not approved (vodokanal.kyiv.ua: only the notice of 2027 calculations, current act № 242 from 25.09.2026; censor 10.12
  «рішення ще немає», uapress 17.12 «рішення КМДА немає»). From 01.01 komunalni shows «діяв до 31.12.2026… рахуємо за останнім» (expected behaviour);
  the daily tariffs workflow picks a new act from data.gov.ua by itself.
- {{tariffs:water-changes}} (build.mjs) lists cities with next.from = 2027-01-01: keep the old hh/biz + next until the block is no longer needed
  (≈ March), then fold next into the main record.
- Gas distribution for business from 01.01.2027: tariffs.json gas.bizNext (НКРЕКП 22.12.2026). Values from the regulator's draft justification PDF; the two
  numbers changed at adoption (Полтавагаз 3,41, Тернопільміськгаз 1,12) from censor.net. Compare with data.gov.ua when it is updated.
- Sick pay / maternity: daily maximum = ЄСВ base of the month BEFORE the sick note (January 2027 still 5 681,34), each month of the period capped by its own
  year's base. Primary text of Порядок № 1266 not read (zakon.rada refuses automated reading): confirm when possible.
- January, monthly: YASNO business price and Naftogaz business gas (still «грудень 2026»).

## Owner 2026-12-16: statistics → Claude Duet
No more metrics collection/analysis/reporting in daily runs; that time goes to research files in ops/research/ (CLAUDE.md step 2a).

## Owner's list 2026-12-10 («делаем все кроме клаудфлейр»)
Done 2026-12-10: 404 page; automatic checks (scripts/test.mjs, also in the tariffs workflow); interface budget
(scripts/ui-audit.mjs + ops/ui-budget.json); save/print PDF; devices carried inverter ⇄ battery; «Чи встигне зарядитись між
відключеннями»; credit offers comparison; offline (service worker + manifest + offline page); waterfall diagrams (battery
energy, salary money path); 2027 preparation (above).
Next, one per daily run, each only after an autocomplete demand check and with sources (CLAUDE.md SEO rules):
- [x] відпускні — `kalkulyator-vidpusknykh`, released 2026-12-17 (+ /ru/): vacation pay and unused-leave compensation, salary × 12 ÷ 365
      (no holidays subtracted under martial law), fewer months / unpaid days / actual total / bonuses in a folded block, month
      select from 2024-01 (2023 average for old days), table 8 647–60 000 × 14/24 days, 4 test cases. TG posts 12-19, 12-22.
      MUST-DO: when the 2027 law is in force nothing changes in the formula (МЗП only in a note via R.rates()); title says 2026 → 2027 in January.
- [x] лікарняні — `kalkulyator-likarnianykh`, released 2026-12-18 (+ /ru/): стаж seg 50/60/70/100%, employer days 1–5 / ПФУ, child care
      (ПФУ from day 1, > 14 days warning), < 6 months cap МЗП ÷ 30,44, max 20 МЗП ÷ 30,44 (rates of the start month's year, note if
      not in force), table 8 647–40 000 × стаж, 5 test cases. TG posts 12-21, 12-24. January: title «2026» → 2027 with the rest.
- [x] декретні — `kalkulyator-dekretnykh`, released 2026-12-19 (+ /ru/): seg «Працюю за наймом | ФОП» (salary or ЄСВ × 100 ÷ 22),
      days field + chips 126/140/180 (ЧАЕС 1–3, 3 sources), min 284,07 / max 5 681,34 / < 6 months 568,13 per day (rates of the
      start month's year), not taxed, before/after birth split, FOP table by ЄСВ, salary table 126/140, 5 test cases. Sick pay
      page «А декретні?» now links to it. TG post 12-26. January: title «2026» → 2027 with the rest.
- [x] ПДВ: виділити / нарахувати 20% (і 7%, 14%) — `kalkulyator-pdv`, released 2026-12-11 (amount in words, table, Excel formulas, TG post 12-15)
- [x] депозит — `kalkulyator-depozytu`, released 2026-12-22 (+ /ru/): sum / rate / term chips 3·6·12 / seg щомісяця | в кінці |
      капіталізація; ПДФО 18% + ВЗ 5% per accrual (net capitalized), net yield %, split, waterfall, what-if (cap ↔ no cap, +1 п.п.,
      6/12 months), compare up to 4 offers, table 10 000–500 000 × 3/6/12 + cap, guarantee note > 600 000. No year in the title.
      ОВДП not on the page (no ПКУ subparagraph). Ideas: top-up field (ru suggest «с пополнением»). TG post 12-28.
- [x] розмитнення авто — `rozmytnennia-avto`, released 2027-01-02 (+ /ru/): fuel seg бензин/дизель/гібрид/електро, cm³ or kWh, year, price € | $,
      folded: delivery to the border, EU origin EUR.1 (мито 0), new car (5% for petrol/hybrid > 3 000 cm³), NBU EUR/USD (live for today,
      default 02.01.2027). ПКУ пп. 215.3.5-1 / 190.1 and Митний тариф read on docs.dtkt.ua; pension fee 3/4/5% (165/290 ПМ) as a separate line;
      what-if next year / EUR.1; table years × 1,6/2,0 petrol, 2,0 diesel; 6 test cases; TG post 01-07.
      MUST-DO 1 January 2028: CY follows the calendar (Квік +1 by itself) — update teaser/tests/text examples («у 2027 році … 8»), the
      pension-fee thresholds (ПМ 2028 from rates.json) and the status of bills 15194/15195. Watch: military import bills; new Customs Code 15450.
- [x] аліменти — `kalkulyator-alimentiv`, released 2026-12-23 (+ /ru/): wage gross/net, children under 6 / 6–17, court order 1/4–1/3–1/2 |
      other share | fixed sum; floor 50% ПМ per child, cap 10 ПМ (order only), 70% withholding cap → debt. ПМ for children in
      rates.json (kid6, kid18), switches with the year. Title already has 2026 і 2027. Ideas: indexation (monthly CPI), пеня.
- [x] податок на OLX — `podatok-na-olx`, released 2026-12-30 (+ /ru/): goods + services fields, chips, 2 000 € × NBU rate of 1 January (field in a
      folded block, fetched live from bank.gov.ua for 20270101, default 48,1496 = rate of 30.12.2026), 10% / 23% above 834 МЗП, no ВЗ, who pays,
      what-if ФОП 2 / 3 group (within their limits), table 50 000–1 000 000, 5 test cases. TG post 2027-01-01 12:00.
      DONE 2026-12-31: official NBU rate of 01.01.2027 = 48,0397 (bank.gov.ua API) → default, status line, example 96 079,40 / 23 920,60 / 2 392,06,
      13 920,60 / 1 392,06, FAQ «близько 96 080 грн» (uk + ru), tests, og card, TG post 01-01; the live fetch removed (rate is final for 2027).
      MUST-DO for 2028: new rate of 01.01.2028 (field label and status line say 2027).
      January: watch ДПС/ЗІР for the first answers (platform withholding on goods, ФОП on platforms).
- [x] калькулятор відсотків — `kalkulyator-vidsotkiv`, released 2026-12-24 (+ /ru/): 4 modes (X% від числа ± ; скільки % становить;
      на скільки % змінилось + «щоб повернутися назад»; ціна до знижки + the «+15%» mistake), Excel formula with copy, table,
      6 test cases. New icon «ratio», CSS .seg-2 / .pair. TG post 12-27. Ideas: «складні проценти» (→ deposit), «відсоток від суми нова пошта» (needs NP tariff source).
- [x] малозабезпечені — `kalkulyator-malozabezpechenykh`, released 2026-12-31 (+ /ru/): steppers працездатні / пенсіонери, з інвалідністю / діти до 6 /
      6–17, income per month or per 6 months, mountain +20% (folded), levels 60/100/145% of 2027 ПМ (Закон 5119-IX ст. 6, 8 read from the Golos PDF by OCR;
      rates.json 2027 "lost": 2878), period note (six months before the month preceding the application), refusal rules (Порядок № 250 п. 10),
      family table, 6 test cases. TG post 2027-01-05. Ideas: п. 11–13 reductions for idle able-bodied members; субсидія (separate, complex).
      MUST-DO for 2028: the levels are set by each budget law (ст. 8) → page is 2027-only (RATES[2027]); base social aid law 5012-IX may replace it.
- [x] зарплата вчителя — `kalkulyator-zarplaty-vchytelia`, released 2027-01-01 (+ /ru/): category seg (0,48/0,49/0,51/0,52 × 31 500, КМУ № 1683
      від 30.12.2026; 28 885 option where the community postponed), hours (ставка × h ÷ 18), стаж seg 0/10/20/30% on the load (КМУ № 78 п. 8),
      престижність 20% (КМУ № 373), class teacher 20/25% of one ставка, notebooks by subject hours, звання 10/15%, certification 20%, < 12 pupils 50%,
      ПДФО 18% + ВЗ 5%; tables оклад by category and on hand by category × стаж; 4 test cases; new icon «school». TG post 01-03.
      Watch: frontline 2 600 грн доплата for 2027 (not counted: no decision found); any 1 September 2027 step; the 10% lyceum increase (not in the form).
- [ ] NEXT candidates: «3% річних та інфляційні» — ops/research/inflyatsiini-3-richnykh.md (researching 01-02: ЦК ст. 625 + п. 18 read,
      ВС 751/4086/24 deflation months count, CPI Jan–Nov 2026; OPEN: 3% day count, incomplete month, December CPI ~10.01, older years).
      Primary texts: zakon.rada refuses automated reading, but docs.dtkt.ua/doc/<number> serves current editions of laws and КМУ acts (curl works;
      ЦК = 435-15, ПКУ = 2755-17, Митний тариф = 674б-20), and «Голос України» PDFs (golos.com.ua/documents/z-<n>.pdf) can be OCR'd.
      kmu.gov.ua/storage PDFs also download with curl; osvita.ua RAR → unrar-cffi + soffice; ukrstat.gov.ua is not reachable.
- [ ] стаж — ops/research/kalkulyator-stazhu.md (researching 12-25: strong demand, «калькулятор стажу по трудовій книжці»; day rule
      unconfirmed). Then «3% річних та інфляційні» — ops/research/inflyatsiini-3-richnykh.md (idea).
- [x] 1 January readiness (2026-12-25): salary chip, FOP ЄСВ-base tip, alimony table follow the year (simulated 02.01.2027).
- [x] «ДБЖ для котла» phrasing on the inverter page (2026-12-25, FAQ).
- [x] (done 12-30) податок на OLX — build in early January after the NBU EUR rate of 01.01.2027 (research 12-24: ДПС pages D1/D2 close the 2 000 € rule;
      military levy and ФОП withholding still need a primary sentence). Other candidates: розмитнення авто; індексація аліментів.
- [x] витрата пального генератора — `vytrata-palyva-heneratora`, released 2026-12-12 (fuel line a×rated + b×load fitted to 14 makers'
      run-time-per-tank specs, ±30% range, own passport/measured figure rescales, what-if other type / smaller size, table 2–10 kW).
      Not in the light journey (alternative, not a step). MUST-DO monthly: fuel prices in src/data/tariffs.json "fuel" (A-95 / ДП
      averages, minfin.com.ua fuel index) — FAQ «67–83 грн» and TG post use A-95 79,71: re-check text if the price moves > 5%.
      Ideas: LPG/dual-fuel generators (suggest «скільки споживає генератор газу») only with maker data.
- [x] споживання техніки — `spozhyvannia-elektroenerhii`, released 2026-12-13 (15 devices W × hours, washer per wash, fridge by
      label average 34 W = 300 kWh/year, split bar, two-zone what-if, AC instead of heater (SCOP 4,0), table of all devices,
      fridge/boiler 50-80-100 tables; Samsung energy-label sheets, Tesy, Vencon; task home). Ideas: тепла підлога, TV by
      diagonal, духовка — only with maker data. Review: battery page fridge «в середньому 40–80 Вт» (default 60) vs labels
      29–37 W for new fridges — old fridges are higher; consider a note or a lower default with a source.
- [x] Starlink Mini on the router page (2026-12-16): 30 W default (spec 25–40 W), USB-C PD 100 W note, table row, h2, FAQ, TG post 12-20.
      Next small ones: Starlink rows on the battery calculator (DC 12–48 V input, 60 W rating) («ДБЖ для котла» done 12-25).
- [x] Hot water tariffs by city — DONE 2026-12-20: taryfy section «Тариф на гарячу воду 2026» ({{tariffs:hot}}, sources {{tariffs:hot-sources}}) +
      auto-fill in komunalni (households only, towel-dryer checkbox for Kharkiv/Lviv), data src/data/tariffs.json "hotWater" (+ /ru/).
      MUST-DO: when martial law ends (moratorium = + 6 months) or a cancellation law appears, re-check every hot water price.
      Next cities only from primary acts: Lutsk (site blocked), Ternopil (80,58 partial), Dnipro, Odesa, Vinnytsia, Kyiv Євро-Реконструкція.
      Research (was READY 12-18: Kyiv 97,89,
      Kharkiv 93,22/86,32, Lviv 95,26/87,86 NERC 1755, Khmelnytskyi 87,59 ВК № 1422, Poltava 118,66 обл. рада № 1048; Lutsk blocked;
      no bill cancelling the moratorium on 12-18) → build after the maternity calculator. Earlier notes (12-17: moratorium
      law 2479-IX, Kyiv 97,89, Kharkiv 93,22/86,32 verified from primary sources; Lviv/Poltava partial; Lutsk/Khmelnytskyi open.
      Watch: lb.ua 28.09.2026 says the govt promised the IMF to cancel the moratorium by end-2026 — re-check before publishing).
Owner decisions pending: name/contacts on /pro-sait/ (asked 2026-12-10); affiliate block «що підійде під ваш розрахунок»
waits for the move to Cloudflare Pages (GitHub Pages ToS) and the owner's affiliate sign-ups.

## Month 3
- [ ] Google Ads test on affiliate-heavy pages, cap 1000 UAH/month

## Pending owner actions

- [x] www.rahuy.com.ua + http → https: fixed 2026-12-16 (owner re-added the domain; cert covers www, Enforce HTTPS on, all variants 301 → https://rahuy.com.ua/).
- Domain auto-renew is OFF at NIC.ua — remind owner in Nov 2027 (expires ~2027-12-06) unless he turns it on
