// Shared helpers for calculators
window.R = {
  // Russian version of the site (/ru/…): <html lang="ru">. R.t(uk, ru) picks the text for the page language.
  ru: document.documentElement.lang === "ru",
  t(uk, ru) { return R.ru ? ru : uk; },
  // Digits from other keyboards/layouts (fullwidth, Arabic-Indic) and typographic minus → plain ASCII.
  ascii(s) {
    return String(s).replace(/[\uff10-\uff19]/g, (d) => d.charCodeAt(0) - 0xff10).replace(/[\u0660-\u0669]/g, (d) => d.charCodeAt(0) - 0x660)
      .replace(/[\u06f0-\u06f9]/g, (d) => d.charCodeAt(0) - 0x6f0).replace(/[\u2212\u2012\u2013\ufe63\uff0d]/g, "-").replace(/\uff0c/g, ",").replace(/\uff0e/g, ".");
  },
  // A field's number as the calculation uses it: kept within the field's min/max (the field itself shows what is
  // wrong, see R.check), whole numbers where step="1". Empty or not a number → 0.
  // Number fields are type="text" + inputmode (the phone shows a number keypad): type="number" throws away "12,5"
  // typed with a comma in some browsers and lets anything through on others. So parsing and limits are ours:
  // spaces and NBSP between thousands are fine, comma or dot as the decimal mark; min / max / step="1" attributes.
  isNum(el) { return !!el && el.tagName === "INPUT" && /^(decimal|numeric)$/.test(el.getAttribute("inputmode") || ""); },
  parse(raw) {
    const t = R.ascii(raw).trim().replace(/[\s\u00a0\u202f]/g, "").replace(",", ".");
    return /^-?(\d+\.?\d*|\.\d+)$/.test(t) ? parseFloat(t) : NaN;
  },
  // A field's number as the calculation uses it: kept within the field's min/max (the field itself says what is
  // wrong, see R.check), whole where step="1". Empty or not a number → 0.
  num(id) {
    const el = document.getElementById(id);
    let v = R.parse(el.value);
    const min = el.getAttribute("min"), max = el.getAttribute("max");
    // left empty where 0 is not allowed (efficiency, voltage…): count with the default rather than with nonsense
    if (el.value.trim() === "" && +min > 0 && el.defaultValue !== "") v = R.parse(el.defaultValue);
    if (!Number.isFinite(v)) return 0;
    if (min !== null && min !== "" && v < +min) v = +min;
    if (max !== null && max !== "" && v > +max) v = +max;
    if (el.getAttribute("step") === "1") v = Math.round(v);
    return v;
  },
  // Inline validation. While typing only "not a number" and "too big" show at once; "too small", "whole number" and
  // "empty" show when the person leaves the field (no red while they type "1" on the way to "150"). The calculation
  // goes on with the nearest allowed value, and the message says which one.
  check(el, leaving) {
    if (!R.isNum(el)) return true;
    const raw = el.value.trim(), v = R.parse(raw);
    const min = el.getAttribute("min"), max = el.getAttribute("max");
    const unit = (el.closest(".unit")?.querySelector("span")?.textContent || "").trim();
    const f = (x) => R.fmt(+x, Number.isInteger(+x) ? 0 : 2) + (!unit || unit === "×" ? "" : unit === "%" ? "%" : " " + unit);
    const n = (x) => R.fmt(+x, Number.isInteger(+x) ? 0 : 2);
    let now = "", later = "";
    const noMinus = R.t("Тут не може бути мінуса", "Здесь не может быть минуса");
    if (raw !== "" && !Number.isFinite(v)) now = /^-/.test(R.ascii(raw)) ? noMinus : R.t("Тут потрібне число, наприклад 12,5", "Здесь нужно число, например 12,5");
    else if (raw === "") { if (+min > 0 && el.defaultValue !== "") later = R.t(`Порожньо, рахуємо з ${n(R.parse(el.defaultValue))}`, `Пусто, считаем с ${n(R.parse(el.defaultValue))}`); }
    else if (max && v > +max) now = R.t(`Не більше ${f(max)}, рахуємо з ${n(max)}`, `Не больше ${f(max)}, считаем с ${n(max)}`);
    else if (min && v < +min) later = +min === 0 ? noMinus : R.t(`Не менше ${f(min)}, рахуємо з ${n(min)}`, `Не меньше ${f(min)}, считаем с ${n(min)}`);
    else if (el.getAttribute("step") === "1" && !Number.isInteger(v)) later = R.t(`Тут ціле число, рахуємо з ${Math.round(v)}`, `Здесь целое число, считаем с ${Math.round(v)}`);
    // a message the page set itself (a check across fields, e.g. meter readings) stays until the page clears it
    if (!(now || later) && R._err(el)?.dataset.page) return true;
    if (now || leaving) R.mark(el, now || later);
    else if (!later) R.mark(el, "");
    return !(now || later);
  },
  _err(el) { return document.getElementById("err-" + el.id); },
  // msg "" clears. page = true: a page-level message (R.check leaves it alone).
  mark(el, msg, page) {
    let box = R._err(el);
    if (!msg) {
      if (box) box.remove();
      el.removeAttribute("aria-invalid");
      return;
    }
    if (!box) {
      box = document.createElement("div");
      box.className = "err";
      box.id = "err-" + el.id;
      box.setAttribute("role", "alert");
      // In a grid row of several fields (devices, meter readings) the message goes at the end of the row, full
      // width, so the row keeps its columns; elsewhere right under the field's wrapper (unit / stepper).
      const row = el.closest(".load-row, .reads");
      if (row) row.append(box); else (el.closest(".unit, .stepper") || el).after(box);
      el.setAttribute("aria-describedby", [el.getAttribute("aria-describedby"), box.id].filter(Boolean).join(" "));
    }
    box.textContent = msg;
    if (page) box.dataset.page = "1"; else delete box.dataset.page;
    el.setAttribute("aria-invalid", "true");
  },
  radio(name) {
    const el = document.querySelector(`input[name="${name}"]:checked`);
    return el ? el.value : null;
  },
  fmt(n, digits = 0) {
    return Number(n).toLocaleString("uk-UA", { minimumFractionDigits: digits, maximumFractionDigits: digits });
  },
  money(n) { return R.fmt(Math.round(n * 100) / 100, 2) + " грн"; },
  // Number words: R.plural(n, "день", "дні", "днів") — pages pass the forms of their own language.
  plural(n, one, few, many) {
    const a = Math.abs(n) % 100, b = a % 10;
    if (a > 10 && a < 20) return many;
    if (b > 1 && b < 5) return few;
    if (b === 1) return one;
    return many;
  },
  hours(h) {
    if (!Number.isFinite(h) || h <= 0) return "—";
    const total = Math.round(h * 60);
    const H = Math.floor(total / 60), M = total % 60;
    const h_ = R.t("год", "ч"), m_ = R.t("хв", "мин");
    if (H === 0) return `${M} ${m_}`;
    return M ? `${H} ${h_} ${M} ${m_}` : `${H} ${h_}`;
  },

  // Form state <-> URL hash, so a shared link reopens the same calculation.
  // Includes inputs placed outside the <form> with form="calc" (e.g. a block next to the result).
  fields(form) { return [...form.elements].filter((el) => /^(INPUT|SELECT)$/.test(el.tagName) && (el.id || (el.type === "radio" && el.name))); },
  save(form) {
    const p = new URLSearchParams();
    for (const el of R.fields(form)) {
      if (el.type === "radio") { if (el.checked) p.set(el.name, el.value); }
      else if (el.type === "checkbox") p.set(el.id, el.checked ? "1" : "0");
      else p.set(el.id, el.value);
    }
    history.replaceState(null, "", "#" + p.toString());
  },
  restore(form) {
    if (location.hash.length < 2) return;
    const p = new URLSearchParams(location.hash.slice(1));
    for (const el of R.fields(form)) {
      if (el.type === "radio") { if (p.get(el.name) === el.value) el.checked = true; }
      else if (el.type === "checkbox") { if (p.has(el.id)) el.checked = p.get(el.id) === "1"; }
      else if (p.has(el.id)) el.value = p.get(el.id);
    }
  },

  // Long device lists (battery, inverter): only the devices in use are shown, the rest wait behind one button that
  // names them (audit 2026-12-10: 10–12 rows = 30–36 tap targets before the answer on a phone). A row never vanishes
  // while the person edits it: rows are hidden only by collapse() (page load, a preset, a table case) or by the
  // button. Every row stays in the form, so shared links, the PDF report and the hand-off keep working.
  // rows = R.devices(box, names); call rows.show() inside calc() and rows.collapse() after R.bind / presets.
  devices(box, names) {
    const rows = [...box.querySelectorAll(".load-row:not(.load-head)")];
    const on = (i) => R.num("q" + i) > 0;
    const low = (n) => (/^[A-Za-z]/.test(n) || /[A-ZА-ЯІЇЄҐ]/.test(n.split(" ")[0].slice(1)) ? n : n[0].toLowerCase() + n.slice(1)); // keep brands and Latin names (Starlink, Wi-Fi)
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "rows-more"; btn.setAttribute("aria-controls", box.id);
    box.after(btn);
    let open = false;
    const paint = () => {
      const off = names.filter((n, i) => rows[i].hidden);
      btn.hidden = !open && !off.length;
      btn.textContent = open ? R.t("Сховати техніку, якої немає", "Скрыть технику, которой нет") : `${R.t("Ще техніка", "Ещё техника")}: ${off.map(low).join(", ")}`;
      btn.setAttribute("aria-expanded", String(open));
    };
    btn.addEventListener("click", () => {
      open = !open;
      rows.forEach((r, i) => { r.hidden = !open && !on(i); });
      paint();
    });
    return {
      show() { rows.forEach((r, i) => { if (on(i)) r.hidden = false; }); paint(); },
      collapse() { if (!open) rows.forEach((r, i) => { r.hidden = !on(i); }); paint(); },
    };
  },

  // Info tips: <button type="button" class="tip" data-tip="text" aria-label="Що це">i</button>.
  // Hover or keyboard focus shows the text; a tap toggles it (phones have no hover). One shared box, clamped to the screen.
  tips() {
    if (R._tips) return;
    R._tips = true;
    const box = document.createElement("div");
    box.id = "tipbox"; box.setAttribute("role", "tooltip"); box.hidden = true;
    document.body.appendChild(box);
    let cur = null, pinned = false;
    const show = (b) => {
      if (cur && cur !== b) cur.setAttribute("aria-expanded", "false");
      cur = b; b.setAttribute("aria-expanded", "true"); b.setAttribute("aria-describedby", "tipbox");
      box.textContent = b.dataset.tip; box.hidden = false;
      const r = b.getBoundingClientRect(), w = box.offsetWidth, h = box.offsetHeight;
      let x = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), window.innerWidth - w - 8);
      let y = r.bottom + 8;
      if (y + h > window.innerHeight - 8) y = Math.max(8, r.top - h - 8);
      box.style.left = x + "px"; box.style.top = y + "px";
    };
    const hide = () => {
      if (cur) { cur.setAttribute("aria-expanded", "false"); cur.removeAttribute("aria-describedby"); }
      cur = null; pinned = false; box.hidden = true;
    };
    const tipOf = (e) => e.target.closest && e.target.closest(".tip[data-tip]");
    const hover = matchMedia("(hover: hover)").matches;
    if (hover) {
      document.addEventListener("mouseover", (e) => { const b = tipOf(e); if (b && !pinned) show(b); });
      document.addEventListener("mouseout", (e) => { const b = tipOf(e); if (b && b === cur && !pinned) hide(); });
    }
    document.addEventListener("focusin", (e) => { const b = tipOf(e); if (b) show(b); });
    document.addEventListener("focusout", (e) => { if (tipOf(e) && !pinned) hide(); });
    document.addEventListener("click", (e) => {
      const b = tipOf(e);
      if (b) { e.preventDefault(); if (cur === b && pinned) hide(); else { show(b); pinned = true; } return; }
      if (!box.contains(e.target)) hide();
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") hide(); });
    window.addEventListener("scroll", () => { if (cur) hide(); }, { passive: true });
  },

  bind(form, fn) {
    R.restore(form);
    // A "change" event that follows typing (it fires when the field loses focus) repeats the last "input" event.
    // Skipping it matters: re-rendering the what-if/compare buttons at that moment would swallow the tap that
    // moved the focus (the tapped button gets replaced between press and release).
    const state = () => R.fields(form).map((el) => (el.type === "radio" || el.type === "checkbox") ? +el.checked : el.value).join("|");
    let last = null;
    const run = (e) => {
      const st = state();
      if (e && e.type === "change" && st === last) return;
      last = st; R.touched = true; fn(); R.save(form);
    };
    form.addEventListener("input", run);
    form.addEventListener("change", run);
    // inline validation for every number field, including ones outside the form (form="calc") and added later
    const scope = form.closest("main") || document;
    scope.addEventListener("input", (e) => { if (R.isNum(e.target)) R.check(e.target, false); });
    scope.addEventListener("focusout", (e) => { if (R.isNum(e.target)) R.check(e.target, true); });
    // Desktop keyboards can type anything into a text field (a phone shows the number keypad). Letters and other
    // symbols are stopped at the key with a short message; digits from other layouts are turned into plain ones.
    // A paste keeps only the number («12 500 грн» → «12 500»).
    const allowed = (el) => (+el.getAttribute("min") < 0 ? /^[0-9.,\s\u00a0\u202f-]*$/ : /^[0-9.,\s\u00a0\u202f]*$/);
    const put = (el, text) => {
      const a = el.selectionStart ?? el.value.length, b = el.selectionEnd ?? el.value.length;
      const room = (el.maxLength > 0 ? el.maxLength : 15) - (el.value.length - (b - a));
      el.setRangeText(text.slice(0, Math.max(0, room)), a, b, "end");
      el.dispatchEvent(new Event("input", { bubbles: true }));
    };
    scope.addEventListener("beforeinput", (e) => {
      const el = e.target;
      if (!R.isNum(el) || e.inputType !== "insertText" || !e.data) return;
      const d = R.ascii(e.data);
      if (!allowed(el).test(d)) { e.preventDefault(); R.mark(el, R.t("Тут лише цифри, кома або крапка", "Здесь только цифры, запятая или точка")); return; }
      if (d !== e.data) { e.preventDefault(); put(el, d); }
    });
    scope.addEventListener("paste", (e) => {
      const el = e.target;
      if (!R.isNum(el)) return;
      const raw = (e.clipboardData || window.clipboardData)?.getData("text") || "";
      // exactly one number in the text («Зарплата: 30 000 грн»); two numbers or none → paste as is, the field says what is wrong
      const nums = R.ascii(raw).match(/\d[\d\s\u00a0\u202f]*(?:[.,]\d+)*/g) || [];
      if (nums.length !== 1) return;
      const d = nums[0].replace(/\s+/g, " ").trim();
      if (d === raw) return;
      e.preventDefault();
      put(el, d);
    });
    R.fields(form).filter((el) => !form.contains(el)).forEach((el) => { el.addEventListener("input", run); el.addEventListener("change", run); });
    // nobody types more than 15 characters into a number field (an absurd paste is cut, not calculated)
    scope.querySelectorAll("input[inputmode]").forEach((el) => { if (R.isNum(el) && el.maxLength < 1) el.maxLength = 15; });
    // a shared link may carry values out of range: show it right away
    R.fields(form).forEach((el) => { if (R.isNum(el) && el.value !== el.defaultValue) R.check(el, true); });
    fn();
    last = state();
    R.enhance(form);
    R.tips();
    // "Ви рахували": remember the latest result of this calculator once the person has changed something
    // (or opened a shared link), so the home page and the menu can bring them back to it.
    let t;
    const remember = () => { clearTimeout(t); t = setTimeout(R.remember, 900); };
    form.addEventListener("input", remember);
    form.addEventListener("change", remember);
    form.addEventListener("click", (e) => { if (e.target.closest("button")) remember(); });
    if (location.hash.length > 1) R.remember();
  },

  // Year rates (window.RATES, built from src/data/rates.json): the year asked for in the hidden field #id (a shared
  // link or the "in 2027" switch), otherwise the current year once its budget law is in force, otherwise the latest
  // year in force. Without id: the default year.
  rates(id) {
    const all = window.RATES || {};
    const asked = id ? +(document.getElementById(id)?.value || 0) : 0;
    if (all[asked]) return all[asked];
    const now = new Date().getFullYear();
    return Object.values(all).filter((r) => r.inForce && r.year <= now).sort((a, b) => b.year - a.year)[0] || Object.values(all)[0];
  },
  // The other year worth offering next to the shown one: back to the default year; from the default year, the next
  // one once its law is in force, otherwise the previous one (e.g. 2026 figures for declarations in early 2027).
  otherYear(shown) {
    const all = window.RATES || {}, def = R.rates();
    if (shown.year !== def.year) return def;
    const next = all[def.year + 1];
    return next && next.inForce ? next : all[def.year - 1] || null;
  },

  // Print report (see enhance): inputs as label → value rows, grouped by the form's sections.
  report(form, result) {
    const txt = (el) => { if (!el) return ""; const c = el.cloneNode(true); c.querySelectorAll(".tip, button, .hint").forEach((x) => x.remove()); return c.textContent.replace(/\s+/g, " ").trim(); };
    const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const closed = [...form.querySelectorAll("details:not([open])")];
    closed.forEach((d) => { d.open = true; });           // folded settings count too; opened only to read them
    const shown = (el) => !!el.offsetParent || el.getClientRects().length > 0;
    const rows = [];
    let group = null;
    const add = (el, label, value) => {
      const g = txt(el.closest("fieldset")?.querySelector("legend"));
      if (g && g !== group) { group = g; rows.push(`<p class="pr-g">${esc(g)}</p>`); }
      rows.push(`<p class="pr-r"><span>${esc(label)}</span><b>${esc(value)}</b></p>`);
    };
    form.querySelectorAll(".seg, .load-row, input, select").forEach((el) => {
      if (el.matches(".seg")) {
        const on = el.querySelector("input:checked");
        if (on && shown(el)) add(el, txt(el.closest(".field")?.querySelector(".flabel")) || el.getAttribute("aria-label") || txt(el.closest("fieldset")?.querySelector("legend")), txt(on.closest("label")));
        return;
      }
      if (el.matches(".load-row")) {
        // a page may say itself how a row was counted (data-rep, e.g. «80 Вт × 4 год на добу»); "" = not in use
        if (el.dataset.rep !== undefined) { if (el.dataset.rep) add(el, txt(el.querySelector(".name")), el.dataset.rep); return; }
        const [w, q] = [...el.querySelectorAll("input")];
        const n = q ? R.num(q.id) : 0;
        if (w && n > 0) add(el, txt(el.querySelector(".name")) || w.getAttribute("aria-label"), `${n} × ${R.fmt(R.num(w.id), Number.isInteger(R.num(w.id)) ? 0 : 1)} ${txt(w.closest(".unit")?.querySelector("span"))}`.trim());
        return;
      }
      if (el.closest(".seg, .load-row, .reads") || el.type === "hidden" || el.type === "radio" || !shown(el)) return;
      const lab = txt(form.querySelector(`label[for="${el.id}"]`)) || el.getAttribute("aria-label") || "";
      if (el.type === "checkbox") { if (el.checked && lab) add(el, lab, R.t("так", "да")); return; }
      if (el.tagName === "SELECT") { add(el, lab, txt(el.selectedOptions[0])); return; }
      if (el.value.trim() === "" || !lab) return;
      // optional add-ons left at 0 (other devices, extra bills) say nothing; a 0% rate does
      if (R.isNum(el) && R.num(el.id) === 0 && /^(extra|o\d|wh|have)$/.test(el.id)) return;
      const unit = txt(el.closest(".unit")?.querySelector("span"));
      add(el, lab, (R.isNum(el) ? R.fmt(R.num(el.id), 2).replace(/,00$/, "") : el.value) + (unit && unit !== "×" ? " " + unit : unit));
    });
    closed.forEach((d) => { d.open = false; });
    // short link: only what differs from the page's defaults (the rest restores by itself)
    const p = new URLSearchParams();
    R.fields(form).forEach((el) => {
      if (el.type === "radio") { if (el.checked && !el.defaultChecked) p.set(el.name, el.value); }
      else if (el.type === "checkbox") { if (el.checked !== el.defaultChecked) p.set(el.id, el.checked ? "1" : "0"); }
      else if (el.value !== el.defaultValue && !(el.tagName === "SELECT" && el.selectedIndex === [...el.options].findIndex((o) => o.defaultSelected))) p.set(el.id, el.value);
    });
    const link = location.origin + location.pathname + (p.toString() ? "#" + p.toString() : "");
    const res = result.cloneNode(true);
    res.querySelectorAll(".tip, button").forEach((x) => x.remove());
    const extra = [document.getElementById("r-note"), document.querySelector(".whatif.next")]
      .filter((x) => x && !x.hidden && x.textContent.trim()).map((x) => { const c = x.cloneNode(true); c.querySelectorAll("button, .ics").forEach((y) => y.remove()); c.removeAttribute("id"); return c.outerHTML; }).join("");
    const checked = document.querySelector(".byline time")?.textContent;
    return `<p class="pr-meta">${R.t("Розрахунок на", "Расчёт на")} rahuy.com.ua, ${new Date().toLocaleDateString(R.t("uk-UA", "ru-RU"), { day: "numeric", month: "long", year: "numeric" }).replace(/ (р|г)\.$/, "")}` +
      (checked ? `. ${R.t("Ставки й формули перевірено", "Ставки и формулы проверены")} ${esc(checked)}` : "") + `.</p>` + res.outerHTML + extra +
      (rows.length ? `<h2>${R.t("Що враховано", "Что учтено")}</h2><div class="pr-in">${rows.join("")}</div>` : "") +
      `<p class="pr-link">${R.t("Відкрити й змінити розрахунок:", "Открыть и изменить расчёт:")}<br><a href="${esc(link)}">${esc(link)}</a><br>` +
      R.t("Розрахунок довідковий і не є фінансовою, юридичною чи податковою консультацією. Важливі цифри перевіряйте в першоджерелах.",
        "Расчёт справочный и не является финансовой, юридической или налоговой консультацией. Важные цифры проверяйте в первоисточниках.") + `</p>`;
  },

  // Outage journey hand-off (inverter ⇄ battery): the step links under the result carry this page's equipment in
  // the hash, so the other calculator opens with the same devices instead of its own defaults. hash "" = plain link.
  handoff(slug, hash) {
    document.querySelectorAll(`.nextsteps a[href*="${slug}/"]`).forEach((a) => {
      a.href = a.getAttribute("href").split("#")[0] + (hash ? "#" + hash : "");
    });
  },
  // What a hand-off link brought (its hash has from=…); null when the page was opened directly. Pages show a short
  // note about the carried devices until the person changes something (R.touched).
  arrival: (() => { const p = new URLSearchParams(location.hash.slice(1)); return p.get("from") ? p : null; })(),

  // Waterfall diagram for "how it's calculated": from the whole down to what is left. Bars are scaled to the largest
  // row; a loss row starts where it is cut from (x), so the eye follows what disappears at each step.
  // rows = [{ l: label, v: value, x: start (default 0), t: value as text, k: "all" | "loss" | "left" }]
  chain(id, rows, note) {
    const box = document.getElementById(id);
    if (!box) return;
    const max = Math.max(1e-9, ...rows.map((r) => (r.x || 0) + r.v));
    const pc = (v) => Math.max(0, Math.min(100, v / max * 100)).toFixed(2) + "%";
    box.innerHTML = `<ol class="chain">${rows.map((r) => `<li class="${r.k || "all"}"><span>${r.l}</span><b>${r.t}</b>` +
      `<i aria-hidden="true"><s style="margin-left:${pc(r.x || 0)};width:${pc(Math.max(r.v, max / 400))}"></s></i></li>`).join("")}</ol>` +
      (note ? `<p class="chain-note">${note}</p>` : "");
  },

  // Breakdown bar: where the money goes (as on NerdWallet), with a text legend so it never relies on colour alone.
  // parts = [{ l: "label", v: number }]; shares are of their sum. Hidden when there is nothing sensible to show.
  split(id, parts) {
    const box = document.getElementById(id);
    if (!box) return;
    const items = parts.filter((p) => p.v > 0.004);
    const total = items.reduce((sum, p) => sum + p.v, 0);
    if (items.length < 2 || !(total > 0)) { box.hidden = true; return; }
    const pct = (v) => v / total * 100;
    const f = (v) => { const x = pct(v); return R.fmt(x, x < 10 ? 1 : 0) + "%"; };
    box.hidden = false;
    box.innerHTML = `<div class="split-bar" role="img" aria-label="${items.map((p) => `${p.l} ${f(p.v)}`).join(", ")}">${items.map((p, i) => `<span class="s${i}" style="width:${pct(p.v)}%"></span>`).join("")}</div>` +
      `<ul class="split-legend">${items.map((p, i) => `<li><i class="s${i}" aria-hidden="true"></i>${p.l} <b>${f(p.v)}</b></li>`).join("")}</ul>`;
  },

  remember() {
    const result = document.querySelector(".result"), big = result?.querySelector(".big");
    const tool = document.body.dataset.tool;
    if (!big || !tool || !/\d/.test(big.textContent)) return;
    try {
      const KEY = "rahuy-recent";
      const list = JSON.parse(localStorage.getItem(KEY) || "[]").filter((r) => r.path !== location.pathname);
      list.unshift({ path: location.pathname, hash: location.hash, tool, t: Date.now(),
        label: (result.querySelector(".label")?.textContent || "").trim().slice(0, 60), value: big.textContent.trim().slice(0, 40) });
      localStorage.setItem(KEY, JSON.stringify(list.slice(0, 6)));
    } catch (e) { /* storage off: nothing to remember */ }
  },

  // Share button + compact answer strip on phones.
  enhance(form = document.querySelector("form#calc")) {
    const result = document.querySelector(".result");
    if (!result || result.dataset.enhanced) return;
    result.dataset.enhanced = "1";
    const big = result.querySelector(".big");
    const label = result.querySelector(".label");

    // Two equal actions under the answer, one row: share the link, or save/print it (the browser's print dialog
    // has "Save as PDF" on phones and computers). Printing keeps only the form, the answer and a note with the link.
    const acts = document.createElement("div");
    acts.className = "result-actions";
    acts.innerHTML = `<button type="button" class="share">${R.t("Поділитися", "Поделиться")}</button><button type="button" class="share">${R.t("Зберегти PDF", "Сохранить PDF")}</button>`;
    const [btn, pdf] = acts.querySelectorAll("button");
    btn.addEventListener("click", async () => {
      const title = document.querySelector("h1")?.textContent.trim() || document.title;
      const text = `${label ? label.textContent.trim() + ": " : ""}${big.textContent.trim()}`;
      if (navigator.share) {
        try { await navigator.share({ title, text, url: location.href }); } catch (e) { /* cancelled */ }
        return;
      }
      try {
        await navigator.clipboard.writeText(location.href);
        btn.textContent = R.t("Скопійовано", "Скопировано");
        setTimeout(() => { btn.textContent = R.t("Поділитися", "Поделиться"); }, 2200);
      } catch (e) { prompt(R.t("Скопіюйте посилання:", "Скопируйте ссылку:"), location.href); }
    });
    // «Зберегти PDF»: a one-page report instead of a printout of the screen. Answer first, then what was entered
    // (only devices that are on, chosen options, numbers with units), then a short link that reopens the case.
    const report = document.createElement("section");
    report.className = "print-report";
    (document.querySelector(".byline") || document.querySelector("h1") || result).after(report);
    const fill = () => { report.innerHTML = R.report(form, result); };
    window.addEventListener("beforeprint", fill);
    pdf.addEventListener("click", () => { fill(); window.print(); });
    result.after(acts);

    const tools = document.createElement("div");
    tools.className = "result-tools";
    const subject = encodeURIComponent(R.t("Помилка в калькуляторі: ", "Ошибка в калькуляторе: ") + (document.querySelector("h1")?.textContent.trim() || ""));
    tools.innerHTML = `<button type="button" class="linkish">${R.t("Почати заново", "Начать заново")}</button>` +
      `<a href="mailto:rahuy.com.ua@gmail.com?subject=${subject}">${R.t("Бачите помилку? Напишіть нам", "Видите ошибку? Напишите нам")}</a>`;
    tools.querySelector("button").addEventListener("click", () => {
      history.replaceState(null, "", location.pathname);
      location.reload();
    });
    acts.after(tools);
    tools.querySelector("a").addEventListener("click", (e) => {
      e.currentTarget.href = e.currentTarget.href.split("&body=")[0] + "&body=" + encodeURIComponent(R.t("Сторінка: ", "Страница: ") + location.href + "\n\n");
    });

    // In the page flow right under the header and sticky: at the top of the page it sits below the logo and menu
    // (never covering them), and when scrolling it stays pinned to the top edge. build.mjs already puts an empty
    // strip into the HTML of calculator pages, so its place is held from the first paint (no layout shift when this
    // script runs late on a slow connection); the fallback creates it.
    let bar = document.querySelector("body > .bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "bar"; bar.hidden = true;
      bar.setAttribute("role", "region"); bar.setAttribute("aria-label", R.t("Коротка відповідь", "Краткий ответ"));
      bar.innerHTML = `<div><small></small><b></b></div><button type="button">${R.t("Деталі", "Подробнее")}</button>`;
      const header = document.querySelector("header.top");
      if (header) header.after(bar); else document.body.prepend(bar);
    }
    const sync = () => {
      bar.querySelector("b").textContent = big.textContent;
      bar.querySelector("small").textContent = label ? label.textContent : "";
    };
    sync();
    new MutationObserver(sync).observe(big, { childList: true, characterData: true, subtree: true });
    bar.querySelector("button").addEventListener("click", () => result.scrollIntoView({ behavior: "smooth", block: "center" }));
    // A compact strip pinned to the TOP of the screen while the full result is still below it, so the answer is
    // visible from the first second and while typing (the phone keyboard covers the bottom half). Hidden once the
    // result card is on screen or scrolled past.
    const place = () => {
      const r = result.getBoundingClientRect();
      bar.hidden = !(r.top > window.innerHeight - 40);
    };
    place();
    window.addEventListener("scroll", place, { passive: true });
    window.addEventListener("resize", place);
  },
};
