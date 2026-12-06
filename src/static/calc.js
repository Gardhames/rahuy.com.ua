// Shared helpers for calculators
window.R = {
  num(id) {
    const v = parseFloat(String(document.getElementById(id).value).replace(",", "."));
    return Number.isFinite(v) ? v : 0;
  },
  radio(name) {
    const el = document.querySelector(`input[name="${name}"]:checked`);
    return el ? el.value : null;
  },
  fmt(n, digits = 0) {
    return Number(n).toLocaleString("uk-UA", { minimumFractionDigits: digits, maximumFractionDigits: digits });
  },
  money(n) { return R.fmt(Math.round(n * 100) / 100, 2) + " грн"; },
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
    if (H === 0) return `${M} хв`;
    return M ? `${H} год ${M} хв` : `${H} год`;
  },
  bind(root, fn) {
    root.addEventListener("input", fn);
    root.addEventListener("change", fn);
    fn();
  },
};
