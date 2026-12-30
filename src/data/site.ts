import { oracleCatalogHref } from "@/lib/catalog-url";

export const site = {
  name: "Маргарита Лисай",
  tagline: "Возвращение к источнику любви",
  description:
    "Помощь людям ощутить состояние любви и возвращение к источнику — без ума, с настоящей глубиной.",
  ogDescription:
    "«Ты можешь не быть собой, но ты не можешь избежать этого навсегда.»",
  ogImage: "/og.png",
  /** Next.js preview on Vercel — public alias for shares and OG crawlers */
  previewOrigin: "https://lisay-margarita.vercel.app",
  url: "https://marharytalisai.org",
  contactName: "Ирина",
  telegram: "https://t.me/lisai_marharyta",
  instagram: "https://www.instagram.com/marharyta_lisai/",
  regions: "Беларусь, Россия, Европа, Америка",
  email: "hello@marharytalisai.org",
  legal: {
    status: "ИП",
    unp: "591447680",
    address:
      "Гродненская область, г. Волковыск, ул. Горбатова, д. 7, кв. 4",
    registeredBy:
      "Волковысским районным исполнительным комитетом 27 июля 2026 года",
  },
} as const;

export const nav = [
  { href: "/", label: "Главная" },
  { href: oracleCatalogHref, label: "Оракул" },
  { href: "/library", label: "Библиотека смыслов" },
  { href: "/delivery", label: "Доставка" },
  { href: "/contacts", label: "Контакты" },
] as const;
