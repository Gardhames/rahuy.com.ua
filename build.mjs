// Static site builder: src/pages/*.html -> docs/<slug>/index.html
// Each page starts with <!--meta {json} --> . No dependencies.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const SRC = path.join(ROOT, "src");
const OUT = path.join(ROOT, "docs");
const site = JSON.parse(fs.readFileSync(path.join(ROOT, "site.json"), "utf8"));
const layout = fs.readFileSync(path.join(SRC, "layout.html"), "utf8");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function readPages() {
  const dir = path.join(SRC, "pages");
  return fs.readdirSync(dir).filter((f) => f.endsWith(".html")).map((f) => {
    const raw = fs.readFileSync(path.join(dir, f), "utf8");
    const m = raw.match(/^<!--meta\s*([\s\S]*?)-->\s*/);
    if (!m) throw new Error(`No meta block in ${f}`);
    let meta;
    try { meta = JSON.parse(m[1]); } catch (e) { throw new Error(`Bad meta JSON in ${f}: ${e.message}`); }
    for (const k of ["title", "description"]) if (!meta[k]) throw new Error(`${f}: missing meta.${k}`);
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
  calc: '<rect x="5" y="3" width="14" height="18" rx="2.4"/><path d="M8 7h8M8.5 12h0M12 12h0M15.5 12h0M8.5 16h0M12 16h0M15.5 16h0"/>',
};
const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.calc}</svg>`;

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
      operatingSystem: "Any", inLanguage: "uk",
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
    blocks.push({ "@context": "https://schema.org", "@type": "WebSite", name: "Рахуй", alternateName: "rahuy.com.ua", url: site.baseUrl + "/", inLanguage: "uk" });
    blocks.push({ "@context": "https://schema.org", "@type": "Organization", name: "Рахуй", url: site.baseUrl + "/",
      logo: site.baseUrl + "/logo.png", email: "rahuy.com.ua@gmail.com", sameAs: ["https://t.me/rahuy_calc"] });
  }
  if (p.slug) {
    blocks.push({
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Калькулятори", item: site.baseUrl + "/" },
        { "@type": "ListItem", position: 2, name: p.meta.card?.title || p.meta.title, item: url },
      ],
    });
  }
  return blocks.map((b) => `<script type="application/ld+json">${JSON.stringify(b)}</script>`).join("\n");
}

const fmtDate = (d) => { const [y, m, dd] = d.split("-"); return `${+dd} ${["січ", "лют", "бер", "квіт", "трав", "черв", "лип", "серп", "вер", "жовт", "лист", "груд"][+m - 1]} ${y}`; };

function pageMeta(p) {
  const log = p.meta.changelog || [];
  const list = log.length ? `<details><summary>Що змінилося</summary><ul class="changes">${log.map((c) =>
    `<li><time datetime="${c.date}">${fmtDate(c.date)}</time><span>${esc(c.text)}</span></li>`).join("")}</ul></details>` : "";
  return `\n<div class="page-meta"><p>Перевірено й оновлено ${fmtDate(p.meta.updated)}.</p>${list}</div>`;
}

function changesHtml(pages, root) {
  const all = pages.filter((p) => !p.meta.draft).flatMap((p) => (p.meta.changelog || []).map((c) => ({ ...c, p })))
    .sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  return `<ul class="changes">${all.map((c) => `<li><time datetime="${c.date}">${fmtDate(c.date)}</time><span><a href="${root}${c.p.slug}/">${esc(c.p.meta.card?.title || c.p.meta.title)}</a>: ${esc(c.text)}</span></li>`).join("")}</ul>`;
}

function faqHtml(faq) {
  if (!faq?.length) return "";
  return `<section class="faq"><h2>Часті питання</h2>\n${faq.map((x) =>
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

function build() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  for (const f of fs.readdirSync(path.join(SRC, "static"))) {
    fs.copyFileSync(path.join(SRC, "static", f), path.join(OUT, f));
  }
  const pages = readPages();
  // Cache-busting: append a content hash to CSS/JS URLs so returning visitors get fresh files.
  const ver = (f) => crypto.createHash("md5").update(fs.readFileSync(path.join(SRC, "static", f))).digest("hex").slice(0, 8);
  const V = { css: ver("style.css"), js: ver("calc.js") };
  const urls = [];
  for (const p of pages) {
    const root = p.slug ? "../" : "./";
    const url = site.baseUrl + "/" + (p.slug ? p.slug + "/" : "");
    // meta.draft: page is built (for preview by link) but noindex, not in sitemap, home list or related links.
    if (!p.meta.draft) urls.push({ url, updated: p.meta.updated });
    let body = p.body.replace("{{calc_list}}", () => calcList(cards(pages), root))
      .replace("{{changes}}", () => changesHtml(pages, root));
    if (p.meta.updated && p.slug) body += pageMeta(p);
    body += "\n" + faqHtml(p.meta.faq);
    if (p.meta.card) {
      const others = cards(pages).filter((x) => x.slug !== p.slug);
      if (others.length) body += `\n<section><h2>Інші калькулятори</h2>\n${calcList(others, root)}\n</section>`;
    }
    const crumbs = p.slug ? `<nav class="crumbs"><a href="../">Калькулятори</a> › ${esc(p.meta.card?.title || p.meta.title)}</nav>` : "";
    const scripts = (p.meta.scripts || []).map((s) => `<script src="${root}${s}?v=${V.js}"></script>`).join("\n");
    const html = layout
      .replaceAll("{{title}}", esc(p.meta.title))
      .replaceAll("{{description}}", esc(p.meta.description))
      .replaceAll("{{canonical}}", url)
      .replaceAll("{{jsonld}}", jsonld(p, url))
      .replaceAll("{{breadcrumbs}}", crumbs)
      .replaceAll("{{root}}", root)
      .replaceAll("{{base}}", site.baseUrl)
      .replace(`href="${root}style.css"`, `href="${root}style.css?v=${V.css}"`)
      .replace("{{content}}", () => scripts + "\n" + body);
    const dest = path.join(OUT, p.slug, "index.html");
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    let out = html.replaceAll("{{og_image}}", ogImage(p, url, dest));
    if (p.meta.draft) out = out.replace("</head>", '<meta name="robots" content="noindex, nofollow">\n</head>');
    fs.writeFileSync(dest, out);
  }
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) =>
    `  <url><loc>${u.url}</loc>${u.updated ? `<lastmod>${u.updated}</lastmod>` : ""}</url>`).join("\n")}\n</urlset>\n`;
  fs.writeFileSync(path.join(OUT, "sitemap.xml"), sitemap);
  fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${site.baseUrl}/sitemap.xml\n`);
  fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
  if (site.domain) fs.writeFileSync(path.join(OUT, "CNAME"), site.domain + "\n");
  console.log(`Built ${pages.length} pages -> docs/`);
}

build();
