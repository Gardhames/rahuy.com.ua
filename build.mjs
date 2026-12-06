// Static site builder: src/pages/*.html -> docs/<slug>/index.html
// Each page starts with <!--meta {json} --> . No dependencies.
import fs from "node:fs";
import path from "node:path";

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

function calcList(pages) {
  const items = pages.filter((p) => p.meta.card).sort((a, b) => (a.meta.order ?? 99) - (b.meta.order ?? 99));
  return `<ul class="calc-list">\n${items.map((p) =>
    `  <li><a href="./${p.slug}/"><strong>${esc(p.meta.card.title)}</strong><span>${esc(p.meta.card.text)}</span></a></li>`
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

function faqHtml(faq) {
  if (!faq?.length) return "";
  return `<section class="faq"><h2>Часті питання</h2>\n${faq.map((x) =>
    `<details><summary>${esc(x.q)}</summary><p>${esc(x.a)}</p></details>`).join("\n")}\n</section>`;
}

function build() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  for (const f of fs.readdirSync(path.join(SRC, "static"))) {
    fs.copyFileSync(path.join(SRC, "static", f), path.join(OUT, f));
  }
  const pages = readPages();
  const urls = [];
  for (const p of pages) {
    const root = p.slug ? "../" : "./";
    const url = site.baseUrl + "/" + (p.slug ? p.slug + "/" : "");
    urls.push({ url, updated: p.meta.updated });
    let body = p.body.replace("{{calc_list}}", calcList(pages));
    if (p.meta.updated) body += `\n<p class="updated">Оновлено: ${esc(p.meta.updated)}</p>`;
    body += "\n" + faqHtml(p.meta.faq);
    const crumbs = p.slug ? `<nav class="crumbs"><a href="../">Калькулятори</a> › ${esc(p.meta.card?.title || p.meta.title)}</nav>` : "";
    const scripts = (p.meta.scripts || []).map((s) => `<script src="${root}${s}"></script>`).join("\n");
    const html = layout
      .replaceAll("{{title}}", esc(p.meta.title))
      .replaceAll("{{description}}", esc(p.meta.description))
      .replaceAll("{{canonical}}", url)
      .replaceAll("{{jsonld}}", jsonld(p, url))
      .replaceAll("{{breadcrumbs}}", crumbs)
      .replaceAll("{{root}}", root)
      .replace("{{content}}", () => scripts + "\n" + body);
    const dest = path.join(OUT, p.slug, "index.html");
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, html);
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
