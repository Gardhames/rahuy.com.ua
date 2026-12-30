status: built — 2026-12-30 (released as /podatok-na-olx/ + /ru/. Closed 12-30: military levy = none (Мінфін via «Голос України» 11.12.2026 golos.com.ua/news/10714 and dia.dp.gov.ua 15.12 relaying mof.gov.ua: «Військовий збір із таких доходів не стягуватиметься»); goods mechanism = ДПС assesses the excess across platforms by ППР till 1 July of the next year, 60 days to pay (ДПС 1064135 via dtkt 116018 30.10 and medoc 03.11). EUR rate: page default 48,1496 (NBU 30.12.2026), page fetches the rate of 01.01.2027 live; MUST-DO next run: put the official 01.01.2027 rate as the default + update example text, FAQ «близько 96 300 грн», test cases 2 and 4, og card)

# Податок на OLX з 2027 року: калькулятор «скільки утримає платформа»

Task: money. Slug: `podatok-na-olx-2027` or `kalkulyator-podatku-olx`. Timely: withholding starts 1 January 2027.

## 1. Search intent (autocomplete uk/UA 2026-12-23)
- «податок на олх»: закон, коли вступає в силу, 2026, коли запрацює, що це, законопроект, прийняли, «податок на продаж олх», «який податок на олх». «податок на цифрові платформи» (закон про, що таке). People type «олх», not OLX. No «калькулятор» suggestions yet → an article page with a small calculator on top.
- Draft title: «Податок на OLX з 2027 року: скільки утримають з продажу» ; H1 «Податок на OLX (ОЛХ) з 1 січня 2027».
- FAQ: «Коли запрацює податок на OLX?», «Чи треба платити за продаж старих речей?», «Чи треба подавати декларацію?», «Що з ФОП?».

## 2. Competitors
Articles only (7eminar, igbuh, dinstitut, kavynm, radiotrek, uapress); igbuh has a table ФОП vs special regime. Nobody has a calculator. They contradict each other → our angle: one clear answer per case with the article of the ПКУ.

## 3. Rules (secondary sources, none checked in the statute)
S1 = https://7eminar.ua/news/25857-olx-orenda-frilans-zakon-4903-ix-xto-platitime-10-abo (29.10.2026)
S2 = https://igbuh.com.ua/podatok-na-olx-2027/ (upd. 04.12.2026)
S3 = https://dinstitut.com/podatok-na-olx-zakon-pidpysano-2026/ (upd. 19.11.2026)
S4 = https://kavynm.com/podatok-tsyfrovi-platformy/ (upd. 27.11.2026)
- Закон № 4903-IX від 09.06.2026; withholding by platforms from 01.01.2027 (all four). Signing day 22.10 (S2, S4) or 23.10 (S3): don't print it.
- Rate 10% ПДФО, no military levy (all). 23% on the part above 834 МЗП a year (2027: 834 × 9 546 = 7 961 364 грн) and when the conditions are broken (S1 cites п. 178-1.3 ст. 178-1 ПКУ).
- Goods: 2 000 € a year free, all platforms together, NBU rate of 1 January (S1, S4). Services, taxi, delivery, rent through a platform: from the first hryvnia (S2, S3, S4).
- «30 sales» is only about reporting to ДПС, not about the tax (S3, S4).
- Conditions for 10%: resident, account with a Ukrainian bank/payment provider, no employees, no excise goods (S1; S4 lists seven).
- No declaration if the platform withheld (S2, S3, S4); more than 2 000 € across platforms → ДПС sends a notice.
- ФОП registered on the platform as ФОП: no withholding, pays own group (all).
OPEN:
1. Over 2 000 €: 10% of the excess (S1, S4) or of the whole sum (S2 says disputed).
2. Does all platform income count toward the single-tax limit (S4) or only business income (S1), п. 292.17.
3. Used goods only, or any goods (S1/S3 vs S4).
zakon.rada.gov.ua is closed to automated reading → look for tax.gov.ua / ЗІР answers in January.

## 3a. Official check 2026-12-24 (ДПС news pages, read via fetch)
D1 = https://tax.gov.ua/media-tsentr/novini/1064135.html («Продажі через цифрові платформи: як визначатиметься сума податку», 30.10.2026)
D2 = https://tax.gov.ua/media-tsentr/novini/1064997.html (03.11.2026)
- Start: «Оподаткування доходів, отриманих через цифрові платформи, за новими правилами розпочнеться 1 січня 2027 року» (D1).
- Goods: «Дохід до 2 000 євро на рік від продажу товарів – не включається до загального оподатковуваного доходу» (D2);
  ДПС assesses tax itself when goods income «через кілька цифрових платформ сукупно перевищує 2 000 євро за календарний рік» (D1).
  → OPEN 1 effectively closed: the first 2 000 € are excluded, so only the excess is income (7eminar 27092 says the same:
  «сума перевищення обкладається за ставкою 10%»). Phrase on the page: «податок рахують з суми понад 2 000 €».
- Rate of conversion: «Ліміт визначається в гривнях за офіційним курсом НБУ на 1 січня відповідного року» (D2).
- 10% within «річного порогу» of 834 МЗП on 1 January; «Ставка 23% – застосовується до суми перевищення зазначеного порогу» (D2).
  2027: 834 × 9 546 = 7 961 364 грн (МЗП from Закон № 5119-IX, published 24.12.2026).
- Seven conditions for 10% (D2): resident; account in a Ukrainian bank / licensed payment provider given to each operator;
  settlements only through that account; not under sanctions; no employees; no excise goods; (7eminar adds: operator registered).
  Breaking them → loses 10%, files the annual declaration and pays itself (D2).
- Tax agent = platform operator (D2). Timing (7eminar 27092 only): by the 30th of the next month.
- Not in the ДПС pages: military levy (7eminar 27092: not charged on special-rate ПДФО, п. 167.6 ref; iFin: «військовий збір …
  додатково не сплачується» — find the ДПС sentence or the ПКУ subsection 10 rule before printing «без військового збору»);
  ФОП withholding (7eminar: register on the platform as ФОП/самозайнята особа so the operator does not withhold; iFin: not
  automatic) → page says «ФОП платить за своєю групою» + link to the FOP calculator, no promise about the platform's behaviour.
- Used goods only (iFin) vs any goods (ДПС D1/D2 say «продажу товарів»): follow ДПС wording; add the 7eminar point that buying
  for resale is business activity.

## 4. Inputs
Seg «товари | послуги, таксі, доставка | оренда»; income for the year in грн; other platforms' income; result: tax, on hand, how much is left of the 2 000 €. What-if: ФОП group 2 / 3 (our FOP calculator's figures).

## 5. Examples (node 2026-12-23; EUR part waits for OPEN 1 and the rate)
1. Services 120 000 грн a year → 12 000 грн. Compare ФОП group 2: 4 963,92 × 12 = 59 567,04 грн.
2. Break-even with group 2: 59 567,04 ÷ 0,10 = 595 670 грн a year.
3. Goods 800 + 900 + 700 = 2 400 €: excess 400 € → 40 € if the excess rule is confirmed (S1 example, tax computed by us).

Node check 2026-12-24: goods 2 400 € a year → 400 € above the limit → 40 € tax; at an assumed 45 грн/€ (NOT the real 01.01.2027
rate) 400 × 45 = 18 000 грн, tax 1 800 грн. Services 120 000 грн → 12 000 грн, on hand 108 000 грн. Threshold 7 961 364 грн:
income 8 000 000 → 10% × 7 961 364 = 796 136,40 + 23% × 38 636 = 8 886,28 → 805 022,68 грн.
Build plan: early January, after the NBU rate of 1 January is published (bank.gov.ua) and one more ДПС check on the military levy.

## 6. Telegram idea
«З 1 січня OLX утримує податок: що з продажем старої коляски» — only after OPEN 1 is closed.

## 7. Check 2026-12-30 (before building)
- Military levy: Мінфін release relayed by «Голос України» 11.12.2026 and dia.dp.gov.ua 15.12.2026 (source mof.gov.ua), PwC 06.07.2026, stcentr 26.10.2026 — all: no ВЗ. Closed.
- Goods: dtkt 116018 (30.10, ДПС 1064135) and medoc (03.11, same): ДПС sends ППР «до 1 липня року, наступного за звітним», «60 днів» to pay,
  when goods income across platforms «сукупно перевищує 2 000 євро». YANKIV (dtkt 112780, 27.10): «платформа утримує 10% ПДФО з суми перевищення».
  Page wording: «Платформа або ДПС після року» + the ДПС sentence as a note. Excess only: Гетманцев via YANKIV («з доходу у 8 000 євро потрібно заплатити 10%» of 10 000).
- Used vs any goods: stcentr «особистих речей», ДПС/Мінфін «товарів» → page follows «товарів» + a line that resale = business.
- tax.gov.ua pages could not be re-read today (fetch permission); D1/D2 were read on 12-24.
- Russian autocomplete: «налог на олх» (+законопроект, украина, продажи, доставку, «есть ли налог на олх»).
