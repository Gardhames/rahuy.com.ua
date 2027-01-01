// Static site builder: src/pages/*.html -> docs/<slug>/index.html
// Each page starts with <!--meta {json} --> . No dependencies.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const SRC = path.join(ROOT, "src");
const OUT = process.env.OUT ? path.resolve(process.env.OUT) : path.join(ROOT, "docs"); // OUT=dir: build elsewhere (checks)
const site = JSON.parse(fs.readFileSync(path.join(ROOT, "site.json"), "utf8"));
const layout = fs.readFileSync(path.join(SRC, "layout.html"), "utf8");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function readPages(dir = path.join(SRC, "pages")) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".html")).map((f) => {
    const raw = fs.readFileSync(path.join(dir, f), "utf8");
    const m = raw.match(/^<!--meta\s*([\s\S]*?)-->\s*/);
    if (!m) throw new Error(`No meta block in ${f}`);
    let meta;
    try { meta = JSON.parse(m[1]); } catch (e) { throw new Error(`Bad meta JSON in ${f}: ${e.message}`); }
    for (const k of ["title", "description"]) if (!meta[k]) throw new Error(`${f}: missing meta.${k}`);
    // meta.teaser {"2026": "...", "2027": "..."}: the year's default result (same rule as yearText in scripts/lib.mjs)
    if (meta.teaser && typeof meta.teaser === "object") {
      const ks = Object.keys(meta.teaser).sort(), y = new Date().getFullYear();
      meta.teaser = meta.teaser[ks.filter((k) => +k <= y).pop() || ks[0]];
    }
    const slug = f === "index.html" ? "" : f.replace(/\.html$/, "");
    return { file: f, slug, meta, body: raw.slice(m[0].length) };
  });
}

// Line icons, 24×24, stroke = currentColor. Add new ones here and reference via meta.icon.
const ICONS = {
  battery: '<rect x="2.5" y="7" width="16.5" height="10" rx="2.2"/><path d="M21.5 10.5v3"/><path d="M11.6 8.8 9 12.2h3.6L10 15.6"/>',
  credit: '<rect x="2.5" y="5" width="19" height="14" rx="2.4"/><path d="M2.5 9.5h19"/><path d="M6.5 15h4"/><path d="M15 15.5l3-3"/><circle cx="15.2" cy="12.7" r=".6"/><circle cx="17.8" cy="15.3" r=".6"/>',
  tax: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h5"/>',
  salary: '<path d="M4 7.5h14.5a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2H5.5A2.5 2.5 0 0 1 3 17.5V6.5A2.5 2.5 0 0 1 5.5 4H16v3.5"/><path d="M20.5 11.5h-4a1.75 1.75 0 0 0 0 3.5h4"/>',
  home: '<path d="M3.5 11 12 4l8.5 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',
  car: '<path d="M4 16v-4l2-5h12l2 5v4"/><path d="M3 16h18v3H3z"/><circle cx="7.5" cy="16" r="1.3"/><circle cx="16.5" cy="16" r="1.3"/>',
  router: '<rect x="3" y="13" width="18" height="7" rx="2"/><path d="M6.5 13V9M17.5 13V9"/><path d="M7 16.5h.01M10 16.5h.01"/><path d="M9.8 7.2a3.2 3.2 0 0 1 4.4 0"/><path d="M8 5a6 6 0 0 1 8 0"/>',
  inverter: '<rect x="3" y="5" width="18" height="14" rx="2.4"/><path d="M6.5 12c1-2.6 2.2-2.6 3.2 0s2.2 2.6 3.2 0"/><path d="M15.8 9.8h2.4M15.8 14.2h2.4"/>',
  tariff: '<path d="M3.5 12.5V4.5a1 1 0 0 1 1-1h8l8 8-9 9z"/><circle cx="8.5" cy="8.5" r="1.4"/><path d="M11 14.5l3-3"/>',
  fuel: '<path d="M4.5 20.5V5A1.5 1.5 0 0 1 6 3.5h6A1.5 1.5 0 0 1 13.5 5v15.5"/><path d="M3 20.5h12"/><path d="M7 7h4v3.5H7z"/><path d="M13.5 9.5h1.5a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 0 3 0V8.5l-2.5-2.5"/>',
  percent: '<path d="M18.5 5.5l-13 13"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
  ratio: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5V12h8.5"/><path d="M12 12l6 6"/>',
  plug: '<path d="M9 3v5M15 3v5"/><path d="M6.5 8h11v3a5.5 5.5 0 0 1-11 0z"/><path d="M12 16.5V21"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  deposit: '<ellipse cx="10" cy="6" rx="6" ry="2.5"/><path d="M4 6v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V6"/><path d="M4 10v4c0 1.4 2.7 2.5 6 2.5"/><path d="M4 14v4c0 1.4 2.7 2.5 6 2.5"/><path d="M17.5 21v-7.5M14.8 16.2l2.7-2.7 2.7 2.7"/>',
  med: '<rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><path d="M12 8v8M8 12h8"/>',
  kids: '<circle cx="8" cy="6.5" r="3"/><path d="M2.5 20v-3.5A4.5 4.5 0 0 1 7 12h2a4.5 4.5 0 0 1 4.3 3.2"/><circle cx="17" cy="12.5" r="2.2"/><path d="M13 20v-.8a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3v.8"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10A4 4 0 0 1 12 7.6 4 4 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/><path d="M3 21h18"/>',
  school: '<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5v13"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2.4"/><path d="M8 7h8M8.5 12h0M12 12h0M15.5 12h0M8.5 16h0M12 16h0M15.5 16h0"/>',
};
const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.calc}</svg>`;

// Languages. Ukrainian is the main site (law on the state language: the Ukrainian version opens by default and has
// no less content). The Russian version lives under /ru/ with the same slugs: src/ru/pages/<slug>.html is a full
// translation of src/pages/<slug>.html (same fields, same scripts, same numbers). Pages link to each other with
// hreflang and the UA | RU switch in the header. L.<lang> = every text the builder itself writes.
const L = {
  uk: {
    lang: "uk", locale: "uk_UA", dir: "", numLocale: "uk-UA",
    tasks: { light: "Коли вимикають світло", money: "Гроші й податки", home: "Дім і комуналка" },
    journey: "Підготовка до відключень",
    intro: {
      light: "Який інвертор брати, на скільки годин вистачить акумулятора і як залишитися з інтернетом. З урахуванням втрат, яких не пишуть на коробці.",
      money: "Скільки платить ФОП, що лишиться із зарплати і скільки насправді коштує «0%» розстрочка. Ставки звірені з законами 2026 і 2027 років.",
      home: "Рахунок за світло, газ і воду за тарифами вашого міста. Для кожного тарифу є посилання на рішення, звідки його взято.",
    },
    calcs: "Калькулятори", find: "що рахуємо?", findLabel: "Знайти калькулятор", recent: "Ви рахували",
    none: (mail) => `Такого калькулятора ще немає. <a href="${mail}">Напишіть, що порахувати</a>, ми зробимо.`, wantSubj: "Хочу калькулятор",
    step: (i, n) => `крок ${i} з ${n}`, inSteps: (n) => `у ${n} кроки`, nextAria: "Що порахувати далі", next: "Далі",
    other: "Інші калькулятори", faq: "Часті питання", changed: "Що змінилося", checked: "Перевірено й оновлено",
    how: "як рахуємо і джерела", here: "Ви тут", table: "Таблиця", data: "дані", all: "Усі калькулятори",
    calcWord: ["калькулятор", "калькулятори", "калькуляторів"],
    tg: `Ставки й тарифи змінюються. <a href="https://t.me/rahuy_calc" rel="noopener">Підпишіться на Telegram-канал</a>, і ми напишемо, коли варто перерахувати.`,
    bar: "Коротка відповідь", barBtn: "Деталі",
    mon: ["січ", "лют", "бер", "квіт", "трав", "черв", "лип", "серп", "вер", "жовт", "лист", "груд"],
    monLong: ["січня", "лютого", "березня", "квітня", "травня", "червня", "липня", "серпня", "вересня", "жовтня", "листопада", "грудня"],
    foot1: "Розрахунки довідкові й не є фінансовою, юридичною чи податковою консультацією. Важливі цифри перевіряйте в першоджерелах.",
    foot2: "Калькулятори для відключень працюють і без інтернету, якщо ви вже відкривали сайт на цьому пристрої.",
    about: "Про сайт і контакти", tgChannel: "Telegram-канал", switchAria: "Мова сайту",
  },
  ru: {
    lang: "ru", locale: "ru_UA", dir: "ru/", numLocale: "uk-UA",
    tasks: { light: "Когда отключают свет", money: "Деньги и налоги", home: "Дом и коммуналка" },
    journey: "Подготовка к отключениям",
    intro: {
      light: "Какой инвертор брать, на сколько часов хватит аккумулятора и как остаться с интернетом. С учётом потерь, о которых не пишут на коробке.",
      money: "Сколько платит ФОП, что останется от зарплаты и сколько на самом деле стоит рассрочка «0%». Ставки сверены с законами 2026 и 2027 годов.",
      home: "Счёт за свет, газ и воду по тарифам вашего города. Для каждого тарифа есть ссылка на решение, откуда он взят.",
    },
    calcs: "Калькуляторы", find: "что считаем?", findLabel: "Найти калькулятор", recent: "Вы считали",
    none: (mail) => `Такого калькулятора пока нет. <a href="${mail}">Напишите, что посчитать</a>, мы сделаем.`, wantSubj: "Хочу калькулятор",
    step: (i, n) => `шаг ${i} из ${n}`, inSteps: (n) => `за ${n} шага`, nextAria: "Что посчитать дальше", next: "Дальше",
    other: "Другие калькуляторы", faq: "Частые вопросы", changed: "Что изменилось", checked: "Проверено и обновлено",
    how: "как считаем и источники", here: "Вы здесь", table: "Таблица", data: "данные", all: "Все калькуляторы",
    calcWord: ["калькулятор", "калькулятора", "калькуляторов"],
    tg: `Ставки и тарифы меняются. <a href="https://t.me/rahuy_calc" rel="noopener">Подпишитесь на Telegram-канал</a>, и мы напишем, когда стоит пересчитать.`,
    bar: "Краткий ответ", barBtn: "Подробнее",
    mon: ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"],
    monLong: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
    foot1: "Расчёты справочные и не являются финансовой, юридической или налоговой консультацией. Важные цифры проверяйте в первоисточниках.",
    foot2: "Калькуляторы для отключений работают и без интернета, если вы уже открывали сайт на этом устройстве.",
    about: "О сайте и контакты", tgChannel: "Telegram-канал", switchAria: "Язык сайта",
  },
};
// Russian names of the cities in the tariffs data (tariffs.json keeps the Ukrainian ones): window.TARIFFS cities get nameRu.
const CITY_RU = { kyiv: "Киев", kharkiv: "Харьков", odesa: "Одесса", dnipro: "Днепр", lviv: "Львов", zaporizhzhia: "Запорожье",
  vinnytsia: "Винница", poltava: "Полтава", cherkasy: "Черкассы", zhytomyr: "Житомир", kryvyirih: "Кривой Рог", mykolaiv: "Николаев",
  chernihiv: "Чернигов", sumy: "Сумы", khmelnytskyi: "Хмельницкий", rivne: "Ровно", ivanofrankivsk: "Ивано-Франковск",
  ternopil: "Тернополь", lutsk: "Луцк", uzhhorod: "Ужгород", chernivtsi: "Черновцы", kropyvnytskyi: "Кропивницкий", bilatserkva: "Белая Церковь" };
let S = L.uk; // the language being built (set by build())
const tr = (uk, ru) => (S.lang === "ru" ? ru : uk);
// Official names (companies, decisions) stay Ukrainian on Russian pages: marked lang="uk" for screen readers and checks.
const ukName = (html) => (S.lang === "ru" ? `<span lang="uk">${html}</span>` : html);

// Site structure: three life situations (the words people use), shared by home, menu and breadcrumbs.
// Pages join one via meta.task. Journeys are ordered steps across calculators (GOV.UK "step by step" pattern).
const TASKS = {
  light: { get name() { return S.tasks.light; }, id: "svitlo" },
  money: { get name() { return S.tasks.money; }, id: "hroshi" },
  home: { get name() { return S.tasks.home; }, id: "dim" },
};
const JOURNEYS = {
  light: { get name() { return S.journey; }, steps: ["potuzhnist-invertora", "akumulyator-invertor", "router-vid-poverbanka"] },
};
const toolName = (p) => p.meta.card?.title || p.meta.crumb || p.meta.title;

// Menu sheet in the header: every tool grouped by situation, with its one-line description (information scent).
function menuHtml(pages, root) {
  const groups = Object.entries(TASKS).map(([k, t]) => {
    const items = pages.filter((p) => p.meta.task === k && !p.meta.draft && (p.meta.card || p.meta.menu))
      .sort((a, b) => (a.meta.order ?? 99) - (b.meta.order ?? 99));
    if (!items.length) return "";
    return `<div class="menu-group" data-group><p class="menu-h">${esc(t.name)}</p><ul>${items.map((p) =>
      `<li data-s="${esc((toolName(p) + " " + (p.meta.card?.text || p.meta.menu || "") + " " + (p.meta.keywords || "")).toLowerCase())}"><a href="${root}${p.slug}/"><span class="mi">${icon(p.meta.icon)}</span><span><b>${esc(toolName(p))}</b><small>${esc(p.meta.card?.text || p.meta.menu || "")}</small></span></a></li>`).join("")}</ul></div>`;
  }).join("");
  return `<details class="menu"><summary>${S.calcs}</summary><div class="menu-panel">
<label class="menu-search"><span class="eq-key" aria-hidden="true">=</span><input type="search" placeholder="${S.find}" aria-label="${S.findLabel}" autocomplete="off"></label>
<div class="menu-recent" hidden><p class="menu-h">${S.recent}</p><ul></ul></div>
${groups}<p class="menu-empty" hidden>${S.none("mailto:rahuy.com.ua@gmail.com?subject=" + encodeURIComponent(S.wantSubj))}</p>
</div></details>`;
}

// "Далі": next steps right under the result, each with the reason it is suggested (NN/g: place high, say why).
function nextHtml(p, pages, root) {
  const bySlug = Object.fromEntries(pages.map((x) => [x.slug, x]));
  const items = [];
  const j = p.meta.task && JOURNEYS[p.meta.task];
  const pos = j ? j.steps.indexOf(p.slug) : -1;
  if (pos >= 0) {
    j.steps.forEach((s, i) => { if (i !== pos && bySlug[s]) items.push({ slug: s, why: `${j.name}, ${S.step(i + 1, j.steps.length)}` }); });
  }
  for (const n of p.meta.next || []) if (!items.some((x) => x.slug === n.slug) && bySlug[n.slug]) items.push(n);
  if (!items.length) return "";
  return `<nav class="nextsteps" aria-label="${S.nextAria}"><p class="next-title">${S.next}</p><ul>${items.slice(0, 3).map((n) => {
    const t = bySlug[n.slug];
    return `<li><a href="${root}${n.slug}/"><small>${esc(n.why)}</small><b>${esc(toolName(t))}</b></a></li>`;
  }).join("")}</ul></nav>`;
}

// Bottom of a calculator page: the rest of its situation first, then the other situations.
function relatedHtml(p, pages, root) {
  // One compact list (names only, same situation first): the descriptions made the page end 1 000 px long on a phone.
  const all = cards(pages).filter((x) => x.slug !== p.slug);
  const same = all.filter((x) => x.meta.task && x.meta.task === p.meta.task);
  const items = [...same, ...all.filter((x) => !same.includes(x))];
  if (!items.length) return "";
  return `\n<section class="more-calcs"><h2>${S.other}</h2>\n<ul class="mini-list">\n${items.map((x) =>
    `  <li><a href="${root}${x.slug}/"><span class="icon-key">${icon(x.meta.icon)}</span><span>${esc(x.meta.card.title)}</span></a></li>`).join("\n")}\n</ul>\n</section>`;
}

// Home: one section per situation. Tools as key tiles with a real example result (meta.teaser),
// the outage journey as numbered steps, and an optional extra block from the home page (<!--extra:task-->…<!--/extra-->).
function situationsHtml(pages, root, extras = {}) {
  return Object.entries(TASKS).map(([k, t]) => {
    const tools = pages.filter((p) => p.meta.task === k && !p.meta.draft && (p.meta.card || p.meta.menu))
      .sort((a, b) => (a.meta.order ?? 99) - (b.meta.order ?? 99));
    if (!tools.length) return "";
    const j = JOURNEYS[k];
    const bySlug = Object.fromEntries(tools.map((x) => [x.slug, x]));
    const tile = (p, n) => `<li data-s="${esc((toolName(p) + " " + (p.meta.card?.text || p.meta.menu || "") + " " + (p.meta.keywords || "") + " " + t.name).toLowerCase())}"><a class="tile" href="${root}${p.slug}/">${n ? `<span class="n">${n}</span>` : `<span class="mi">${icon(p.meta.icon)}</span>`}<b>${esc(toolName(p))}</b><span class="tx">${esc(p.meta.card?.text || p.meta.menu || "")}</span>${p.meta.teaser ? `<span class="ex">${esc(p.meta.teaser)}</span>` : ""}</a></li>`;
    let body = "";
    if (j) {
      const steps = j.steps.filter((s) => bySlug[s]);
      body += `<p class="journey-h">${esc(j.name)} ${S.inSteps(steps.length)}</p><ol class="tiles journey">${steps.map((s, i) => tile(bySlug[s], i + 1)).join("")}</ol>`;
      const rest = tools.filter((x) => !steps.includes(x.slug));
      if (rest.length) body += `<ul class="tiles">${rest.map((x) => tile(x)).join("")}</ul>`;
    } else body += `<ul class="tiles">${tools.map((x) => tile(x)).join("")}</ul>`;
    return `<section class="situation" id="${t.id}" data-group><h2>${esc(t.name)}</h2><p class="intro">${esc(S.intro[k] || "")}</p>${body}${extras[k] || ""}</section>`;
  }).join("\n");
}

function cards(pages) {
  return pages.filter((p) => p.meta.card && !p.meta.draft).sort((a, b) => (a.meta.order ?? 99) - (b.meta.order ?? 99));
}

function calcList(items, root) {
  return `<ul class="calc-list">\n${items.map((p) =>
    `  <li><a href="${root}${p.slug}/"><span class="icon-key">${icon(p.meta.icon)}</span><span><strong>${esc(p.meta.card.title)}</strong><span class="t">${esc(p.meta.card.text)}</span></span></a></li>`
  ).join("\n")}\n</ul>`;
}

function jsonld(p, url) {
  const blocks = [];
  if (p.meta.card) {
    blocks.push({
      "@context": "https://schema.org", "@type": "WebApplication",
      name: p.meta.card.title, url, description: p.meta.description,
      applicationCategory: p.meta.category || "UtilitiesApplication",
      operatingSystem: "Any", inLanguage: S.lang,
      offers: { "@type": "Offer", price: "0", priceCurrency: "UAH" },
    });
  }
  if (p.meta.faq?.length) {
    blocks.push({
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: p.meta.faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
    });
  }
  if (!p.slug) {
    blocks.push({ "@context": "https://schema.org", "@type": "WebSite", name: "Рахуй", alternateName: "rahuy.com.ua", url: site.baseUrl + "/" + S.dir, inLanguage: S.lang });
    blocks.push({ "@context": "https://schema.org", "@type": "Organization", name: "Рахуй", url: site.baseUrl + "/",
      logo: site.baseUrl + "/logo.png", email: "rahuy.com.ua@gmail.com", sameAs: ["https://t.me/rahuy_calc"] });
  }
  if (p.slug) {
    blocks.push({
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: S.calcs, item: site.baseUrl + "/" + S.dir },
        { "@type": "ListItem", position: 2, name: p.meta.card?.title || p.meta.title, item: url },
      ],
    });
  }
  return blocks.map((b) => `<script type="application/ld+json">${JSON.stringify(b)}</script>`).join("\n");
}

const fmtDate = (d) => { const [y, m, dd] = d.split("-"); return `${+dd} ${S.mon[+m - 1]} ${y}`; };

function pageMeta(p) {
  const log = p.meta.changelog || [];
  const list = log.length ? `<details><summary>${S.changed}</summary><ul class="changes">${log.map((c) =>
    `<li><time datetime="${c.date}">${fmtDate(c.date)}</time><span>${esc(c.text)}</span></li>`).join("")}</ul></details>` : "";
  return `\n<div class="page-meta" id="perevirka"><p>${S.checked} ${fmtDate(p.meta.updated)}.</p>${list}</div>`;
}

// Home «Останні зміни на сайті»: a short sign that the site is looked after, not a log (audit 2026-12-10: 6 long
// entries took ~1 000 px on a phone, several saying the same thing). The same change made on several pages on one
// day is one line («6 калькуляторів» / «Усі калькулятори»); only the first sentence is shown; at most 4 lines. The
// full history stays in «Що змінилося» on each page.
function changesHtml(pages, root) {
  const first = (t) => (t.match(/^[\s\S]*?[.!?](?=\s|$)/) || [t])[0];
  const withLog = pages.filter((p) => !p.meta.draft && p.meta.changelog?.length);
  const groups = new Map();
  for (const p of withLog) for (const c of p.meta.changelog) {
    const key = c.date + "|" + first(c.text);
    if (!groups.has(key)) groups.set(key, { date: c.date, text: first(c.text), pages: [] });
    groups.get(key).pages.push(p);
  }
  const plural = (n) => (n % 10 === 1 && n % 100 !== 11 ? S.calcWord[0] : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? S.calcWord[1] : S.calcWord[2]);
  const name = (p) => `<a href="${root}${p.slug}/">${esc(p.meta.card?.title || p.meta.crumb || p.meta.title)}</a>`;
  const list = [...groups.values()].sort((a, b) => b.date.localeCompare(a.date) || b.pages.length - a.pages.length).slice(0, 4);
  return `<ul class="changes">${list.map((g) => {
    const who = g.pages.length === withLog.length ? S.all : g.pages.length > 2 ? `${g.pages.length} ${plural(g.pages.length)}` : g.pages.map(name).join(", ");
    return `<li><time datetime="${g.date}">${fmtDate(g.date)}</time><span>${who}: ${esc(g.text)}</span></li>`;
  }).join("")}</ul>`;
}

// Tables that scroll inside their panel must be reachable from the keyboard (WCAG 2.1.1; axe
// «scrollable-region-focusable»): tabindex=0 + role=region named after the nearest heading above the table.
function tableRegions(html) {
  const heads = [...html.matchAll(/<(h2|h3|summary)\b[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => ({ at: m.index, text: m[2].replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/\s+/g, " ").trim() }));
  return html.replace(/<div class="([^"]*\btable-panel\b[^"]*)"(?![^>]*tabindex)([^>]*)>/g, (all, cls, rest, at) => {
    const h = heads.filter((x) => x.at < at && x.text).pop();
    return `<div class="${cls}"${rest} tabindex="0" role="region" aria-label="${S.table}: ${esc(h ? h.text : S.data)}">`;
  });
}

// Calculator pages: the reading part under the calculator folds into sections like the FAQ (owner 2026-12-10: people
// don't scroll through all of it). Each <h2> section → <details class="sec"> with the H2 as its summary; the H2 keeps
// its id (site.js opens the section when a link points there). The jump menu goes: the folded headings are the index.
// Inline scripts at the end stay outside. Google indexes folded content as usual.
function foldSections(body) {
  const at = body.indexOf('class="calc-layout"');
  if (at < 0) return body;
  body = body.replace(/<nav class="jump"[\s\S]*?<\/nav>\s*/, "");
  const first = body.indexOf("<h2", body.indexOf("</aside>", at));
  if (first < 0) return body;
  let head = body.slice(0, first), rest = body.slice(first), tail = "";
  const sm = rest.match(/(\s*<script[\s\S]*?<\/script>\s*)+$/);
  if (sm) { tail = sm[0]; rest = rest.slice(0, rest.length - tail.length); }
  const secs = rest.split(/(?=<h2[\s>])/).filter((x) => x.trim());
  return head + `<div class="secs">\n` + secs.map((x) => {
    const m = x.match(/^(<h2[\s\S]*?<\/h2>)([\s\S]*)$/);
    return m ? `<details class="sec"><summary>${m[1]}</summary>\n<div class="sec-body">${m[2]}</div></details>\n` : x;
  }).join("") + `</div>` + tail;
}

function faqHtml(faq) {
  if (!faq?.length) return "";
  return `<section class="faq"><h2>${S.faq}</h2>\n${faq.map((x) =>
    `<details><summary>${esc(x.q)}</summary><p>${esc(x.a)}</p></details>`).join("\n")}\n</section>`;
}

// Social preview: per-page screenshot card from src/og/<slug>.png (made by scripts/og.mjs), else the shared og.png.
// The ?v= hash makes Telegram/Facebook fetch a fresh image when the card changes.
function ogImage(p, url, dest) {
  const src = path.join(SRC, "og", (p.slug || "index") + ".png");
  if (!p.slug || !fs.existsSync(src)) return site.baseUrl + "/og.png";
  fs.copyFileSync(src, path.join(path.dirname(dest), "og.png"));
  const v = crypto.createHash("md5").update(fs.readFileSync(src)).digest("hex").slice(0, 8);
  return url + "og.png?v=" + v;
}


// Utility tariffs: src/data/tariffs.json (checked by hand) + src/data/live.json (scripts/fetch-tariffs.mjs, open APIs).
// Emitted as docs/tariffs.js (window.TARIFFS) for calculators and rendered into {{tariffs:*}} tables at build time.
function loadTariffs() {
  const f = path.join(SRC, "data", "tariffs.json");
  if (!fs.existsSync(f)) return null;
  const T = JSON.parse(fs.readFileSync(f, "utf8"));
  delete T._about;
  if (T.gas.bizNext) delete T.gas.bizNext._about;
  const lf = path.join(SRC, "data", "live.json");
  const live = fs.existsSync(lf) ? JSON.parse(fs.readFileSync(lf, "utf8")) : {};
  const today = kyivDate();
  const kw = live.kyivWater?.periods;
  const kyiv = T.water.cities.find((c) => c.id === "kyiv");
  if (kyiv && kw?.length) {
    const cur = kw.filter((p) => p.from <= today).pop() || kw[0];
    const fut = kw.find((p) => p.from > today);
    Object.assign(kyiv, { hh: cur.hh, biz: cur.biz[0] ? cur.biz : kyiv.biz, from: cur.from, to: cur.to || undefined,
      act: cur.act.replace(/^Розпорядження/, "розпорядження КМДА"), actUrl: cur.actUrl, live: true });
    if (fut) kyiv.next = { from: fut.from, hh: fut.hh, biz: fut.biz[0] ? fut.biz : fut.hh, act: fut.act, url: fut.actUrl };
  }
  if (live.dam) T.power.dam = { avg30: live.dam.avg30, last: live.dam.last, from: live.dam.days[0]?.date, source: live.dam.source };
  T.live = live.checked || null;
  for (const c of T.water.cities) if (CITY_RU[c.id]) c.nameRu = CITY_RU[c.id];
  return T;
}
// Year rates for the salary and FOP calculators: src/data/rates.json (minimum wage and subsistence minimum on 1 January,
// checked by hand) → docs/rates.js (window.RATES) with every derived figure computed here, in one place.
function loadRates() {
  const f = path.join(SRC, "data", "rates.json");
  if (!fs.existsSync(f)) return null;
  const raw = JSON.parse(fs.readFileSync(f, "utf8"));
  const r2 = (x) => Math.round((x + Number.EPSILON) * 100) / 100;
  const out = {};
  for (const [y, v] of Object.entries(raw)) {
    if (!/^\d{4}$/.test(y)) continue;
    out[y] = { ...v, year: +y, esvMin: r2(v.mzp * 0.22), esvMaxBase: 20 * v.mzp, vz12: r2(v.mzp * 0.1),
      ep: { 1: r2(v.pm * 0.1), 2: r2(v.mzp * 0.2) }, limit: { 1: 167 * v.mzp, 2: 834 * v.mzp, 3: 1167 * v.mzp },
      psp: r2(v.pm * 0.5), pspLimit: Math.round(v.pm * 1.4 / 10) * 10 };
  }
  return out;
}
// {{rates:compare}}: the year-on-year table; {{rates:status}}: whether the newest year's budget law is in force.
function ratesHtml(RATES, key) {
  const ys = Object.keys(RATES || {}).sort();
  if (ys.length < 2) return "";
  const a = RATES[ys[ys.length - 2]], b = RATES[ys[ys.length - 1]];
  const f = (v, d = 0) => new Intl.NumberFormat("uk-UA", { minimumFractionDigits: d, maximumFractionDigits: d }).format(v);
  if (key === "status") return b.inForce
    ? `<p class="note info">${tr(esc(b.law), `<span lang="uk">${esc(b.law)}</span>`)} ${tr("опубліковано, суми діють з 1 січня", "опубликован, суммы действуют с 1 января")} ${b.year}${b.url ? `: <a href="${b.url}" rel="noopener">${tr("текст закону", "текст закона")}</a>` : ""}.</p>`
    : `<p class="note info">${esc(tr(b.note || "", b.note_ru || b.note || ""))} ${tr("Тоді додамо сюди посилання на текст.", "Тогда добавим сюда ссылку на текст.")}</p>`;
  const rows = [
    [tr("Мінімальна зарплата", "Минимальная зарплата"), (r) => r.mzp, 0],
    [tr("Прожитковий мінімум для працездатних", "Прожиточный минимум для трудоспособных"), (r) => r.pm, 0],
    [tr("ЄСВ мінімальний, на місяць", "ЕСВ минимальный, в месяц"), (r) => r.esvMin, 2],
    [tr("Найбільша база для ЄСВ", "Наибольшая база для ЕСВ"), (r) => r.esvMaxBase, 0],
    [tr("Єдиний податок 1 групи, максимум на місяць", "Единый налог 1 группы, максимум в месяц"), (r) => r.ep[1], 2],
    [tr("Єдиний податок 2 групи, максимум на місяць", "Единый налог 2 группы, максимум в месяц"), (r) => r.ep[2], 2],
    [tr("Військовий збір 1 і 2 групи, на місяць", "Военный сбор 1 и 2 группы, в месяц"), (r) => r.vz12, 2],
    [tr("Ліміт доходу 1 групи", "Лимит дохода 1 группы"), (r) => r.limit[1], 0],
    [tr("Ліміт доходу 2 групи", "Лимит дохода 2 группы"), (r) => r.limit[2], 0],
    [tr("Ліміт доходу 3 групи", "Лимит дохода 3 группы"), (r) => r.limit[3], 0],
    [tr("Податкова соціальна пільга", "Налоговая социальная льгота"), (r) => r.psp, 2],
    [tr("Зарплата, до якої діє пільга", "Зарплата, до которой действует льгота"), (r) => r.pspLimit, 0],
    [tr("На руки з мінімальної зарплати", "На руки с минимальной зарплаты"), (r) => Math.round(r.mzp * 0.77 * 100) / 100, 2],
  ];
  return `<div class="panel table-panel scroll"><table class="data">\n<tr><th>${tr("Показник, грн", "Показатель, грн")}</th><th>${a.year}</th><th>${b.year}</th><th>${tr("Різниця", "Разница")}</th></tr>\n` +
    rows.map(([l, g, d]) => { const x = g(a), y = g(b); return `<tr><td>${l}</td><td>${f(x, d)}</td><td><b>${f(y, d)}</b></td><td>+${f(y - x, d)} (+${f((y - x) / x * 100, 1)}%)</td></tr>`; }).join("\n") +
    `\n</table></div>`;
}
function kyivDate(d = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Kyiv" }).format(d);
}
// Gas distribution for business: НКРЕКП's new tariffs switch on by date (tariffs.json gas.bizNext), like water.
function gasBizAt(T, id, old, date) {
  const n = T.gas.bizNext, v = n && n.biz[id];
  return v == null ? { now: old } : date >= n.from ? { now: v } : { now: old, next: v, from: n.from };
}
// Water tariff in force on a date (same logic as the client).
function waterAt(c, date) {
  let t = c;
  if (c.next && date >= c.next.from) t = { ...c, ...c.next, to: c.next.to, next: null };
  return { ...t, expired: !!(t.to && date > t.to) };
}
const fmtDateLong = (d) => { const [y, m, dd] = d.split("-"); return `${+dd} ${S.monLong[+m - 1]} ${y}`; };
const n2f = (x) => Number(x).toLocaleString("uk-UA", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const n3 = (x) => Number(x).toLocaleString("uk-UA", { minimumFractionDigits: 3, maximumFractionDigits: 3 });
const n2 = (x, d = 2) => Number(x).toLocaleString("uk-UA", { minimumFractionDigits: d, maximumFractionDigits: 3 });
function tariffHtml(T, key, root) {
  const today = kyivDate();
  const calc = `${root}kalkulyator-komunalnykh-posluh/`;
  if (key === "checked") return fmtDateLong(T.checked);
  if (key === "power") {
    const h = T.power.household, p = h.price, z2 = h.zones2, z3 = h.zones3, hp = h.heat.price;
    const row = (name, k, extra = "") => `<tr><td>${name}${extra}</td><td>${n2(p * k)}</td><td>${n2(hp * k)}</td></tr>`;
    return `<div class="panel table-panel scroll"><table class="data sticky">
<tr><th>${tr("Тариф і час", "Тариф и время")}</th><th>${tr("Звичайна ціна", "Обычная цена")}</th><th>${tr("З електроопаленням<br>жовт.–квіт.", "С электроотоплением<br>окт.–апр.")}</th></tr>
<tr><td>${tr("<strong>Однозонний</strong> (весь день)", "<strong>Однозонный</strong> (весь день)")}</td><td>${n2(p)}</td><td>${n2(hp)}</td></tr>
${row(tr("<strong>Двозонний</strong>: ніч 23:00–7:00", "<strong>Двухзонный</strong>: ночь 23:00–7:00"), z2.night)}
${row(tr("Двозонний: день 7:00–23:00", "Двухзонный: день 7:00–23:00"), z2.day)}
${row(tr("<strong>Тризонний</strong>: ніч 23:00–7:00", "<strong>Трёхзонный</strong>: ночь 23:00–7:00"), z3.night)}
${row(tr("Тризонний: напівпік 7–8, 11–20, 22–23", "Трёхзонный: полупик 7–8, 11–20, 22–23"), z3.half)}
${row(tr("Тризонний: пік 8:00–11:00 і 20:00–22:00", "Трёхзонный: пик 8:00–11:00 и 20:00–22:00"), z3.peak)}
</table></div>`;
  }
  if (key === "gas") {
    return `<div class="panel table-panel scroll"><table class="data sticky">
<tr><th>${tr("Оператор газорозподільної мережі", "Оператор газораспределительной сети")}</th><th>${tr("Населення", "Население")}</th><th>${tr("Бізнес", "Бизнес")}</th></tr>
${T.gas.operators.map(([id, name, hh, bz]) => `<tr><td>${ukName(esc(name.replace("Газмережі, ", "")))}</td><td>${n3(hh * 1.2)}</td><td>${n3(gasBizAt(T, id, bz, today).now * 1.2)}${gasBizAt(T, id, bz, today).next ? `<br><small>${tr("з", "с")} ${fmtDate(gasBizAt(T, id, bz, today).from)}: ${n3(gasBizAt(T, id, bz, today).next * 1.2)}</small>` : ""}</td></tr>`).join("\n")}
</table></div>`;
  }
  if (key === "water") {
    const rows = T.water.cities.map((c) => {
      const t = waterAt(c, today);
      const hh = t.hh[0] + t.hh[1], bz = t.biz ? t.biz[0] + t.biz[1] : null;
      const nx = t.next ? `<br><small>${tr("з", "с")} ${fmtDate(t.next.from)}: ${n2(t.next.hh[0] + t.next.hh[1])}</small>` : "";
      const ex = t.expired ? `<br><small>${tr("діяв до", "действовал до")} ${fmtDate(t.to)}</small>` : t.to ? `<br><small>до ${fmtDate(t.to)}</small>` : "";
      return `<tr><td><a href="${calc}#city=${c.id}&who=hh">${esc(tr(c.name, CITY_RU[c.id] || c.name))}</a><br><small>${ukName(esc(c.op))}</small></td><td>${n2(t.hh[0])}</td><td>${n2(t.hh[1])}</td><td><strong>${n2(hh)}</strong>${nx}</td><td>${bz == null ? tr("уточнюйте", "уточняйте") : bz === hh ? tr("так само", "так же") : `<a href="${calc}#city=${c.id}&who=biz">${n2(bz)}</a>`}</td><td>${fmtDate(t.from)}${ex}</td></tr>`;
    });
    return `<div class="panel table-panel scroll"><table class="data sticky" id="water-table">
<tr><th>${tr("Місто", "Город")}</th><th>${tr("Вода", "Вода")}</th><th>${tr("Водо&shy;відведення", "Водо&shy;отведение")}</th><th>${tr("Разом", "Вместе")}</th><th>${tr("Для бізнесу, разом", "Для бизнеса, вместе")}</th><th>${tr("Діє з", "Действует с")}</th></tr>
${rows.join("\n")}
</table></div>`;
  }
  if (key === "water-changes") {
    // Cities whose new price starts on 1 January 2027: old and new total (water + sewage), the same before and after the date.
    const from = "2027-01-01";
    const rows = T.water.cities.filter((c) => c.next && c.next.from === from).map((c) => ({ c, a: c.hh[0] + c.hh[1], b: c.next.hh[0] + c.next.hh[1] }))
      .sort((x, y) => (y.b - y.a) - (x.b - x.a));
    return `<div class="panel table-panel scroll"><table class="data" id="changes-table">
<tr><th>${tr("Місто", "Город")}</th><th>${tr("До 31 грудня", "До 31 декабря")}</th><th>${tr("З 1 січня 2027", "С 1 января 2027")}</th><th>${tr("Різниця", "Разница")}</th></tr>
${rows.map(({ c, a, b }) => `<tr><td><a href="${calc}#city=${c.id}&who=hh&month=2027-01">${esc(tr(c.name, CITY_RU[c.id] || c.name))}</a></td><td>${n2f(a)}</td><td><strong>${n2f(b)}</strong></td><td>+${n2f(Math.round(b * 100) / 100 - Math.round(a * 100) / 100)} (+${Math.round((b - a) / a * 100)}%)</td></tr>`).join("\n")}
</table></div>`;
  }
  if (key === "water-sources") {
    // Folded: 20+ city decisions were ~1 400 px of links on a phone (audit 2026-12-10). Still in the HTML for Google.
    return `<details class="more-inline sources-more"><summary>${tr("Вода: рішення по кожному місту", "Вода: решения по каждому городу")} (${T.water.cities.length})</summary><ul class="sources">${T.water.cities.map((c) => { const t = waterAt(c, today); return `<li>${esc(tr(c.name, CITY_RU[c.id] || c.name))}: <a href="${esc(t.actUrl || c.url)}" rel="noopener">${esc(t.act || c.act)}</a>${c.live ? tr(" (відкриті дані КМДА на data.gov.ua, оновлюються автоматично)", " (открытые данные КГГА на data.gov.ua, обновляются автоматически)") : ""}${t.next ? `; ${tr("з", "с")} ${fmtDate(t.next.from)}: ${t.next.url ? `<a href="${esc(t.next.url)}" rel="noopener">${esc(t.next.act)}</a>` : ukName(esc(t.next.act))}` : ""}</li>`; }).join("")}</ul></details>`;
  }
  if (key === "hot" || key === "hot-sources") {
    // Household hot water by city (frozen by the moratorium); the same data fills the utilities calculator.
    const H = T.hotWater, cities = T.water.cities.filter((c) => H.cities[c.id]);
    if (key === "hot-sources") return cities.map((c) => { const h = H.cities[c.id]; return `<li>${tr("Гаряча вода", "Горячая вода")}, ${esc(tr(c.name, CITY_RU[c.id] || c.name))} (${ukName(esc(h.op))}): <a href="${esc(h.url)}" rel="noopener">${ukName(esc(h.act))}</a></li>`; }).join("\n");
    const rows = cities.map((c) => {
      const h = H.cities[c.id];
      const note = h.note ? `<br><small>${esc(tr(h.note, h.noteRu || h.note))}</small>` : "";
      return `<tr><td><a href="${calc}#city=${c.id}&who=hh&wh=3">${esc(tr(c.name, CITY_RU[c.id] || c.name))}</a><br><small>${ukName(esc(h.op))}</small></td><td><strong>${n2(h.price)}</strong>${note}</td><td>${h.noDryer ? n2(h.noDryer) : tr("так само", "так же")}</td><td>${n2(Math.round(h.price * 3 * 100) / 100)}</td></tr>`;
    });
    return `<div class="panel table-panel scroll"><table class="data sticky" id="hot-table">
<tr><th>${tr("Місто", "Город")}</th><th>${tr("Ціна за 1 м³", "Цена за 1 м³")}</th><th>${tr("Без рушнико&shy;сушильника", "Без полотенце&shy;сушителя")}</th><th>${tr("За 3 м³", "За 3 м³")}</th></tr>
${rows.join("\n")}
</table></div>`;
  }
  if (key === "dam") {
    const d = T.power.dam;
    if (!d) return tr("немає даних", "нет данных");
    return tr(`у середньому ${n2f(d.avg30 / 1000)} грн/кВт·год без ПДВ за 30 днів до ${fmtDateLong(d.last.date)} (за ${fmtDateLong(d.last.date)}: ${n2f(d.last.price / 1000)} грн)`,
      `в среднем ${n2f(d.avg30 / 1000)} грн/кВт·ч без НДС за 30 дней до ${fmtDateLong(d.last.date)} (за ${fmtDateLong(d.last.date)}: ${n2f(d.last.price / 1000)} грн)`);
  }
  throw new Error("Unknown tariffs key " + key);
}

function build() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  for (const f of fs.readdirSync(path.join(SRC, "static"))) {
    fs.copyFileSync(path.join(SRC, "static", f), path.join(OUT, f));
  }
  const pages = readPages();
  // Cache-busting: append a content hash to CSS/JS URLs so returning visitors get fresh files.
  const ver = (f) => crypto.createHash("md5").update(fs.readFileSync(path.join(SRC, "static", f))).digest("hex").slice(0, 8);
  const V = { css: ver("style.css"), js: ver("calc.js"), site: ver("site.js") };
  const T = loadTariffs();
  if (T) {
    const js = "window.TARIFFS=" + JSON.stringify(T) + ";\n";
    fs.writeFileSync(path.join(OUT, "tariffs.js"), js);
    V.tar = crypto.createHash("md5").update(js).digest("hex").slice(0, 8);
  }
  const RATES = loadRates();
  if (RATES) {
    const js = "window.RATES=" + JSON.stringify(RATES) + ";\n";
    fs.writeFileSync(path.join(OUT, "rates.js"), js);
    V.rates = crypto.createHash("md5").update(js).digest("hex").slice(0, 8);
  }
  const urls = [];
  const ruPages = readPages(path.join(SRC, "ru", "pages"));
  const ruSlugs = new Set(ruPages.map((p) => p.slug));
  const ukSlugs = new Set(pages.map((p) => p.slug));
  for (const [lang, list] of [["uk", pages], ["ru", ruPages]]) {
    S = L[lang];
    for (const p of list) buildPage(p, list, lang, lang === "uk" ? ruSlugs : ukSlugs);
  }
  S = L.uk;
  function buildPage(p, pages, lang, otherSlugs) {
    // root: this language's home (links between pages); assets: the site root (css, js, fonts, data).
    const depth = (lang === "ru" ? 1 : 0) + (p.slug ? 1 : 0);
    const root = p.slug ? "../" : "./";
    const assets = depth ? "../".repeat(depth) : "./";
    const url = site.baseUrl + "/" + S.dir + (p.slug ? p.slug + "/" : "");
    // meta.draft: page is built (for preview by link) but noindex, not in sitemap, home list or related links.
    if (!p.meta.draft) urls.push({ url, updated: p.meta.updated });
    // The same page in the other language: hreflang links in <head> and the UA | RU switch in the header.
    const has = otherSlugs.has(p.slug);
    const ukUrl = site.baseUrl + "/" + (p.slug ? p.slug + "/" : ""), ruUrl = site.baseUrl + "/ru/" + (p.slug ? p.slug + "/" : "");
    const alternates = has && !p.meta.draft ? `<link rel="alternate" hreflang="uk" href="${ukUrl}">\n<link rel="alternate" hreflang="ru" href="${ruUrl}">\n<link rel="alternate" hreflang="x-default" href="${ukUrl}">` : "";
    const ukHref = lang === "uk" ? null : assets + (p.slug ? p.slug + "/" : "");
    const ruHref = lang === "ru" ? null : assets + "ru/" + (p.slug ? p.slug + "/" : "");
    const otherHref = lang === "uk" ? (has ? ruHref : assets + "ru/") : (has ? ukHref : assets);
    const sw = (code, label, l, href) => href === null
      ? `<span class="lang-cur" aria-current="true" lang="${l}">${code}</span>`
      : `<a class="lang-alt" href="${href}" hreflang="${l}" lang="${l}" title="${label}">${code}</a>`;
    const langswitch = `<span class="lang-switch" role="group" aria-label="${S.switchAria}">${sw("UA", "Українською", "uk", lang === "uk" ? null : otherHref)}${sw("RU", "На русском", "ru", lang === "ru" ? null : otherHref)}</span>`;
    const extras = {};
    const pbody = p.body.replace(/<!--extra:(\w+)-->([\s\S]*?)<!--\/extra-->/g, (m, k, h) => { extras[k] = h; return ""; });
    let body = pbody.replace("{{calc_list}}", () => calcList(cards(pages), root))
      .replace("{{situations}}", () => situationsHtml(pages, root, extras))
      .replace("{{changes}}", () => changesHtml(pages, root))
      .replace(/\{\{tariffs:([\w-]+)\}\}/g, (m, k) => tariffHtml(T, k, root))
      .replace(/\{\{rates:(\w+)\}\}/g, (m, k) => ratesHtml(RATES, k));
    body = foldSections(body);
    if (p.meta.updated && p.slug) body += pageMeta(p);
    body += "\n" + faqHtml(p.meta.faq);
    if (p.meta.card) body += relatedHtml(p, pages, root);
    // Trust byline under H1 (Stanford web credibility: show it was reviewed recently, make it easy to verify).
    if (p.slug && p.meta.updated) {
      const src = /id="yak-rakhuiemo"/.test(body) ? "#yak-rakhuiemo" : /id="dzherela"/.test(body) ? "#dzherela" : "#perevirka";
      body = body.replace("</h1>", `</h1>\n<p class="byline">${S.checked} <time datetime="${p.meta.updated}">${fmtDateLong(p.meta.updated)}</time> · <a href="${src}">${S.how}</a></p>`);
    }
    // Return hooks under the result: next steps, and for numbers that change by law (taxes, tariffs) an honest
    // "we'll tell you when to recalculate" via the Telegram channel (the MoneySavingExpert / Wise-alerts idea).
    let nx = nextHtml(p, pages, root);
    if (["money", "home"].includes(p.meta.task) && p.meta.card) nx += `<p class="tg-alert">${S.tg}</p>`;
    if (nx && body.includes("</aside>")) body = body.replace("</aside>", nx + "\n</aside>");
    const task = p.meta.task && TASKS[p.meta.task];
    const j = task && JOURNEYS[p.meta.task];
    const step = j ? j.steps.indexOf(p.slug) : -1;
    const crumbs = p.slug ? `<nav class="crumbs" aria-label="${S.here}"><a href="../">${S.calcs}</a> › ${task ? `<a href="../#${task.id}">${esc(task.name)}</a>${step >= 0 ? ` <span class="step">${S.step(step + 1, j.steps.length)}</span>` : ""}` : esc(toolName(p))}</nav>` : "";
    const scripts = (p.meta.scripts || []).map((s) => `<script src="${assets}${s}?v=${s === "tariffs.js" ? V.tar : s === "rates.js" ? V.rates : V.js}"></script>`).join("\n");
    const html = fillLayout({ lang, root, assets, title: p.meta.title, description: p.meta.description, canonical: url,
      jsonld: jsonld(p, url), crumbs, menu: menuHtml(pages, root), tool: p.slug ? toolName(p) : "", alternates, langswitch })
      .replace("{{content}}", () => scripts + "\n" + body);
    const dest = path.join(OUT, S.dir, p.slug, "index.html");
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    // Social card: the Russian page uses the Ukrainian page's card when it has none of its own.
    const ogSlug = p.slug;
    let out = tableRegions(html.replaceAll("{{og_image}}", ogImage({ ...p, slug: ogSlug }, url, dest)));
    // Calculated numbers (LCD answers, home teasers) are examples, not prices: keep them out of Google snippets
    // (owner 2026-12-11: Google showed «3250,00 грн» under the credit page as if it were a product price).
    out = out.replace(/<(div|aside|section) class="([^"]*\blcd\b[^"]*)"/g, '<$1 class="$2" data-nosnippet').replaceAll('<span class="ex">', '<span class="ex" data-nosnippet>');
    // Calculator pages: the phone answer strip (filled by calc.js) is in the HTML from the start, so the page does
    // not jump down when the script runs after the first paint (Lighthouse CLS 0.06 on a slow connection).
    if (body.includes('class="calc-layout"')) out = out.replace("</header>", `</header>\n<div class="bar" hidden data-nosnippet role="region" aria-label="${S.bar}"><div><small></small><b></b></div><button type="button">${S.barBtn}</button></div>`);
    if (p.meta.draft) out = out.replace("</head>", '<meta name="robots" content="noindex, nofollow">\n</head>');
    fs.writeFileSync(dest, out);
  }
  // Shared layout filling (pages, 404, offline). Text in the layout comes from L.<lang> ({{t:key}}).
  function fillLayout(o) {
    const prev = S; S = L[o.lang];
    const html = layout
      .replaceAll("{{lang}}", S.lang).replaceAll("{{locale}}", S.locale)
      .replace(/\{\{t:(\w+)\}\}/g, (m, k) => S[k])
      .replace("\n{{alternates}}", o.alternates ? "\n" + o.alternates : "")
      .replaceAll("{{langswitch}}", o.langswitch || "")
      .replaceAll("{{title}}", esc(o.title))
      .replaceAll("{{description}}", esc(o.description))
      .replaceAll("{{canonical}}", o.canonical || "")
      .replaceAll("{{jsonld}}", o.jsonld || "")
      .replaceAll("{{breadcrumbs}}", o.crumbs || "")
      .replace("{{menu}}", () => o.menu)
      .replaceAll("{{tool}}", esc(o.tool || ""))
      .replaceAll("{{root}}", o.root)
      .replaceAll("{{assets}}", o.assets)
      .replaceAll("{{base}}", site.baseUrl)
      .replace(`href="${o.assets}style.css"`, `href="${o.assets}style.css?v=${V.css}"`)
      .replace(`src="${o.assets}site.js"`, `src="${o.assets}site.js?v=${V.site}"`);
    S = prev;
    return html;
  }
  // 404 for any missing address: GitHub Pages serves docs/404.html with status 404 at whatever path was asked,
  // so links here are absolute ("/"). Same finder and situation tiles as the home page, nothing else.
  const notFound = `<h1>Такої сторінки немає</h1>
<p class="lead">Можливо, змінилася адреса або в посиланні помилка. Усі калькулятори на місці, знайдіть потрібний тут.</p>
<form class="finder" role="search" onsubmit="return false">
  <label for="home-q">Що потрібно порахувати?</label>
  <div class="row"><span class="eq-key" aria-hidden="true">=</span><input id="home-q" type="search" placeholder="що рахуємо?" autocomplete="off"></div>
</form>
<p class="home-empty" id="home-empty" hidden>Такого калькулятора ще немає. <a href="mailto:rahuy.com.ua@gmail.com">Напишіть, що порахувати</a>, і ми його зробимо.</p>
<div id="situations">
${situationsHtml(pages, "/", {})}
</div>`;
  fs.writeFileSync(path.join(OUT, "404.html"), fillLayout({ lang: "uk", root: "/", assets: "/", title: "Сторінку не знайдено · Рахуй",
    description: "Такої сторінки немає. Усі калькулятори Рахуй: світло, гроші й податки, комуналка.",
    menu: menuHtml(pages, "/"), langswitch: `<span class="lang-switch" role="group" aria-label="${L.uk.switchAria}"><span class="lang-cur" aria-current="true">UA</span><a class="lang-alt" href="/ru/" hreflang="ru" lang="ru">RU</a></span>` })
    .replace(/<link rel="canonical"[^>]*>\n/, "").replace(/<meta property="og:url"[^>]*>\n/, "")
    .replaceAll("{{og_image}}", site.baseUrl + "/og.png")
    .replace("</head>", '<meta name="robots" content="noindex">\n</head>')
    .replace("{{content}}", () => notFound));
  // Offline page: shown by the service worker when there is no internet and the page asked for was never opened here.
  const light = pages.filter((p) => p.meta.task === "light" && !p.meta.draft && p.meta.card)
    .sort((a, b) => JOURNEYS.light.steps.indexOf(a.slug) - JOURNEYS.light.steps.indexOf(b.slug));
  const offline = `<h1>Немає інтернету</h1>
<p class="lead">Цю сторінку ще не відкривали на цьому пристрої, тому вона не збережена. Калькулятори для відключень світла працюють і без інтернету:</p>
<ol class="tiles journey">${light.map((p, i) => `<li><a class="tile" href="/${p.slug}/"><span class="n">${i + 1}</span><b>${esc(toolName(p))}</b><span class="tx">${esc(p.meta.card.text)}</span></a></li>`).join("")}</ol>`;
  fs.writeFileSync(path.join(OUT, "offline.html"), fillLayout({ lang: "uk", root: "/", assets: "/", title: "Немає інтернету · Рахуй",
    description: "Без інтернету працюють калькулятори для відключень світла.", menu: menuHtml(pages, "/") })
    .replace(/<link rel="canonical"[^>]*>\n/, "").replace(/<meta property="og:url"[^>]*>\n/, "")
    .replaceAll("{{og_image}}", site.baseUrl + "/og.png")
    .replace("</head>", '<meta name="robots" content="noindex">\n</head>')
    .replace("{{content}}", () => offline));
  // Service worker (src/sw.js template): precaches the outage calculators and the files they need, so they open
  // without internet after the first visit to any page. The cache name changes only when those files change.
  const ruLight = light.filter((p) => ruSlugs.has(p.slug));
  const pre = ["/", ...light.map((p) => `/${p.slug}/`), ...(ruLight.length ? ["/ru/", ...ruLight.map((p) => `/ru/${p.slug}/`)] : []), "/offline.html", `/style.css?v=${V.css}`, `/calc.js?v=${V.js}`, `/site.js?v=${V.site}`,
    "/favicon.svg", ...fs.readdirSync(path.join(SRC, "static")).filter((f) => f.endsWith(".woff2")).map((f) => "/" + f)];
  const swSrc = fs.readFileSync(path.join(SRC, "sw.js"), "utf8");
  const swVer = crypto.createHash("md5").update(swSrc + JSON.stringify(pre)).digest("hex").slice(0, 10);
  fs.writeFileSync(path.join(OUT, "sw.js"), swSrc.replace("__VERSION__", swVer).replace("__PRECACHE__", JSON.stringify(pre)));
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) =>
    `  <url><loc>${u.url}</loc>${u.updated ? `<lastmod>${u.updated}</lastmod>` : ""}</url>`).join("\n")}\n</urlset>\n`;
  fs.writeFileSync(path.join(OUT, "sitemap.xml"), sitemap);
  // Design prototypes (src/redesign → docs/redesign): copied as is, kept out of search.
  const RD = path.join(SRC, "redesign");
  if (fs.existsSync(RD)) fs.cpSync(RD, path.join(OUT, "redesign"), { recursive: true });
  fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /redesign/\nSitemap: ${site.baseUrl}/sitemap.xml\n`);
  fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
  if (site.domain) fs.writeFileSync(path.join(OUT, "CNAME"), site.domain + "\n");
  console.log(`Built ${pages.length} pages + ${ruPages.length} Russian -> ${path.relative(ROOT, OUT) || OUT}/`);
}

build();
