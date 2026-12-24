status: built — 2026-12-24 (released as /kalkulyator-vidsotkiv/ + /ru/; four modes in a 2×2 seg, ± rows, «Щоб повернутися назад», ціна до знижки + the «+15%» mistake, Excel formula with copy, table 100–100 000 × 5–50%, 6 test cases)

# Калькулятор відсотків (відсоток від числа, яку частку становить, на скільки % змінилось)

Task: money. Slug: `kalkulyator-vidsotkiv`. Source of the idea: home seed «онлайн калькулятор» showed NEW
«онлайн калькулятор відсотків» on 2026-12-20 (keywords-log).

## 1. Search intent (Google autocomplete uk/UA, 2026-12-20)

- «калькулятор відсотків»: онлайн, від числа, від суми, «число від числа», онлайн розрахунок; (депозиту / по кредиту /
  річних = our deposit and credit pages → link there, don't target).
- «калькулятор процентів»: від числа, онлайн, від суми, складних процентів (→ deposit with capitalization).
- «як порахувати відсоток від числа»: в екселі / ексель / гугл таблиці (→ show the Excel/Sheets formula like the VAT
  page does), на калькуляторі, формула, онлайн, «який відсоток від числа».
- «відсоток від суми»: онлайн, калькулятор, як порахувати, формула, формула ексель, «нова пошта» (cash-on-delivery fee:
  real Ukrainian sub-intent — needs Nova Poshta's current tariff, verify before using as an example), вирахувати, знайти.
- «скільки відсотків становить»: число від числа, «48 від 200», «4 від 8», дроби (1/4, 1/6 від 1/3 = school homework).
Head demand is generic and big; many calculator sites already rank. Our angle: three modes on one screen (X% від Y;
X — це скільки % від Y; на скільки % змінилось з A до B) + reverse «сума до знижки» + Excel formula for each, people-first
examples from Ukrainian life (знижка, ПДВ → link, комісія, зарплата зросла з … до …).

Proposed (draft): title «Калькулятор відсотків онлайн: відсоток від числа і суми» (55); H1 «Калькулятор відсотків»;
h2: «Як порахувати відсоток від числа: формула»; «Скільки відсотків становить число від числа»; «На скільки відсотків
змінилось: зростання і знижка»; «Формули в Excel і Google Таблицях»; FAQ: «Як порахувати 15% від суми?», «Як дізнатися
ціну до знижки?», «Чому +10% і −10% не повертають до початкової суми?».

## 2. Competitors (pages read 2026-12-23)
- bankchart.com.ua (the only Ukrainian calculators on top): separate page per mode (X% of Y with ± %; change A → B; reverse percent), a «Розрахувати» button, long SEO text and bank promos, no Excel formulas.
- Microsoft (uk-UA): formulas for Excel only, no calculator; one example is mislabelled (don't copy).
- ppt.ru: seven modes + Excel/Sheets formulas, but Russian with Russian taxes, heavy ads. The rest of the top (alfabank.ru, rg.ru, rambler) is Russian too.
GAP: one Ukrainian page with all modes, a live result, the formula with the user's own numbers, the Excel/Google Таблиці formula next to it, «ціна до знижки». → build.

## 3. Figures — none legal. Formulas only: part = Y × X ÷ 100; share = A ÷ B × 100; change = (B − A) ÷ A × 100;
price before discount = price ÷ (1 − d ÷ 100).

## 4. Inputs / edge cases
Seg of modes (3 chips), two fields each, live result + the formula line with the user's numbers. B = 0 → message, not
Infinity. Negative change shown as «менше на …%». Decimal comma (R.num). Table: common percents (5, 10, 15, 20, 25, 50%)
of 1 000 / 10 000 / 100 000 — maybe skip if thin.

## 5. Worked examples (node 2026-12-20)
1. 15% від 2 000 = 300.  2. 48 від 200 = 24%.  3. 1 000 → 1 150: +15%.  4. Ціна зі знижкою 15% = 850 → до знижки 1 000.
5. +20% до 1 000 = 1 200 (ПДВ-like; link the VAT page for real VAT).

## 6. Telegram post idea
«Чому +10% і −10% не повертають ціну назад: 1 000 → 1 100 → 990» + link. Low priority vs deposit.

Decision (2026-12-23): build. Modes on the first screen as chips: «X% від числа», «Скільки % становить», «На скільки % змінилось», «Ціна до знижки»; ± % is a line in the result of mode 1 (число + X%, число − X%). Copy button for the Excel formula. Links to deposit, credit and VAT for their own intents.
