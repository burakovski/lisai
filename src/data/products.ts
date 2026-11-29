/** Demo catalog → maps to WooCommerce products in prod (see docs/PROJECT_SPEC.md). */

export type Product = {
  slug: string;
  title: string;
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
};

export const products: Product[] = [
  {
    slug: "orakul-lyubvi",
    title: "Оракул любви",
    short: "Авторская колода из 54 карт и книга формата А5.",
    description:
      "Физический комплект: колода из 54 карт и книга-инструкция формата А5. Карты направляют внимание к тишине в сердце и к выбору Любви — без предсказаний как приговора.",
    price: 0,
    currency: "BYN",
    duration: "—",
    format: "Физический комплект",
    category: "oracle",
    featured: true,
    virtual: false,
    needsShipping: true,
    shippingHint: "belpost",
    kit: ["Колода из 54 карт", "Книга формата А5 с инструкцией"],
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
    title: "Подарочный сертификат",
    short: "Электронный сертификат на личную сессию для близкого человека.",
    description:
      "PDF-сертификат с персональным посланием. После оплаты файл приходит на e-mail (Woo downloadable). Можно выбрать номинал под услугу из каталога.",
    price: 180,
    currency: "BYN",
    duration: "—",
    format: "Электронно",
    category: "gift",
    virtual: true,
    downloadable: true,
    needsShipping: false,
    shippingHint: "digital",
  },
  {
    slug: "pechatnyy-sertifikat",
    title: "Печатный сертификат",
    short: "Бумажный сертификат в конверте — доставка Белпочтой по Беларуси.",
    description:
      "Физический подарок: печатный сертификат на сессию. В заказе Woo выбирается доставка «Белпочта», адрес — в оформлении. Трек-номер появится после передачи отправления.",
    price: 200,
    currency: "BYN",
    duration: "—",
    format: "Почта РБ",
    category: "goods",
    virtual: false,
    needsShipping: true,
    shippingHint: "belpost",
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
  return new Intl.NumberFormat("ru-BY", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}
