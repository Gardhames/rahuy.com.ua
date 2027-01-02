// Checks before publishing: known inputs → known answers, plus page health.
// Each expected figure below was worked out by hand from the law/formula (the comment says how) and matched
// the page when the case was written. A failing case means a formula, a default or a rate changed: if the change
// is on purpose (new law, new tariff), update the case together with the page and say why in the commit.
// A value starting with "~" means "the text contains"; the same id twice: add a space to the second key.
// Also checked: no JS errors on any page, no sideways scrolling on a phone, home teasers match the page defaults,
// the 404 page and the finder work.
//   node build.mjs && node scripts/test.mjs
import fs from "node:fs";
import path from "node:path";
import { ROOT, playwright, serveDocs, readPages } from "./lib.mjs";

const T = JSON.parse(fs.readFileSync(path.join(ROOT, "src", "data", "tariffs.json"), "utf8"));
const H = T.power.household;
const today = new Date().toISOString().slice(0, 10);
const uah = (v) => new Intl.NumberFormat("uk-UA", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v) + " грн";

const CASES = [
  // Salary 2026: ПДФО 18%, ВЗ 5% of the gross; employer ЄСВ 22%, not less than 22% of МЗП 8 647 = 1 902,34;
  // ПСП 1 664 (50% of ПМ 3 328) if the salary ≤ 4 660; for 2+ children 1 664 × children, limit 4 660 × children.
  ["zarplata-na-ruky", "year=2026", { "r-big": "15 400,00 грн", "r-pdfo": "−3 600,00 грн", "r-vz": "−1 000,00 грн", "r-cost": "24 400,00 грн" }],
  ["zarplata-na-ruky", "year=2026&dir=net&amount=15400", { "r-big": "20 000,00 грн" }],
  ["zarplata-na-ruky", "year=2026&amount=8000", { "r-big": "6 160,00 грн", "r-esv": "1 902,34 грн" }],
  ["zarplata-na-ruky", "year=2026&psp=base&amount=4000", { "r-big": "3 379,52 грн", "r-pdfo": "−420,48 грн" }],   // (4000−1664)×18%
  ["zarplata-na-ruky", "year=2026&psp=kids&kids=2&amount=9000", { "r-big": "7 529,04 грн" }],                     // (9000−3328)×18%, ВЗ 450
  ["zarplata-na-ruky", "year=2026&psp=kids&kids=2&amount=10000", { "r-big": "7 700,00 грн" }],                    // above 9 320: no ПСП
  // 2027 (bill 16000 adopted 10.12.2026): МЗП 9 546 → ЄСВ min 2 100,12; ПМ 3 691 → ПСП 1 845,50 up to 5 170.
  ["zarplata-na-ruky", "year=2027&amount=8000", { "r-big": "6 160,00 грн", "r-esv": "2 100,12 грн" }],
  ["zarplata-na-ruky", "year=2027&psp=base&amount=5000", { "r-big": "4 182,19 грн" }],                           // 5000 − (5000−1845,5)×18% − 250
  // FOP 2026: group 1 ЄП 10% of ПМ = 332,80; group 2 20% of МЗП = 1 729,40; group 3 5% (or 3% with VAT);
  // ВЗ groups 1–2 10% of МЗП = 864,70, group 3 1% of income; ЄСВ min 22% of МЗП = 1 902,34.
  ["kalkulyator-fop", "year=2026", { "r-big": "4 902,34 грн", "r-ep": "2 500,00 грн", "r-vz": "500,00 грн", "r-esv": "1 902,34 грн" }],
  ["kalkulyator-fop", "year=2026&g=3&vat=3&inc=50000", { "r-big": "3 902,34 грн" }],
  ["kalkulyator-fop", "year=2026&g=2&inc=100000", { "r-big": "4 496,44 грн", "r-ep": "1 729,40 грн", "r-vz": "864,70 грн" }],
  ["kalkulyator-fop", "year=2026&g=1&inc=20000", { "r-big": "3 099,84 грн", "r-ep": "332,80 грн" }],
  // 2027: group 2 1 909,20 + 954,60 + 2 100,12; group 1 369,10 + 954,60 + 2 100,12.
  ["kalkulyator-fop", "year=2027&g=2&inc=100000", { "r-big": "4 963,92 грн", "r-ep": "1 909,20 грн", "r-vz": "954,60 грн" }],
  ["kalkulyator-fop", "year=2027&g=1&inc=20000", { "r-big": "3 423,82 грн" }],
  // VAT (ПКУ ст. 193: 20/14/7%). In the amount: VAT = sum × r ÷ (100 + r), rounded to a kopeck; without: sum × r ÷ 100.
  // 12 000 ÷ 6 = 2 000; 100 × 7 ÷ 107 = 6,542 → 6,54; 1 234,56 ÷ 6 = 205,76; 10 000 × 14% = 1 400 → 11 400.
  // Percent (no legal figures): 2 000 × 15 ÷ 100 = 300, ± → 2 300 / 1 700; 48 ÷ 200 × 100 = 24%, rest 152 (76%);
  // (1 150 − 1 000) ÷ 1 000 = +15%, back (1 000 − 1 150) ÷ 1 150 = −13,04%; 850 ÷ 0,85 = 1 000, wrong way 850 × 1,15 = 977,50.
  ["kalkulyator-vidsotkiv", "", { "r-big": "300", "r-dl": "~2 300" }],
  ["kalkulyator-vidsotkiv", "m=share", { "r-big": "24%", "r-dl": "~152 (76%)" }],
  ["kalkulyator-vidsotkiv", "m=chg", { "r-big": "+15%", "r-dl": "~−13,04%" }],
  ["kalkulyator-vidsotkiv", "m=chg&ch_a=100&ch_b=80", { "r-big": "−20%", "r-dl": "~+25%" }],
  ["kalkulyator-vidsotkiv", "m=back", { "r-big": "1 000,00 грн", "r-dl": "~977,50 грн" }],
  ["kalkulyator-vidsotkiv", "m=share&sh_a=10&sh_b=8", { "r-big": "125%" }],
  // Platforms tax 2027 (Закон № 4903-IX, ДПС 03.11.2026): goods above 2 000 € × NBU rate (page default 48,0397 = official rate of 01.01.2027,
  // to be replaced by the rate of 01.01.2027: then cases 2 and 4 change) + services, 10% up to 834 × 9 546 = 7 961 364, 23% above.
  ["podatok-na-olx", "", { "r-big": "0,00 грн", "r-free": "60 000,00 грн" }],                                  // 60 000 < 96 079,40
  ["podatok-na-olx", "goods=120000", { "r-big": "2 392,06 грн", "r-base": "23 920,60 грн" }],                  // (120 000 − 96 079,40) × 10%
  ["podatok-na-olx", "goods=0&serv=120000", { "r-big": "12 000,00 грн", "r-net": "108 000,00 грн" }],          // services from the first hryvnia
  ["podatok-na-olx", "goods=120000&serv=120000", { "r-big": "14 392,06 грн" }],                               // 143 920,60 × 10%
  ["podatok-na-olx", "goods=0&serv=8000000", { "r-big": "805 022,68 грн" }],                                  // 796 136,40 + 38 636 × 23% = 8 886,28
  // Car customs 2027 (ПКУ пп. 215.3.5-1, п. 190.1; Митний тариф 8703), EUR 48,0397 / USD 45,363 (NBU 02.01.2027):
  // petrol 2,0 l 2018, 10 000 €: Квік 2027−2018−1 = 8; мито 48 039,70; акциз 50 × 2 × 8 = 800 € = 38 431,76; ПДВ 20% of
  // 566 868,46 = 113 373,69 → 199 845,15 грн = 4 160 €; pension fee 480 397 ≤ 165 × 3 691 → 3% = 14 411,91.
  ["rozmytnennia-avto", "", { "r-big": "199 845,15 грн", "r-eur": "4 160,00 €", "r-pf": "14 411,91 грн (3%)" }],
  // diesel 1 968 cm³ 2012, 8 000 €: Квік 14, акциз 75 × 1,968 × 14 = 2 066,40 € = 99 269,24; total 5 039,68 €.
  ["rozmytnennia-avto", "fuel=d&cc=1968&year=2012&price=8000", { "r-exc": "99 269,24 грн", "r-big": "242 104,72 грн", "r-eur": "5 039,68 €" }],
  // electric 75 kWh, 20 000 €: мито 0, акциз 75 €, ПДВ (960 794 + 3 602,98) × 20% = 192 879,40 → 4 090 €; no pension fee.
  ["rozmytnennia-avto", "fuel=e&kwh=75&year=2021&price=20000", { "r-big": "196 482,38 грн", "r-eur": "4 090,00 €", "r-pf": "не платять" }],
  // petrol 3 456 cm³ 2019, 12 000 €: base 100 € on the whole volume × 7 = 2 419,20 €; total 6 743,04 €; fee 3% of 576 476,40.
  ["rozmytnennia-avto", "cc=3456&year=2019&price=12000", { "r-big": "323 933,62 грн", "r-eur": "6 743,04 €", "r-pf": "17 294,29 грн (3%)" }],
  // EU origin with EUR.1: мито 0 → акциз 38 431,76 + ПДВ 103 765,75 = 142 197,51.
  ["rozmytnennia-avto", "eu=1", { "r-big": "142 197,51 грн", "r-dr": "0%" }],
  // price in USD: 10 000 × 45,363 = 453 630; мито 45 363; акциз 800 € × 48,0397; ПДВ 107 484,95 → 191 279,71.
  ["rozmytnennia-avto", "cur=usd", { "r-big": "191 279,71 грн" }],
  // Low-income aid 2027 (Закон 5119-IX ст. 6, 8): levels 3 691 × 60% = 2 214,60; 2 878 × 100%; 3 124 × 145% = 4 529,80;
  // 3 895 × 145% = 5 647,75. Aid = family level − average monthly income.
  ["kalkulyator-malozabezpechenykh", "", { "r-big": "5 392,15 грн", "r-level": "12 392,15 грн", "r-half": "32 352,90 грн" }], // 12 392,15 − 7 000
  ["kalkulyator-malozabezpechenykh", "ad=2&k6=0&k18=1&inc=6000", { "r-big": "4 076,95 грн" }],                     // 4 429,20 + 5 647,75 − 6 000
  ["kalkulyator-malozabezpechenykh", "ad=0&ol=1&k6=0&k18=0&inc=2000", { "r-big": "878,00 грн" }],                  // 2 878 − 2 000
  ["kalkulyator-malozabezpechenykh", "k6=0&k18=2&inc=36000&per=h", { "r-big": "7 510,10 грн", "r-inc": "6 000,00 грн" }], // 13 510,10 − 36 000 ÷ 6
  ["kalkulyator-malozabezpechenykh", "k18=0&inc=3000&mt=1", { "r-big": "5 093,28 грн", "r-level": "8 093,28 грн" }], // (2 214,60 + 4 529,80) × 1,2 − 3 000
  ["kalkulyator-malozabezpechenykh", "inc=20000", { "r-big": "0,00 грн" }],                                         // income above the level
  // Teacher pay 2027: stavka = 31 500 × coef rounded (I кат. 0,51 → 16 065); load = stavka × h ÷ 18; seniority, prestige and
  // certification on the load; class teacher 20/25% of one stavka; notebooks % × stavka × subject h ÷ 18 (grades 1–4: 15% flat).
  // Default: 16 065 + 20% 3 213 + 20% 3 213 = 22 491; −18% 4 048,38 −5% 1 124,55 = 17 318,07.
  ["kalkulyator-zarplaty-vchytelia", "", { "r-big": "17 318,07 грн", "r-gross": "22 491,00 грн" }],
  // Вища 16 380 × 1,15 (методист) = 18 837; × 20 ÷ 18 = 20 930; +30% 6 279 +25% 5 232,50 +cert 4 186 +25% of 18 837 = 4 709,25
  // + мова 20% × 18 837 × 20 ÷ 18 = 4 186 → 45 522,75; ПДФО 8 194,09 (45 522,75 × 0,18 = 8 194,095 in float → ,09), ВЗ 2 276,14.
  ["kalkulyator-zarplaty-vchytelia", "cat=v&hrs=20&st=30&cl=25&zv=15&pr=25&cert=1&zs=l&zh=20", { "r-gross": "45 522,75 грн", "r-big": "35 052,52 грн" }],
  // Спеціаліст, base 28 885: 13 865 + 20% 2 773 = 16 638 (МОН: «від 16,6 тис.» after September 2026), on hand 12 811,26.
  ["kalkulyator-zarplaty-vchytelia", "cat=s&st=0&base=28885", { "r-gross": "16 638,00 грн", "r-big": "12 811,26 грн" }],
  // Primary teacher I кат., 24 h: 21 420 + 10% 2 142 + 20% 4 284 + class 20% 3 213 + notebooks 15% 2 409,75 = 33 468,75.
  ["kalkulyator-zarplaty-vchytelia", "hrs=24&st=10&cl=20&zs=p", { "r-gross": "33 468,75 грн", "r-big": "25 770,93 грн" }],
  ["kalkulyator-pdv", "", { "r-vat": "2 000,00 грн", "r-base": "10 000,00 грн", "r-total": "12 000,00 грн" }],
  ["kalkulyator-pdv", "amount=100&rate=7", { "r-vat": "6,54 грн", "r-base": "93,46 грн" }],
  ["kalkulyator-pdv", "amount=1234,56", { "r-vat": "205,76 грн", "r-base": "1 028,80 грн" }],
  ["kalkulyator-pdv", "dir=nar&amount=10000&rate=14", { "r-vat": "1 400,00 грн", "r-total": "11 400,00 грн",
    "r-words": "~Усього з ПДВ: Одинадцять тисяч чотириста гривень 00 копійок. У тому числі ПДВ 14%: одна тисяча чотириста гривень 00 копійок." }],
  // Credit: 30 000 for 12 months. Fee 2,5%/month → 2 500 + 750; real rate = effective annual IRR (65,48%).
  // 24% a year with no fees: annuity 30 000 × 0,02 ÷ (1 − 1,02^−12) = 2 836,79; 1,02^12 − 1 = 26,8%.
  ["kredyt-rozstrochka", "", { "r-pay": "3 250,00 грн", "r-total": "39 000,00 грн", "r-apr": "65,5%" }],
  ["kredyt-rozstrochka", "mfee=0&rate=24", { "r-pay": "2 836,79 грн", "r-apr": "26,8%" }],
  ["kredyt-rozstrochka", "mfee=0&rate=0&ofee=0", { "r-pay": "2 500,00 грн", "r-apr": "0,0%" }],
  // Comparison: saved offer «0% + 2,5%» (65,5%) vs the current 24% a year without fees (26,8%).
  ["kredyt-rozstrochka", "cmp=30000-12-0-2.5-0-ann&mfee=0&rate=24", { "r-cmp": "~Найдешевша: поточна пропозиція, 26,8% річних проти 65,5%" }],
  // Battery: 12 V × 100 А·год × 50% = 600 Вт·год ÷ (38 Вт ÷ 0,88 + 10 Вт idle = 53,2 Вт) = 11,28 год.
  ["akumulyator-invertor", "", { "r-time": "11 год 17 хв", "r-usable": "600 Вт·год" }],
  ["akumulyator-invertor", "ah=200&dod=80", { "r-time": "36 год 6 хв" }],                                         // 1 920 ÷ 53,2
  // Recharge between outages ("~" = the text contains): 6 h off uses 6/11,28 = 53% of the usable charge; 2 h of 10 A
  // put back 2/6 = 33% (full recharge 100×50%×1,2/10 = 6 h) → 3 outages in a row; to break even 360/(11,28×2) = 16 A.
  ["akumulyator-invertor", "off=6&on=2", { "r-cycle": "~3 відключення поспіль", "r-cycle ": "~від 16 А" }],
  ["akumulyator-invertor", "", { "r-cycle": "~Так, встигає" }],
  // Power bank: 20 000 мА·год × 3,7 V = 74 Вт·год × 85% = 62,9 ÷ 6 Вт = 10,48 год.
  ["router-vid-poverbanka", "", { "r-time": "10 год 29 хв", "r-wh": "74 Вт·год" }],
  ["router-vid-poverbanka", "mah=10000", { "r-time": "5 год 15 хв" }],
  // Starlink Mini 30 W (spec 25–40 W): 62,9 ÷ 30 = 2,097 год = 125,8 хв → 2 год 6 хв; current 30 ÷ 20 V = 1,5 А (USB-C PD).
  ["router-vid-poverbanka", "q0=0&q4=1", { "r-time": "2 год 6 хв", "r-amps": "1,5 А на 20 В", "r-note": "~100 Вт (20 В, 5 А)" }],
  ["router-vid-poverbanka", "q0=0&q4=1&conn=boost", { "r-note": "~не запуститься" }],
  // Inverter sizing, default preset (boiler + fridge): running 392 W, start peak 992 W → 800 W model.
  ["potuzhnist-invertora", "", { "r-big": "800 Вт", "r-run": "392 Вт", "r-peak": "992 Вт" }],
  // Generator fuel: L/h = a × rated kW + b × load kW; conventional a 0,20 b 0,44, inverter 0,10/0,48, diesel 0,11/0,26.
  // 0,2×3 + 0,44×1 = 1,04 л/год; × 6 h × 30 days = 187,2 л × 80 грн = 14 976 грн; 1 кВт·год = 1,04 × 80 = 83,20 грн.
  ["vytrata-palyva-heneratora", "price=80", { "r-big": "1,04 л/год", "r-month": "187 л · 14 976 грн", "r-kwh": "83,20 грн" }],
  ["vytrata-palyva-heneratora", "t=inv&kw=8&w=1000", { "r-big": "1,28 л/год" }],                          // 0,8 + 0,48
  ["vytrata-palyva-heneratora", "t=dsl&kw=5&w=2500&tank=15", { "r-big": "1,20 л/год", "r-tank": "12 год 30 хв" }], // 0,55 + 0,65; 15 ÷ 1,2
  ["vytrata-palyva-heneratora", "t=dsl&kw=5&w=7000", { "r-big": "1,85 л/год" }],                          // overload → counted at 5 kW
  // Own figure 1,3 л/год at 1 500 W: typical line there 0,6 + 0,66 = 1,26 → ×1,0317; at 1 kW 1,04 × 1,0317 = 1,073.
  ["vytrata-palyva-heneratora", "myl=1,3&myw=1500", { "r-big": "1,07 л/год" }],
  // Appliances at 4,32 грн (КМУ № 483). Default «Квартира», kWh a day: fridge 34 W × 24 = 0,816; washer 0,8 × 4 ÷ 7 = 0,457;
  // kettle 2 000 × 0,25 = 0,5; TV 80 × 4 = 0,32; laptop 60 × 4 = 0,24; lamps 45 × 5 = 0,225; router 10 × 24 = 0,24 → 2,798;
  // × 30 = 83,9 kWh × 4,32 = 362,6 грн. Two-zone: night (0,816 + 0,24) ÷ 3 + 0,457 = 0,809 × 30 × 2,16 = 52 грн less → 310.
  ["spozhyvannia-elektroenerhii", "", { "r-big": "363 грн", "r-sub": "83,9 кВт·год за 30 днів", "r-day": "2,80 кВт·год · 12,09 грн", "r-whatif": "~310 грн, на 52 грн менше" }],
  // Boiler alone 2 000 W × 1,25 h = 2,5 kWh × 30 = 75 kWh × 4,32 = 324 грн; an hour of it 2 × 4,32 = 8,64.
  ["spozhyvannia-elektroenerhii", "q0=0&q1=0&q2=0&q3=0&q4=0&q5=0&q6=0&q7=1,25", { "r-big": "324 грн", "r-hour": "8,64 грн" }],
  // Heater 2 kW × 8 h = 16 kWh a day × 30 = 480 kWh at 5 грн = 2 400 грн (own price, no two-zone line).
  ["spozhyvannia-elektroenerhii", "q0=0&q1=0&q2=0&q3=0&q4=0&q5=0&q6=0&q8=8&price=5", { "r-big": "2 400 грн", "r-sub": "480 кВт·год за 30 днів" }],
  // Vacation pay (Порядок № 100: earnings of the period ÷ its calendar days, no holidays subtracted under martial law),
  // daily rounded to a kopeck × days; ПДФО 18% + ВЗ 5% each rounded. Examples as in dtkt 21.04.2026.
  // 20 000 × 12 = 240 000 ÷ 365 = 657,53 × 24 = 15 780,72; −2 840,53 −789,04 = 12 151,15.
  ["kalkulyator-vidpusknykh", "start=2026-06", { "r-big": "12 151,15 грн", "r-gross": "15 780,72 грн", "r-daily": "657,53 грн", "r-period": "365 днів" }],
  // hired 01.12.2025, vacation from August 2026: 8 months Dec–Jul = 243 days; 160 000 ÷ 243 = 658,44 × 10 = 6 584,40.
  ["kalkulyator-vidpusknykh", "start=2026-08&months=8&days=10", { "r-gross": "6 584,40 грн", "r-big": "5 069,99 грн", "r-period": "243 дні" }],
  // 30 000, Jan–Mar unpaid (90 days): 270 000 actually earned ÷ 275 = 981,82 × 10 = 9 818,20.
  ["kalkulyator-vidpusknykh", "start=2026-06&salary=30000&unpaid=90&total=270000&days=10", { "r-gross": "9 818,20 грн", "r-daily": "981,82 грн" }],
  // dismissal, 30 000, 14 unused days: 360 000 ÷ 365 = 986,30 × 14 = 13 808,20 → 10 632,31 on hand.
  ["kalkulyator-vidpusknykh", "start=2026-06&mode=dis&salary=30000&days=14", { "r-big": "10 632,31 грн", "r-gross": "13 808,20 грн" }],
  // Sick pay (Закон № 1105-XIV ст. 17; Порядок № 1266): earnings ÷ calendar days → daily to a kopeck, × % by стаж to a
  // kopeck, × days; employer days 1–5, ПФУ the rest (child care: ПФУ from day 1); max 172 940 ÷ 30,44 = 5 681,34 a day;
  // стаж < 6 months: max 8 647 ÷ 30,44 = 284,07 a day. ПДФО 18% + ВЗ 5% each rounded. Examples as in dtkt 106174.
  // 240 000 ÷ 365 = 657,53 × 7 = 4 602,71; employer 5 × 657,53 = 3 287,65, ПФУ 1 315,06; −828,49 −230,14 = 3 544,08.
  ["kalkulyator-likarnianykh", "start=2026-06", { "r-big": "3 544,08 грн", "r-gross": "4 602,71 грн", "r-emp": "3 287,65 грн", "r-pfu": "1 315,06 грн" }],
  // стаж 3–5 years (60%), 15 000, 10 days: 180 000 ÷ 365 = 493,15 × 0,6 = 295,89 × 10 = 2 958,90 → 2 278,35 on hand.
  ["kalkulyator-likarnianykh", "start=2026-06&st=60&salary=15000&days=10", { "r-gross": "2 958,90 грн", "r-big": "2 278,35 грн", "r-per": "295,89 грн" }],
  // child care, 70%: 657,53 × 0,7 = 460,27 × 7 = 3 221,89, all from ПФУ.
  ["kalkulyator-likarnianykh", "start=2026-06&st=70&kind=child", { "r-gross": "3 221,89 грн", "r-emp": "0,00 грн", "r-pfu": "3 221,89 грн" }],
  // стаж < 6 months, 15 000, 70%, 8 days: 345,21 > 284,07 → 284,07 × 8 = 2 272,56 (kodeksy example); employer 1 420,35.
  ["kalkulyator-likarnianykh", "start=2026-06&st=70&short=1&salary=15000&days=8", { "r-gross": "2 272,56 грн", "r-emp": "1 420,35 грн", "r-pfu": "852,21 грн" }],
  // salary 200 000: each month up to its own year's ЄСВ base (since 2026-12-29; before that all months at 172 940):
  // 7 months of 2025 × 160 000 + 5 of 2026 × 172 940 = 1 984 700 ÷ 365 = 5 437,53 × 7 = 38 062,71.
  ["kalkulyator-likarnianykh", "start=2026-06&salary=200000", { "r-gross": "38 062,71 грн", "r-per": "5 437,53 грн" }],
  // January 2027: 12 × 172 940 ÷ 365 = 5 685,70 > max of the last month (December 2026) 5 681,34 → × 7 = 39 769,38.
  ["kalkulyator-likarnianykh", "start=2027-01&salary=200000", { "r-gross": "39 769,38 грн", "r-per": "5 681,34 грн" }],
  // 2027, стаж < 6 months: 345,21 > 9 546 ÷ 30,44 = 313,60 → × 8 = 2 508,80; employer 5 × 313,60 = 1 568,00.
  ["kalkulyator-likarnianykh", "start=2027-02&st=70&short=1&salary=15000&days=8", { "r-gross": "2 508,80 грн", "r-emp": "1 568,00 грн", "r-pfu": "940,80 грн" }],
  // Maternity (Закон № 1105-XIV; Порядок № 1266): 100% of earnings ÷ calendar days (daily to a kopeck) × days, not taxed;
  // per day not less than 8 647 ÷ 30,44 = 284,07, not more than 172 940 ÷ 30,44 = 5 681,34; стаж < 6 months: not more
  // than 2 × 8 647 ÷ 30,44 = 568,13. FOP income = ЄСВ × 100 ÷ 22. Examples as in 7eminar 1926 (20.05.2026).
  // 240 000 ÷ 365 = 657,53 × 126 = 82 848,78; before birth 70 × 657,53 = 46 027,10.
  ["kalkulyator-dekretnykh", "start=2026-06", { "r-big": "82 848,78 грн", "r-daily": "657,53 грн", "r-before": "46 027,10 грн" }],
  // FOP ЄСВ 5 000: 22 727,27 × 12 ÷ 365 = 747,20 × 126 = 94 147,20 (7eminar ex. 2).
  ["kalkulyator-dekretnykh", "start=2026-06&who=fop&esv=5000", { "r-big": "94 147,20 грн", "r-per": "747,20 грн" }],
  // FOP ЄСВ 7 040, 2 months (Mar–Apr 2026, 61 days), < 6 months: 32 000 × 2 ÷ 61 = 1 049,18 > 568,13 → × 126 = 71 584,38 (ex. 3).
  ["kalkulyator-dekretnykh", "start=2026-05&who=fop&esv=7040&months=2&short=1", { "r-big": "71 584,38 грн", "r-daily": "1 049,18 грн", "r-per": "568,13 грн" }],
  // salary 5 000: 164,38 a day < minimum 284,07 → 140 days × 284,07 = 39 769,80.
  ["kalkulyator-dekretnykh", "start=2026-06&salary=5000&days=140", { "r-big": "39 769,80 грн", "r-per": "284,07 грн" }],
  // salary 300 000: months capped by their year's base as above: 5 437,53 × 126 = 685 128,78; January 2027:
  // 5 685,70 > 5 681,34 → × 126 = 715 848,84.
  ["kalkulyator-dekretnykh", "start=2026-06&salary=300000", { "r-big": "685 128,78 грн", "r-per": "5 437,53 грн" }],
  ["kalkulyator-dekretnykh", "start=2027-01&salary=300000", { "r-big": "715 848,84 грн", "r-per": "5 681,34 грн" }],
  // 2027 minimum: 5 000 → 164,38 < 9 546 ÷ 30,44 = 313,60 → × 126 = 39 513,60.
  ["kalkulyator-dekretnykh", "start=2027-02&salary=5000", { "r-big": "39 513,60 грн", "r-per": "313,60 грн" }],
  // Alimony (СК ст. 182, 183; Закон № 1404-VIII ст. 70): share of the wage after 23% taxes, floor 50% ПМ per child
  // (2026: 1 408,50 / 1 756; 2027: 1 562 / 1 947,50), cap 10 ПМ per child for a court order, withheld ≤ 70% of net.
  // 20 000 → 15 400 ÷ 4 = 3 850.
  ["kalkulyator-alimentiv", "year=2026", { "r-big": "3 850,00 грн", "r-net": "15 400,00 грн", "r-min": "1 756,00 грн", "r-left": "11 550,00 грн" }],
  // 7eminar 694 example: 14 000, three children 6–17: 10 780 ÷ 2 = 5 390 > 3 × 1 756 = 5 268.
  ["kalkulyator-alimentiv", "year=2026&amount=14000&k18=3", { "r-big": "5 390,00 грн", "r-min": "5 268,00 грн" }],
  // 8 647, three children: 6 658,19 ÷ 2 = 3 329,10 < 5 268; 70% of 6 658,19 = 4 660,73; debt 607,27.
  ["kalkulyator-alimentiv", "year=2026&amount=8647&k18=3", { "r-big": "5 268,00 грн", "r-held": "4 660,73 грн", "r-note": "~607,27" }],
  // two children (one under 6), 10 000 on hand: 3 333,33 > 1 408,50 + 1 756 = 3 164,50; per child 1 666,67.
  ["kalkulyator-alimentiv", "year=2026&dir=net&amount=10000&k6=1&k18=1", { "r-big": "3 333,33 грн", "r-min": "3 164,50 грн", "r-one": "1 666,67 грн" }],
  // cap: 200 000 → 154 000 ÷ 4 = 38 500 > 35 120 by a court order; by a decision with a 25% share there is no cap.
  ["kalkulyator-alimentiv", "year=2026&amount=200000", { "r-big": "35 120,00 грн" }],
  ["kalkulyator-alimentiv", "year=2026&amount=200000&how=share&pct=25", { "r-big": "38 500,00 грн" }],
  // fixed sum 1 500 < minimum → 1 947,50 in 2027.
  ["kalkulyator-alimentiv", "year=2027&how=sum&sum=1500", { "r-big": "1 947,50 грн" }],
  // Deposit (ДПС 2026: ПДФО 18% + ВЗ 5% of the interest, withheld at each accrual). 100 000 × 14% × 12 ÷ 12 = 14 000;
  // 2 520 + 700 → 10 780 (10,78% a year). Monthly capitalization: interest = balance × 14 ÷ 1200 to a kopeck, taxes to a
  // kopeck, net added: 12 months → gross 14 712,86, net 11 328,89. 13,5%: 13 500 − 2 430 − 675 = 10 395; capitalized 10 904,84.
  ["kalkulyator-depozytu", "", { "r-big": "10 780,00 грн", "r-pdfo": "−2 520,00 грн", "r-vz": "−700,00 грн", "r-yield": "10,78% річних" }],
  ["kalkulyator-depozytu", "mode=cap", { "r-big": "11 328,89 грн", "r-gross": "14 712,86 грн", "r-end": "111 328,89 грн" }],
  ["kalkulyator-depozytu", "rate=13.5", { "r-big": "10 395,00 грн" }],
  ["kalkulyator-depozytu", "rate=13.5&mode=cap", { "r-big": "10 904,84 грн" }],
  // 50 000 × 12% × 6 ÷ 12 = 3 000 → 3 000 × 0,77 = 2 310; saved offer (14%, payout, 10,78%) vs current capitalization 11,33%.
  ["kalkulyator-depozytu", "sum=50000&rate=12&months=6", { "r-big": "2 310,00 грн", "r-ctx": "~385,00 грн" }],
  ["kalkulyator-depozytu", "cmp=100000-12-14-pay&mode=cap", { "r-cmp": "~Найвигідніша: поточна пропозиція, 11,33% річних на руки проти 10,78%" }],
];
// Utilities: household power price from tariffs.json (hand-verified; КМУ № 483), night zone × 0,5 on two-zone meters.
if (today >= H.from && today <= H.to) {
  CASES.push(["kalkulyator-komunalnykh-posluh", "who=hh&se=1&ez=1&e1=200&sg=0&sw=0", { "r-total": uah(200 * H.price) }]);
  CASES.push(["kalkulyator-komunalnykh-posluh", "who=hh&se=1&ez=2&ed=180&en=100&sg=0&sw=0",
    { "r-total": uah((180 * H.zones2.day + 100 * H.zones2.night) * H.price) }]);
} else console.log(`! household power price period ${H.from}…${H.to} is over: update src/data/tariffs.json`);
// Hot water for households (moratorium, Закон № 2479-IX; ops/research/tsina-hariachoi-vody.md), sewer off to isolate it:
// Kyiv 3 м³ × 97,89 = 293,67 (КМДА № 2340); Khmelnytskyi 3 × 87,59 = 262,77 (ВК № 1422);
// Kharkiv without a towel dryer 3 × 86,32 = 258,96 (ВК № 1051); own price typed 100 → 300,00.
CASES.push(["kalkulyator-komunalnykh-posluh", "who=hh&city=kyiv&se=0&sg=0&sw=1&wc=0&wh=3&wsh=0", { "r-total": "293,67 грн" }]);
CASES.push(["kalkulyator-komunalnykh-posluh", "who=hh&city=khmelnytskyi&se=0&sg=0&sw=1&wc=0&wh=3&wsh=0", { "r-total": "262,77 грн" }]);
CASES.push(["kalkulyator-komunalnykh-posluh", "who=hh&city=kharkiv&se=0&sg=0&sw=1&wc=0&wh=3&wsh=0&wdry=1", { "r-total": "258,96 грн" }]);
CASES.push(["kalkulyator-komunalnykh-posluh", "who=hh&city=kyiv&se=0&sg=0&sw=1&wc=0&wh=3&wsh=0&whp=100", { "r-total": "300,00 грн" }]);
// Prices of 1 January 2027 by the month chosen (the list keeps the previous month, so the cases retire themselves):
// Lutsk 6 м³: December 179,14 + 225,36 = 404,50; January 243,43 + 271,94 = 515,37 (ВК № 765-1);
// business gas distribution, Київгаз, 1 200 м³: December 100 × 0,46 × 1,2 = 55,20; January 100 × 0,81 × 1,2 = 97,20 (НКРЕКП 22.12.2026).
if (today < "2027-03-01") {
  CASES.push(["kalkulyator-komunalnykh-posluh", "who=hh&city=lutsk&month=2027-01&se=0&sg=0&sw=1&wc=6&wh=0", { "r-total": "515,37 грн" }]);
  CASES.push(["kalkulyator-komunalnykh-posluh", "who=biz&city=kyiv&month=2027-01&se=0&sg=1&g=0&gcap=1200&gop=kyivgaz&sw=0", { "r-total": "97,20 грн" }]);
}
if (today < "2027-02-01") {
  CASES.push(["kalkulyator-komunalnykh-posluh", "who=hh&city=lutsk&month=2026-12&se=0&sg=0&sw=1&wc=6&wh=0", { "r-total": "404,50 грн" }]);
  CASES.push(["kalkulyator-komunalnykh-posluh", "who=biz&city=kyiv&month=2026-12&se=0&sg=1&g=0&gcap=1200&gop=kyivgaz&sw=0", { "r-total": "55,20 грн" }]);
}

const IGNORE = /Failed to load resource: the server responded with a status of 404/;
const norm = (s) => s.replace(/[\s  ]+/g, " ").trim();
const fails = [];
const { server, base } = await serveDocs();
const browser = await playwright().chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "block" });
// Outside requests (the analytics beacon) get an empty answer: the tests stay offline and quiet.
await ctx.route((u) => !u.href.startsWith(base), (r) => r.fulfill({ status: 200, contentType: "text/javascript", body: "" }));
const page = await ctx.newPage();
let errs = [];
page.on("pageerror", (e) => errs.push(e.message));
page.on("console", (m) => { if (m.type() === "error" && !IGNORE.test(m.text())) errs.push(m.text()); });
const open = async (url) => {
  errs = [];
  await page.goto("about:blank");
  const r = await page.goto(base + url, { waitUntil: "load" });
  await page.waitForTimeout(250);
  return r;
};

// 1. Known answers
for (const [slug, hash, want] of CASES) {
  await open(`/${slug}/${hash ? "#" + hash : ""}`);
  const got = await page.evaluate((ids) => Object.fromEntries(ids.map((id) => [id, document.getElementById(id.trim())?.textContent ?? null])), Object.keys(want));
  for (const [id, v] of Object.entries(want)) {
    const g = norm(got[id] ?? "∅");
    const ok = v.startsWith("~") ? g.includes(norm(v.slice(1))) : g === norm(v);
    if (!ok) fails.push(`${slug}#${hash}: ${id.trim()} = "${g}", expected ${v.startsWith("~") ? "to contain " : ""}"${v.replace(/^~/, "")}"`);
  }
}

// 2. Every page: no JS errors, no sideways scroll on a phone; home teasers match what the page shows by default
const pages = readPages();
for (const p of pages) {
  const url = `/${p.slug ? p.slug + "/" : ""}`;
  await open(url);
  const ov = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (ov > 1) fails.push(`${url}: page scrolls sideways by ${ov}px on a 390px phone`);
  if (errs.length) fails.push(`${url}: JS errors: ${errs.join(" | ")}`);
  if (p.meta.teaser && p.meta.card) {
    const res = norm(await page.evaluate(() => document.querySelector(".result")?.innerText || ""));
    const tail = norm(p.meta.teaser.split(/[:=]/).pop());
    const nums = tail.match(/\d[\d\s ]*(,\d+)?/g)?.map((n) => norm(n)) || [];
    const miss = nums.filter((n) => !res.includes(n));
    if (miss.length) fails.push(`${url}: home teaser «${p.meta.teaser}» does not match the default result (missing ${miss.join(", ")})`);
  }
}

// 2b. Validation: absurd input never breaks the page; comma decimals and "20 000" work; limits are explained.
{
  await open("/router-vid-poverbanka/");
  const type = async (sel, txt) => { await page.fill(sel, ""); await page.type(sel, txt); };
  await type("#w0", "60000"); await type("#mah", "60000000000000000"); await type("#count", "1000000");
  await page.click("h1"); await page.waitForTimeout(200);
  const v = await page.evaluate(() => ({ ov: document.documentElement.scrollWidth - innerWidth, t: document.getElementById("r-time").textContent,
    errs: [...document.querySelectorAll(".err")].map((e) => e.textContent) }));
  if (v.ov > 1 || /e\+|NaN|Infinity/.test(v.t)) fails.push(`validation: huge values break the router page (${v.t}, sideways ${v.ov}px)`);
  if (v.errs.length < 3 || !v.errs.every((t) => /^Не більше .*рахуємо з/.test(t))) fails.push(`validation: expected 3 "Не більше …" messages, got ${JSON.stringify(v.errs)}`);
  await open("/akumulyator-invertor/");
  await type("#ah", "12,5"); await type("#w0", "1 000"); await page.click("h1"); await page.waitForTimeout(200);
  const u = norm(await page.textContent("#r-usable")), l = norm(await page.textContent("#r-load"));
  if (u !== "75 Вт·год" || !l.includes("1 028 Вт")) fails.push(`validation: "12,5" / "1 000" read as ${u} / ${l}`);   // 12 × 12,5 × 50%; 1000 + 2×9 + 10
  // Desktop keyboard (2026-12-16): letters never get into a number field, the field says why; a pasted «30 000 грн»
  // keeps the number; fullwidth digits from another layout become plain ones.
  await open("/zarplata-na-ruky/");
  await type("#amount", "12abc");
  const k = await page.evaluate(() => ({ v: document.getElementById("amount").value, e: document.getElementById("err-amount")?.textContent || "" }));
  if (k.v !== "12" || !/лише цифри/.test(k.e)) fails.push(`validation: typing "12abc" left "${k.v}", message "${k.e}"`);
  await page.fill("#amount", ""); await page.focus("#amount");
  await page.evaluate(() => { const dt = new DataTransfer(); dt.setData("text/plain", "Зарплата: 30 000 грн"); document.getElementById("amount").dispatchEvent(new ClipboardEvent("paste", { clipboardData: dt, bubbles: true, cancelable: true })); });
  await page.waitForTimeout(150);
  const pv = await page.evaluate(() => [document.getElementById("amount").value, document.getElementById("r-big").textContent]);
  if (pv[0] !== "30 000" || norm(pv[1]) !== "23 100,00 грн") fails.push(`validation: pasted "Зарплата: 30 000 грн" gave "${pv[0]}" → ${pv[1]}`);   // 30 000 × 77%
  await type("#amount", "２００００");
  if (norm(await page.textContent("#r-big")) !== "15 400,00 грн") fails.push("validation: fullwidth digits not read as 20 000");
}

// 2c. Folded sections: the byline link «як рахуємо і джерела» opens its section and keeps the calculator's address
{
  await open("/akumulyator-invertor/#ah=200");
  const closed = await page.evaluate(() => [...document.querySelectorAll("details.sec")].every((d) => !d.open));
  await page.click(".byline a");
  await page.waitForTimeout(200);
  const r = await page.evaluate(() => ({ open: !!document.getElementById("yak-rakhuiemo")?.closest("details")?.open, hash: location.hash,
    chain: document.querySelectorAll("#r-chain li").length }));
  if (!closed || !r.open || r.hash !== "#ah=200" || r.chain < 4) fails.push(`folded sections: closed at start ${closed}, opened by link ${r.open}, address ${r.hash}, diagram rows ${r.chain}`);
}

// 2d. Device lists show only the devices in use (R.devices): default battery case = Wi-Fi router, 2 lamps, phone
//     charging; a preset or a shared link brings its devices; «Ще техніка» shows all rows; hidden rows still count.
{
  const rows = () => page.evaluate(() => [...document.querySelectorAll("#loads .load-row:not(.load-head)")].filter((r) => !r.hidden).length);
  await open("/akumulyator-invertor/");
  const a = await rows();
  await page.click('#presets .chip[data-p="2"]'); await page.waitForTimeout(150);   // «Котел»: router + ONU, boiler
  const b = await rows();
  await page.click(".rows-more"); await page.waitForTimeout(100);
  const c = await rows();
  await open("/akumulyator-invertor/#q3=1&q0=0&q6=0&q9=0");                        // a shared link with a PC only
  const d = await rows(), t = norm(await page.textContent("#r-load"));
  if (a !== 3 || b !== 2 || c !== 10 || d !== 1 || !t.includes("250 Вт")) fails.push(`device rows: default ${a} (3), preset ${b} (2), all ${c} (10), link ${d} (1), load «${t}»`);
}

// 2e. Accessibility basics: tables that scroll are reachable from the keyboard and named; the per-city sources fold
{
  for (const url of ["/kalkulyator-fop/", "/taryfy-komunalni-posluhy/"]) {
    await open(url);
    const bad = await page.evaluate(() => [...document.querySelectorAll(".table-panel")].filter((t) => t.tabIndex !== 0 || !/^Таблиця: ./.test(t.getAttribute("aria-label") || "")).length);
    if (bad) fails.push(`${url}: ${bad} table panel(s) without tabindex/aria-label`);
  }
  const folded = await page.evaluate(() => { const d = document.querySelector("details.sources-more"); return d && !d.open && d.querySelectorAll("li").length; });
  if (!folded) fails.push("tariffs: per-city sources are not folded");
}

// 3. 404 page: status, finder filters the tiles
{
  const r = await open("/takoi-storinky-nemaie/");
  if (r.status() !== 404) fails.push(`404: status ${r.status()}`);
  if (!/Такої сторінки немає/.test(await page.textContent("h1"))) fails.push("404: wrong heading");
  await page.fill("#home-q", "зарплат");
  await page.waitForTimeout(150);
  // three pages are about wages since 2026-12-23: the salary calculator, alimony (from a wage) and the 2027 changes
  const shown = await page.evaluate(() => [...document.querySelectorAll("#situations [data-s]")].filter((el) => el.offsetParent).map((el) => el.querySelector("a").getAttribute("href").split("/").filter(Boolean).pop()).sort().join(" "));
  if (shown !== "kalkulyator-alimentiv kalkulyator-zarplaty-vchytelia shcho-zminytsia-2027 zarplata-na-ruky") fails.push(`404: finder «зарплат» shows ${shown}`);
  if (errs.length) fails.push(`404: JS errors: ${errs.join(" | ")}`);
}

// 4. Header menu filter
{
  await open("/kredyt-rozstrochka/");
  await page.click("details.menu > summary");
  await page.fill(".menu-search", "інвертор");
  await page.waitForTimeout(150);
  const shown = await page.evaluate(() => [...document.querySelectorAll(".menu-panel [data-s]")].filter((el) => el.offsetParent).length);
  if (shown < 1) fails.push("menu: filter «інвертор» shows nothing");
}

// 5. Offline: after one visit the outage calculators open and count without internet; other pages → offline page
{
  const off = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await off.route((u) => !u.href.startsWith(base), (r) => r.fulfill({ status: 200, contentType: "text/javascript", body: "" }));
  const pg = await off.newPage();
  const oerr = [];
  pg.on("pageerror", (e) => oerr.push(e.message));
  await pg.goto(base + "/pro-sait/", { waitUntil: "load" });
  await pg.evaluate(() => Promise.race([navigator.serviceWorker.ready, new Promise((_, no) => setTimeout(() => no(new Error("service worker did not start")), 10000))]))
    .catch((e) => fails.push("offline: " + e.message));
  await pg.waitForFunction(async () => (await caches.keys()).some((k) => k.startsWith("rahuy-")) &&
    (await (await caches.open((await caches.keys()).find((k) => k.startsWith("rahuy-")))).keys()).length >= 8, null, { timeout: 15000 });
  await off.setOffline(true);
  await pg.goto(base + "/akumulyator-invertor/#ah=200&dod=80", { waitUntil: "load" });
  await pg.waitForTimeout(300);
  const t = await pg.textContent("#r-time").catch(() => "∅");
  if (norm(t) !== "36 год 6 хв") fails.push(`offline: battery calculator shows "${norm(t)}", expected "36 год 6 хв"`);
  await pg.goto(base + "/kalkulyator-fop/", { waitUntil: "load" }).catch(() => {});
  const h = await pg.textContent("h1").catch(() => "∅");
  if (!/Немає інтернету/.test(h)) fails.push(`offline: a page never opened shows "${norm(h)}", expected the offline page`);
  if (oerr.length) fails.push(`offline: JS errors: ${oerr.join(" | ")}`);
  await off.close();
}

await browser.close();
server.close();
if (fails.length) {
  console.log(`FAIL (${fails.length}):\n- ` + fails.join("\n- "));
  process.exit(1);
}
console.log(`OK: ${CASES.length} known answers, ${pages.length} pages + 404 + menu + offline`);
