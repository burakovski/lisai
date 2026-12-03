import type { Metadata } from "next";
import { AnimatedSmoke } from "@/components/animated-smoke";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Контакты",
  description: "Связаться с Лисай Маргаритой: сессии, сотрудничество, продукты и заказы.",
};

function mailto(subject: string, body: string) {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const cards: {
  title: string;
  text: string;
  cta: { label: string; href: string };
}[] = [
  {
    title: "Личные сессии",
    text: "Индивидуальная работа, личные вопросы и возможность глубже познакомиться с собой.",
    cta: {
      label: "Записаться",
      href: mailto(
        "Запись на личную сессию",
        [
          "Здравствуйте, Маргарита!",
          "",
          "Хочу записаться на личную сессию.",
          "",
          "Имя:",
          "Город / часовой пояс:",
          "Предпочтительные даты и время:",
          "Коротко о запросе:",
        ].join("\n"),
      ),
    },
  },
  {
    title: "Общение и сотрудничество",
    text: "Приглашения на мероприятия, интервью, выступления, совместные проекты и другие предложения.",
    cta: {
      label: "Связаться",
      href: mailto(
        "Предложение о сотрудничестве",
        [
          "Здравствуйте, Маргарита!",
          "",
          "Пишу по поводу сотрудничества / мероприятия / интервью.",
          "",
          "Имя и роль:",
          "Организация / проект:",
          "Формат и даты:",
          "Кратко о предложении:",
        ].join("\n"),
      ),
    },
  },
  {
    title: "Продукты и заказы",
    text: "Вопросы об авторских продуктах Маргариты, заказах, доставке и приобретении.",
    cta: {
      label: "Написать",
      href: mailto(
        "Вопрос о продуктах и заказе",
        [
          "Здравствуйте, Маргарита!",
          "",
          "У меня вопрос по продуктам / заказу / доставке.",
          "",
          "Имя:",
          "Номер заказа (если есть):",
          "Вопрос:",
        ].join("\n"),
      ),
    },
  },
];

export default function ContactsPage() {
  return (
    <section
      className="relative flex min-h-[100svh] items-center overflow-hidden text-white"
      style={{
        background:
          "radial-gradient(ellipse 70% 48% at 50% 92%, #EACFD6 0%, #C99A9E 36%, #A77479 72%)",
      }}
    >
      {/* Smoke clipped below the title — cards zone only */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[25%] z-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,#000_18%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,#000_18%)]"
        aria-hidden
      >
        <AnimatedSmoke
          tone="rose"
          sideBias={1}
          focusX={0.5}
          focusY={0.42}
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
          className="z-0 scale-[1.15]"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_55%_40%_at_50%_95%,rgba(234,207,214,0.35),transparent_55%)]" />

      <div className="relative z-[1] mx-auto w-full max-w-[1680px] px-5 pb-20 pt-28 md:px-10 md:pb-24 md:pt-32 lg:px-14">
        <h1 className="type-title text-center text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05] text-white">
          Связаться с Маргаритой
        </h1>

        <div className="relative z-[2] mt-12 grid grid-cols-1 gap-4 md:mt-16 md:grid-cols-[repeat(auto-fit,minmax(min(100%,24rem),1fr))] md:gap-5 lg:gap-6">
          {cards.map((card) => (
            <article
              key={card.title}
              className="relative flex min-h-[280px] flex-col border border-white/20 bg-[#A77479] p-7 md:min-h-[340px] md:p-8 lg:p-10"
            >
              <h2 className="type-title text-balance text-[clamp(1.75rem,3vw,2.35rem)] text-white">
                {card.title}
              </h2>
              <p className="type-body-caps mt-7 max-w-[22rem] flex-1 text-white/55">
                {card.text}
              </p>
              <a
                href={card.cta.href}
                className="ripple-rect ripple-rect--outline-paper type-nav mt-8 inline-flex w-full items-center justify-center border border-white bg-white px-6 py-3.5 text-[color:var(--ink)] sm:w-auto"
              >
                <span className="relative z-[1] whitespace-nowrap">
                  {card.cta.label}
                </span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
