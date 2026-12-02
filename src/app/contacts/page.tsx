import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Контакты",
  description: "Связаться с Лисай Маргаритой: телефон, WhatsApp, Telegram.",
};

export default function ContactsPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-14 md:px-8 md:py-20">
      <p className="type-eyebrow text-[color:var(--muted)]">
        Связь
      </p>
      <h1 className="mt-3 type-title text-[clamp(2.5rem,5vw,3.75rem)] text-[color:var(--ink)]">
        Контакты
      </h1>
      <p className="mt-4 max-w-xl text-[color:var(--ink-soft)]">
        Напишите или позвоните — ответим по записи, оплате и формату встречи.
        Регионы: {site.regions}.
      </p>

      <div className="mt-12 grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <div>
            <p className="type-eyebrow text-[color:var(--muted)]">
              Телефон
            </p>
            <a
              href={`tel:${site.phone}`}
              className="mt-2 block type-title text-[clamp(1.75rem,3vw,2.25rem)] text-[color:var(--bordeaux)]"
            >
              {site.phoneDisplay}
            </a>
            <p className="mt-1 text-sm text-[color:var(--muted)]">
              Контактное лицо: {site.contactName}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[color:var(--bordeaux)] px-5 py-3 text-sm text-[color:var(--paper)] hover:bg-[color:var(--scarlet)]"
            >
              WhatsApp
            </a>
            <a
              href={site.telegram}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[color:var(--line)] px-5 py-3 text-sm text-[color:var(--ink)] hover:border-[color:var(--bordeaux)]"
            >
              Telegram
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[color:var(--line)] px-5 py-3 text-sm text-[color:var(--ink)] hover:border-[color:var(--bordeaux)]"
            >
              Instagram
            </a>
          </div>
        </div>

        <form className="space-y-4 rounded-[1.75rem] bg-[color:var(--wash)]/70 p-6 md:p-8">
          <p className="type-title text-[clamp(1.35rem,2vw,1.75rem)] text-[color:var(--ink)]">
            Написать сообщение
          </p>
          <label className="block text-sm">
            <span className="text-[color:var(--muted)]">Имя</span>
            <input
              name="name"
              className="mt-1 w-full rounded-xl border border-[color:var(--line)] bg-[color:var(--paper)] px-4 py-3 outline-none focus:border-[color:var(--bordeaux)]"
              placeholder="Как к вам обращаться"
            />
          </label>
          <label className="block text-sm">
            <span className="text-[color:var(--muted)]">Телефон или мессенджер</span>
            <input
              name="contact"
              className="mt-1 w-full rounded-xl border border-[color:var(--line)] bg-[color:var(--paper)] px-4 py-3 outline-none focus:border-[color:var(--bordeaux)]"
              placeholder="+375..."
            />
          </label>
          <label className="block text-sm">
            <span className="text-[color:var(--muted)]">Сообщение</span>
            <textarea
              name="message"
              rows={4}
              className="mt-1 w-full resize-y rounded-xl border border-[color:var(--line)] bg-[color:var(--paper)] px-4 py-3 outline-none focus:border-[color:var(--bordeaux)]"
              placeholder="Коротко о запросе"
            />
          </label>
          <button
            type="button"
            className="rounded-full bg-[color:var(--bordeaux)] px-5 py-3 text-sm text-[color:var(--paper)] hover:bg-[color:var(--scarlet)]"
          >
            Отправить (скоро)
          </button>
          <p className="text-xs text-[color:var(--muted)]">
            Форма-заглушка: пока удобнее писать в WhatsApp или Telegram. Позже
            подключим отправку и Telegram-бот.
          </p>
        </form>
      </div>
    </div>
  );
}
