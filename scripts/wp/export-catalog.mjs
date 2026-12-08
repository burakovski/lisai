/**
 * Export src/data/products.ts → scripts/wp/catalog-seed.json for WP B0 seed.
 * Run: npx tsx scripts/wp/export-catalog.mjs
 */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { products } from "../../src/data/products.ts";

const root = dirname(fileURLToPath(import.meta.url));

const items = products.map((p) => ({
  slug: p.slug,
  title: p.title,
  listTitle: p.listTitle ?? null,
  short: p.short,
  description: p.description,
  price: p.price,
  virtual: p.virtual,
  weightKg: p.needsShipping ? (p.category === "oracle" ? 0.5 : 0.2) : 0,
  image: p.image?.replace(/^\//, "") ?? null,
}));

writeFileSync(
  join(root, "catalog-seed.json"),
  `${JSON.stringify({ generatedAt: new Date().toISOString(), items }, null, 2)}\n`,
  "utf8",
);

console.log(`Wrote ${items.length} products to catalog-seed.json`);