// Shared data + math for the three redesign prototypes (not used by the live site).
window.P = (() => {
  const SITE = "https://rahuy.com.ua";
  const tools = [
    { slug: "akumulyator-invertor", task: "light", name: "Скільки пропрацює акумулятор", short: "Акумулятор", hint: "100 А·год ≈ 11 год для роутера й світла" },
    { slug: "potuzhnist-invertora", task: "light", name: "Потужність інвертора", short: "Інвертор", hint: "Котел + холодильник ≈ 600 Вт" },
    { slug: "router-vid-poverbanka", task: "light", name: "Роутер від повербанка", short: "Роутер", hint: "20 000 мА·год ≈ 8 год інтернету" },
    { slug: "kalkulyator-fop", task: "money", name: "Калькулятор ФОП 2026", short: "ФОП", hint: "50 000 грн/міс → 4 902 грн податків" },
    { slug: "zarplata-na-ruky", task: "money", name: "Зарплата на руки", short: "Зарплата", hint: "20 000 грн → 15 400 грн на руки" },
    { slug: "kredyt-rozstrochka", task: "money", name: "Кредит і розстрочка", short: "Кредит", hint: "«0% + 2,5%» = 65% річних" },
    { slug: "kalkulyator-komunalnykh-posluh", task: "home", name: "Комунальні послуги", short: "Комуналка", hint: "Світло, газ і вода за місяць" },
  ];
  const tasks = { light: "Коли вимикають світло", money: "Гроші й податки", home: "Дім і комуналка" };
  const url = (slug, local) => (slug === "kalkulyator-fop" && local) ? local : `${SITE}/${slug}/`;

  // FOP 2026 (same figures as the live calculator)
  const ESV = 1902.34, VZ12 = 864.70, EP = { 1: 332.80, 2: 1729.40 }, LIMIT = { 1: 1444049, 2: 7211598, 3: 10091049 };
  const r2 = (x) => Math.round((x + Number.EPSILON) * 100) / 100;
  function fop(group, months, income, rate3 = 0.05) {
    const esv = r2(ESV * months);
    const ep = group === 3 ? r2(income * rate3) : r2(EP[group] * months);
    const vz = group === 3 ? r2(income * 0.01) : r2(VZ12 * months);
    return { ep, vz, esv, total: r2(ep + vz + esv), net: r2(income - ep - vz - esv), yearPace: income * 12 / months, limit: LIMIT[group] };
  }
  const nf = new Intl.NumberFormat("uk-UA", { maximumFractionDigits: 0 });
  const nf2 = new Intl.NumberFormat("uk-UA", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const money = (x, d = 2) => (d ? nf2 : nf).format(x).replace(/ /g, " ") + " грн";
  const fmt = (x) => nf.format(x).replace(/ /g, " ");

  // "Recent calculations" return hook: kept only in this browser.
  const recent = {
    get() { try { return JSON.parse(localStorage.getItem("rahuy-recent") || "[]"); } catch { return []; } },
    add(item) { try { const a = recent.get().filter((x) => x.slug !== item.slug); a.unshift({ ...item, t: Date.now() }); localStorage.setItem("rahuy-recent", JSON.stringify(a.slice(0, 4))); } catch {} },
  };
  return { tools, tasks, url, fop, money, fmt, recent, ESV, LIMIT };
})();
