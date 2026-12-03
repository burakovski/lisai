/** Demo catalog → maps to WooCommerce products in prod (see docs/PROJECT_SPEC.md). */

export type Product = {
  slug: string;
  title: string;
  /** Optional catalog-card title; falls back to `title`. */
  listTitle?: string;
  short: string;
  description: string;
  price: number;
  currency: "BYN" | "USD";
  duration: string;
  format: string;
  category: "session" | "practice" | "gift" | "goods" | "oracle";
  featured?: boolean;
  /** Woo: virtual product (no shipping). */
  virtual: boolean;
  /** Woo: downloadable file after payment. */
  downloadable?: boolean;
  /** Needs Belpost (or other) shipping zone. */
  needsShipping: boolean;
  /** Hint for Woo shipping method / class. */
  shippingHint?: "belpost" | "digital" | "none";
  kit?: string[];
  /** Catalog card image in /public. */
  image?: string;
  /** Product page gallery images. */
  gallery?: string[];
  /** Structured product facts for the detail page. */
  specs?: Array<{ label: string; text: string }>;
};

export const products: Product[] = [
  {
    slug: "orakul-lyubvi",
    title: "Оракул. Истории, что уже написаны.",
    short: "Авторская колода из 54 карт с проводником по оракулу",
    description:
      "В комплекте — проводник по оракулу: как использовать карты и описание каждой карты. Карты направляют внимание к тишине в сердце и к выбору Любви — без предсказаний как приговора.",
    price: 120,
    currency: "BYN",
    duration: "—",
    format: "Физический комплект",
    category: "oracle",
    featured: true,
    virtual: false,
    needsShipping: true,
    shippingHint: "belpost",
    kit: ["Колода карт", "Проводник по оракулу", "Упаковка"],
    image: "/products/orakul/01-lisay.avif",
    gallery: [
      "/products/orakul/01-lisay.avif",
      "/products/orakul/09-lisay.avif",
      "/products/orakul/08-lisay.avif",
      "/products/orakul/07-lisay.avif",
      "/products/orakul/12-cover.avif",
      "/products/orakul/02.avif",
      "/products/orakul/03.avif",
      "/products/orakul/04.avif",
      "/products/orakul/05.avif",
      "/products/orakul/06-oborot.avif",
      "/products/orakul/10-image8.avif",
      "/products/orakul/11-image9.avif",
    ],
    specs: [
      {
        label: "Колода карт",
        text: "В набор входит колода из 54 карт размером 120 × 80 мм. Карты изготовлены из плотной бумаги (350 г/м²) и покрыты глянцевой ламинацией для дополнительной защиты и приятной гладкой поверхности.",
      },
      {
        label: "Проводник по оракулу",
        text: "Печатное руководство, которое поможет познакомиться с колодой и разобраться, как с ней работать. Содержит 80 листов с чёрно-белой печатью. Размер: 130 × 200 мм (А5). Плотность бумаги: 80 г/м². Мягкая обложка с глянцевой ламинацией. Страницы собраны в прошитый книжный блок.",
      },
      {
        label: "Упаковка",
        text: "Комплект упакован в индивидуальную коробку.",
      },
    ],
  },
  {
    slug: "lichnaya-sessiya",
    title: "Личная сессия",
    short: "Индивидуальная встреча для возвращения к состоянию любви.",
    description:
      "Глубокая личная работа: мягко снимаем умственный шум и помогаем ощутить источник любви. Подходит предпринимателям и всем, кто ищет настоящесть без сложных систем и обещаний «чуда».",
    price: 180,
    currency: "BYN",
    duration: "60–90 минут",
    format: "Онлайн / лично",
    category: "session",
    featured: true,
    virtual: true,
    needsShipping: false,
    shippingHint: "none",
  },
  {
    slug: "vozvrashchenie-k-istochniku",
    title: "Возвращение к источнику",
    short: "Серия встреч для устойчивого состояния любви в повседневности.",
    description:
      "Курс из нескольких сессий: практика присутствия, работа с телом и вниманием, поддержка между встречами. Для тех, кто готов идти глубже и закрепить результат.",
    price: 480,
    currency: "BYN",
    duration: "4 встречи",
    format: "Онлайн",
    category: "practice",
    featured: true,
    virtual: true,
    needsShipping: false,
    shippingHint: "none",
  },
  {
    slug: "ekspress-konsultatsiya",
    title: "Экспресс-консультация",
    short: "Короткий разговор, чтобы прояснить текущий запрос.",
    description:
      "Компактный формат: один ясный вопрос, честный взгляд и понятные следующие шаги. Удобно, если нужно быстро сориентироваться.",
    price: 70,
    currency: "BYN",
    duration: "25 минут",
    format: "Онлайн",
    category: "session",
    virtual: true,
    needsShipping: false,
    shippingHint: "none",
  },
  {
    slug: "podarochnyy-sertifikat",
    title: "Оракул. Истории, что еще предстоят",
    short: "Авторская колода из 54 карт с проводником по оракулу",
    description:
      "В комплекте — проводник по оракулу: как использовать карты и описание каждой карты. Карты направляют внимание к тишине в сердце и к выбору Любви — без предсказаний как приговора.",
    price: 120,
    currency: "BYN",
    duration: "—",
    format: "Физический комплект",
    category: "oracle",
    virtual: false,
    needsShipping: true,
    shippingHint: "belpost",
    kit: ["Колода карт", "Проводник по оракулу", "Упаковка"],
    image: "/products/orakul/01-lisay.avif",
    gallery: [
      "/products/orakul/01-lisay.avif",
      "/products/orakul/09-lisay.avif",
      "/products/orakul/08-lisay.avif",
      "/products/orakul/07-lisay.avif",
      "/products/orakul/12-cover.avif",
      "/products/orakul/02.avif",
      "/products/orakul/03.avif",
      "/products/orakul/04.avif",
      "/products/orakul/05.avif",
      "/products/orakul/06-oborot.avif",
      "/products/orakul/10-image8.avif",
      "/products/orakul/11-image9.avif",
    ],
    specs: [
      {
        label: "Колода карт",
        text: "В набор входит колода из 54 карт размером 120 × 80 мм. Карты изготовлены из плотной бумаги (350 г/м²) и покрыты глянцевой ламинацией для дополнительной защиты и приятной гладкой поверхности.",
      },
      {
        label: "Проводник по оракулу",
        text: "Печатное руководство, которое поможет познакомиться с колодой и разобраться, как с ней работать. Содержит 80 листов с чёрно-белой печатью. Размер: 130 × 200 мм (А5). Плотность бумаги: 80 г/м². Мягкая обложка с глянцевой ламинацией. Страницы собраны в прошитый книжный блок.",
      },
      {
        label: "Упаковка",
        text: "Комплект упакован в индивидуальную коробку.",
      },
    ],
  },
  {
    slug: "pechatnyy-sertifikat",
    title: "Истории",
    short: "Авторская колода из 54 карт с проводником по оракулу",
    description:
      "В комплекте — проводник по оракулу: как использовать карты и описание каждой карты. Карты направляют внимание к тишине в сердце и к выбору Любви — без предсказаний как приговора.",
    price: 120,
    currency: "BYN",
    duration: "—",
    format: "Физический комплект",
    category: "oracle",
    virtual: false,
    needsShipping: true,
    shippingHint: "belpost",
    kit: ["Колода карт", "Проводник по оракулу", "Упаковка"],
    image: "/products/orakul/01-lisay.avif",
    gallery: [
      "/products/orakul/01-lisay.avif",
      "/products/orakul/09-lisay.avif",
      "/products/orakul/08-lisay.avif",
      "/products/orakul/07-lisay.avif",
      "/products/orakul/12-cover.avif",
      "/products/orakul/02.avif",
      "/products/orakul/03.avif",
      "/products/orakul/04.avif",
      "/products/orakul/05.avif",
      "/products/orakul/06-oborot.avif",
      "/products/orakul/10-image8.avif",
      "/products/orakul/11-image9.avif",
    ],
    specs: [
      {
        label: "Колода карт",
        text: "В набор входит колода из 54 карт размером 120 × 80 мм. Карты изготовлены из плотной бумаги (350 г/м²) и покрыты глянцевой ламинацией для дополнительной защиты и приятной гладкой поверхности.",
      },
      {
        label: "Проводник по оракулу",
        text: "Печатное руководство, которое поможет познакомиться с колодой и разобраться, как с ней работать. Содержит 80 листов с чёрно-белой печатью. Размер: 130 × 200 мм (А5). Плотность бумаги: 80 г/м². Мягкая обложка с глянцевой ламинацией. Страницы собраны в прошитый книжный блок.",
      },
      {
        label: "Упаковка",
        text: "Комплект упакован в индивидуальную коробку.",
      },
    ],
  },
  {
    slug: "gruppovaya-praktika",
    title: "Групповая практика",
    short: "Общее пространство тишины и мягкого присутствия.",
    description:
      "Небольшой круг: дыхание, внимание к телу, возвращение к источнику в безопасной атмосфере. Без давления и сложных техник.",
    price: 45,
    currency: "BYN",
    duration: "75 минут",
    format: "Онлайн",
    category: "practice",
    virtual: true,
    needsShipping: false,
    shippingHint: "none",
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(price: number, currency: Product["currency"]) {
  if (price <= 0) return "Цена уточняется";
  if (currency === "BYN") {
    return `${new Intl.NumberFormat("ru-BY", {
      maximumFractionDigits: 0,
    }).format(price)} BYN`;
  }
  return new Intl.NumberFormat("ru-BY", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}
