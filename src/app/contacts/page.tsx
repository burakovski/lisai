import type { Metadata } from "next";
import { AnimatedSmoke } from "@/components/animated-smoke";
import { ContactsCards } from "@/components/contacts-cards";

export const metadata: Metadata = {
  title: "Контакты",
  description: "Связаться с Лисай Маргаритой: сессии, сотрудничество, продукты и заказы.",
};

export default function ContactsPage() {
  return (
    <section
      className="relative flex min-h-[100svh] items-center overflow-hidden text-white"
      style={{
        background:
          "radial-gradient(ellipse 70% 48% at 50% 92%, #EACFD6 0%, #C99A9E 36%, #A77479 72%)",
      }}
    >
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

        <ContactsCards />
      </div>
    </section>
  );
}