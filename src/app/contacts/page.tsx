import type { Metadata } from "next";
import Link from "next/link";
import { AnimatedSmoke } from "@/components/animated-smoke";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Контакты",
  description: "Связаться с Лисай Маргаритой: сессии, сотрудничество, продукты и заказы.",
};

const cards: {
  title: string;
  text: string;
  cta: { label: string; href: string; external?: boolean };
}[] = [
  {
    title: "Личные сессии",
    text: "Индивидуальная работа, личные вопросы и возможность глубже познакомиться с собой.",
    cta: { label: "Записаться на сессию →", href: "/catalog/lichnaya-sessiya" },
  },
  {
    title: "Общение и сотрудничество",
    text: "Приглашения на мероприятия, интервью, выступления, совместные проекты и другие предложения.",
    cta: {
      label: "Связаться с Маргаритой →",
      href: `mailto:${site.email}`,
    },
  },
  {
    title: "Продукты и заказы",
    text: "Вопросы об авторских продуктах Маргариты, заказах, доставке и приобретении.",
    cta: { label: "Задать вопрос →", href: site.whatsapp, external: true },
  },
];

export default function ContactsPage() {
  return (
    <section
      className="relative flex min-h-[100svh] items-center overflow-hidden text-white"
      style={{
        background:
          "radial-gradient(ellipse 80% 65% at 50% 45%, #EACFD6 0%, #C99A9E 42%, #A77479 100%)",
      }}
    >
      <AnimatedSmoke
        tone="rose"
        sideBias={0}
        interactive
        scrollLinked
        smokeDensity={1.15}
        smokeScale={1.33}
        smokeTurbulence={0.5}
        smokeOpacity={1.55}
        smokeSpeed={0.7}
        cursorSensitivity={1}
        minCursorSpeed={0.4}
        maxCursorSpeed={2.6}
        impulseStrength={1}
        inertia={0.94}
        decay={0.968}
        influenceRadius={0.4}
        expansion={1.1}
        className="z-0 scale-[1.05]"
      />
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(234,207,214,0.35),transparent_55%)]" />

      <div className="relative z-[1] mx-auto w-full max-w-[1680px] px-5 pb-20 pt-28 md:px-10 md:pb-24 md:pt-32 lg:px-14">
        <h1 className="type-title text-center text-[clamp(2.5rem,6vw,4.5rem)] text-white">
          Связаться с Маргаритой
        </h1>

        <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3 md:gap-5 lg:gap-6">
          {cards.map((card) => (
            <article
              key={card.title}
              className="relative flex min-h-[280px] flex-col border border-white/20 bg-[#A77479]/55 p-7 backdrop-blur-[2px] md:min-h-[340px] md:p-8 lg:p-10"
            >
              <h2 className="type-title text-[clamp(1.5rem,2.2vw,2rem)] text-white">
                {card.title}
              </h2>
              <p className="mt-5 flex-1 text-[0.95rem] leading-relaxed text-white/70 md:text-[1.05rem]">
                {card.text}
              </p>
              {card.cta.external ? (
                <a
                  href={card.cta.href}
                  target="_blank"
                  rel="noreferrer"
                  className="ripple-rect ripple-rect--outline-paper type-nav mt-8 inline-flex w-full items-center justify-center border border-white bg-white px-6 py-3.5 text-[color:var(--ink)] sm:w-auto"
                >
                  <span className="relative z-[1] whitespace-nowrap">
                    {card.cta.label}
                  </span>
                </a>
              ) : (
                <Link
                  href={card.cta.href}
                  className="ripple-rect ripple-rect--outline-paper type-nav mt-8 inline-flex w-full items-center justify-center border border-white bg-white px-6 py-3.5 text-[color:var(--ink)] sm:w-auto"
                >
                  <span className="relative z-[1] whitespace-nowrap">
                    {card.cta.label}
                  </span>
                </Link>
              )}
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-[0.95rem] text-white/55 md:mt-12">
          {site.phoneDisplay}
          {" · "}
          <a
            href={`mailto:${site.email}`}
            className="underline-offset-2 transition hover:text-white hover:underline"
          >
            {site.email}
          </a>
        </p>
      </div>
    </section>
  );
}
