/**
 * Export Next data → scripts/wp/*-seed.json for WordPress bootstrap.
 * Run: npm run wp:export-content
 */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { products, formatPrice } from "../../src/data/products.ts";
import { posts } from "../../src/data/posts.ts";
const root = dirname(fileURLToPath(import.meta.url));

process.env.LISAY_WP_EXPORT = "1";
const { buildPagesSeed } = await import("./render-pages.tsx");

function buildPricesHtml() {
  const rows = products
    .map((p) => {
      const href = `/product/${p.slug}/`;
      const price = formatPrice(p.price, p.currency);
      return `<div class="lisay-price-row" style="padding:1.5rem 0;border-bottom:1px solid var(--line)">
  <div>
    <p><a href="${href}"><strong>${escapeHtml(p.title)}</strong></a></p>
    <p>${escapeHtml(p.duration)} · ${escapeHtml(p.format)}</p>
  </div>
  <p>${escapeHtml(price)}</p>
</div>`;
    })
    .join("\n");

  return `<p>Стоимость указана в белорусских рублях. Для международных клиентов возможна оплата в другой валюте — уточните при записи.</p>
<div style="border-top:1px solid var(--line);border-bottom:1px solid var(--line);margin-top:2rem">
${rows}
</div>
<p style="margin-top:2rem;font-size:0.875rem">Готовы выбрать? Перейдите в <a href="/shop/">каталог</a> или <a href="/cart/">корзину</a>.</p>`;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const catalogItems = products.map((p) => ({
  slug: p.slug,
  title: p.title,
  listTitle: p.listTitle ?? null,
  short: p.short,
  description: p.description,
  price: p.price,
  virtual: p.virtual,
  downloadable: Boolean(p.downloadable),
  weightKg: p.needsShipping ? (p.category === "oracle" ? 0.5 : 0.2) : 0,
  duration: p.duration,
  format: p.format,
  category: p.category,
  image: p.image?.replace(/^\//, "") ?? null,
  gallery: (p.gallery ?? []).map((src) => src.replace(/^\//, "")),
  specs: p.specs ?? [],
}));

const pagesSeed = buildPagesSeed();
pagesSeed.pages.push({
  slug: "prices",
  title: "Цены",
  content: buildPricesHtml(),
});

writeFileSync(
  join(root, "catalog-seed.json"),
  `${JSON.stringify({ generatedAt: new Date().toISOString(), items: catalogItems }, null, 2)}\n`,
  "utf8",
);

writeFileSync(
  join(root, "pages-seed.json"),
  `${JSON.stringify(pagesSeed, null, 2)}\n`,
  "utf8",
);

const postsSeed = {
  generatedAt: new Date().toISOString(),
  items: posts.map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    date: `${p.date} 10:00:00`,
    body: p.body,
  })),
};

writeFileSync(
  join(root, "posts-seed.json"),
  `${JSON.stringify(postsSeed, null, 2)}\n`,
  "utf8",
);

console.log(
  `Exported ${catalogItems.length} products, ${pagesSeed.pages.length} pages, ${postsSeed.items.length} posts`,
);