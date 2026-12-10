// Site-wide behaviour (every page): the "Калькулятори" menu, type-to-filter lists, and "Ви рахували"
// (recent calculations saved by calc.js in this browser only, never sent anywhere).
(function () {
  const KEY = "rahuy-recent";
  const recent = () => { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } };
  const root = (document.querySelector(".logo")?.getAttribute("href") || "./").replace(/\/?$/, "/");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ago = (t) => {
    const m = Math.round((Date.now() - t) / 60000);
    if (m < 2) return "щойно";
    if (m < 60) return `${m} хв тому`;
    const h = Math.round(m / 60);
    if (h < 24) return `${h} год тому`;
    const d = Math.round(h / 24);
    return d === 1 ? "вчора" : `${d} дн. тому`;
  };
  const recentItems = () => recent().map((r) =>
    `<li><a href="${esc(root + r.path.replace(/^\//, "") + (r.hash || ""))}"><span><b>${esc(r.tool)}</b>${r.label ? `<small>${esc(r.label)}</small>` : ""}<em>${esc(r.value)}</em></span><time>${ago(r.t)}</time></a></li>`).join("");

  // Filter items marked data-s inside groups marked data-group; hide empty groups; show the "nothing found" note.
  function filterer(input, scope, empty) {
    const run = () => {
      const words = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      let any = false;
      scope.querySelectorAll("[data-group]").forEach((g) => {
        let vis = 0;
        g.querySelectorAll("[data-s]").forEach((it) => {
          const ok = words.every((w) => it.dataset.s.includes(w.slice(0, Math.max(3, w.length - 2))));
          it.hidden = !ok; if (ok) vis++;
        });
        g.hidden = !vis; if (vis) any = true;
      });
      if (empty) empty.hidden = any || !words.length;
    };
    input.addEventListener("input", run);
    return run;
  }

  // Header menu
  const menu = document.querySelector("details.menu");
  if (menu) {
    const panel = menu.querySelector(".menu-panel");
    const input = menu.querySelector("input");
    filterer(input, panel, panel.querySelector(".menu-empty"));
    const rec = panel.querySelector(".menu-recent");
    menu.addEventListener("toggle", () => {
      if (!menu.open) return;
      const items = recentItems();
      rec.hidden = !items; rec.querySelector("ul").innerHTML = items;
      if (matchMedia("(hover: hover)").matches) input.focus();
    });
    document.addEventListener("click", (e) => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); } });
  }

  // Home: hero filter + recent calculations
  const hq = document.getElementById("home-q");
  if (hq) {
    const scope = document.getElementById("situations");
    const run = filterer(hq, scope, document.getElementById("home-empty"));
    document.querySelectorAll("[data-find]").forEach((b) => b.addEventListener("click", () => { hq.value = b.dataset.find; run(); scope.scrollIntoView({ behavior: "smooth", block: "start" }); }));
  }
  const hr = document.getElementById("home-recent");
  if (hr) {
    const items = recentItems();
    if (items) {
      hr.hidden = false;
      hr.querySelector("ul").innerHTML = items;
      hr.querySelector("button")?.addEventListener("click", () => { try { localStorage.removeItem(KEY); } catch (e) {} hr.hidden = true; });
    }
  }
})();

// Offline: the service worker saves the outage calculators after the first visit (see src/sw.js).
if ("serviceWorker" in navigator && window.isSecureContext) {
  window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
}

// Folded sections (details.sec, FAQ): a link to something inside opens it. The calculator keeps its own state in
// the address (#amount=…), so section links scroll without touching the address.
{
  const openTo = (id) => {
    const t = id && document.getElementById(id);
    for (let d = t && t.closest("details"); d; d = d.parentElement.closest("details")) d.open = true;
    return t;
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = decodeURIComponent(a.getAttribute("href").slice(1));
    if (!id || /[=&]/.test(id)) return;
    const t = openTo(id);
    if (!t || !t.closest("details")) return;
    e.preventDefault();
    t.scrollIntoView({ block: "start" });
  });
  const h = decodeURIComponent(location.hash.slice(1));
  if (h && !/[=&]/.test(h)) openTo(h)?.scrollIntoView({ block: "start" });
}
