"use client";

import { useState } from "react";
import { ContactFeedbackModal } from "@/components/contact-feedback-modal";
import { homeContent } from "@/data/home";

export function HomeFeedback() {
  const { feedback } = homeContent;
  const [open, setOpen] = useState(false);

  return (
  <>
      <section id="feedback" className="scroll-mt-24 bg-[color:var(--paper-soft)]">
        <div className="mx-auto max-w-[900px] px-5 py-24 md:px-10 md:py-28">
          <h2 className="type-title type-title-section text-[color:var(--ink)]">
            {feedback.title}
          </h2>
          <p className="type-lead mt-8 leading-relaxed text-[color:var(--ink-soft)]">
            {feedback.body}
          </p>
          <button
            type="button"
            className="ripple-rect ripple-rect--on-dark type-nav mt-10 inline-flex w-full items-center justify-center border border-[color:var(--accent)] bg-[color:var(--accent)] px-8 py-4 text-white md:w-auto"
            onClick={() => setOpen(true)}
          >
            <span className="relative z-[1] whitespace-nowrap">{feedback.cta}</span>
          </button>
        </div>
      </section>
      <ContactFeedbackModal
        variant={open ? "feedback" : null}
        onClose={() => setOpen(false)}
      />
    </>
  );
}