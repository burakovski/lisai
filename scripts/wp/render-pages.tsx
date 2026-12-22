/**
 * Render Next page components → HTML snippets for WordPress (post content).
 * Run via export-content.mjs
 */
process.env.LISAY_WP_EXPORT = "1";

import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as cheerio from "cheerio";
import { renderToStaticMarkup } from "react-dom/server";
import type { ComponentType } from "react";
import ConsentPage from "../../src/app/consent/page.tsx";
import CookiesPage from "../../src/app/cookies/page.tsx";
import DeliveryPage from "../../src/app/delivery/page.tsx";
import OfferPage from "../../src/app/offer/page.tsx";
import PrivacyPage from "../../src/app/privacy/page.tsx";
import ReturnsPage from "../../src/app/returns/page.tsx";

const root = dirname(fileURLToPath(import.meta.url));

type PageSpec = {
  slug: string;
  title: string;
  Component: ComponentType;
};

const reactPages: PageSpec[] = [
  {
    slug: "privacy",
    title: "Политика в отношении обработки персональных данных",
    Component: PrivacyPage,
  },
  { slug: "offer", title: "Публичная оферта", Component: OfferPage },
  { slug: "returns", title: "Возврат и обмен", Component: ReturnsPage },
  {
    slug: "cookies",
    title: "Положение о cookie",
    Component: CookiesPage,
  },
  {
    slug: "consent",
    title: "Согласие на обработку персональных данных",
    Component: ConsentPage,
  },
  { slug: "delivery", title: "Доставка и оплата", Component: DeliveryPage },
];

function extractExportHtml(markup: string): string {
  const $ = cheerio.load(markup);
  const node = $("[data-lisay-wp-export]").first();
  if (!node.length) {
    throw new Error("Missing [data-lisay-wp-export] in rendered page");
  }
  let html = node.html() ?? "";
  html = html
    .replace(/href="\/catalog\//g, 'href="/product/')
    .replace(/href="\/cart"/g, 'href="/cart/"')
    .replace(/href="\/contacts"/g, 'href="/contacts/"')
    .replace(/href="\/offer"/g, 'href="/offer/"')
    .replace(/href="\/delivery"/g, 'href="/delivery/"')
    .replace(/href="\/shop"/g, 'href="/shop/"');
  return html.trim();
}

export function buildPagesSeed(): {
  generatedAt: string;
  pages: Array<{ slug: string; title: string; content: string }>;
} {
  const pages = reactPages.map(({ slug, title, Component }) => {
    const markup = renderToStaticMarkup(<Component />);
    return { slug, title, content: extractExportHtml(markup) };
  });

  return { generatedAt: new Date().toISOString(), pages };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const seed = buildPagesSeed();
  writeFileSync(
    join(root, "pages-seed.json"),
    `${JSON.stringify(seed, null, 2)}\n`,
    "utf8",
  );
  console.log(`Wrote ${seed.pages.length} pages to pages-seed.json`);
}