"use client";

import { useState } from "react";
import { ContactFeedbackModal } from "@/components/contact-feedback-modal";
import { contactCards, type ContactVariantId } from "@/lib/contact-form";

export function ContactsCards() {
  const [openVariant, setOpenVariant] = useState<ContactVariantId | null>(null);

  return (
    <>
      <div className="relative z-[2] mt-12 grid grid-cols-1 gap-4 md:mt-16 md:grid-cols-[repeat(auto-fit,minmax(min(100%,24rem),1fr))] md:gap-5 lg:gap-6">
        {contactCards.map((card) => (
          <article
            key={card.variant}
            className="relative flex min-h-[280px] flex-col border border-white/20 bg-[#A77479] p-7 md:min-h-[340px] md:p-8 lg:p-10"
          >
            <h2 className="type-title text-balance text-[clamp(1.75rem,3vw,2.35rem)] text-white">
              {card.title}
            </h2>
            <p className="type-body-caps mt-7 max-w-[22rem] flex-1 text-white/55">{card.text}</p>
            <button
              type="button"
              className="ripple-rect ripple-rect--outline-paper type-nav mt-8 inline-flex w-full items-center justify-center border border-white bg-white px-6 py-3.5 text-[color:var(--ink)] sm:w-auto"
              onClick={() => setOpenVariant(card.variant)}
            >
              <span className="relative z-[1] whitespace-nowrap">{card.ctaLabel}</span>
            </button>
          </article>
        ))}
      </div>
      <ContactFeedbackModal variant={openVariant} onClose={() => setOpenVariant(null)} />
    </>
  );
}