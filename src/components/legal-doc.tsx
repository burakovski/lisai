import type { ReactNode } from "react";
import { LegalBackLink } from "@/components/legal-back-link";

const proseClassName =
  "legal-prose mt-10 space-y-5 text-[1.05rem] leading-relaxed text-[color:var(--ink-soft)] [&_a]:underline [&_h2]:mt-10 [&_h2]:font-[family-name:var(--font-display)] [&_h2]:text-[clamp(1.35rem,2.5vw,1.75rem)] [&_h2]:font-semibold [&_h2]:uppercase [&_h2]:tracking-[-0.02em] [&_h2]:text-[color:var(--ink)] [&_h3]:mt-6 [&_h3]:text-[1.1rem] [&_h3]:font-semibold [&_h3]:text-[color:var(--ink)] [&_li]:mt-1.5 [&_ol]:list-none [&_ol]:space-y-2 [&_ol]:pl-0 [&_p]:mt-3 [&_strong]:font-semibold [&_strong]:text-[color:var(--ink)] [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5";

export function LegalDoc({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  if (process.env.LISAY_WP_EXPORT === "1") {
    return (
      <div data-lisay-wp-export className={proseClassName}>
        {children}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[800px] px-5 pb-20 pt-28 md:px-10 md:py-28">
      <LegalBackLink />
      <h1 className="type-title mt-4 text-[clamp(2rem,4vw,3rem)] text-[color:var(--ink)]">
        {title}
      </h1>
      <div data-lisay-wp-export className={proseClassName}>
        {children}
      </div>
    </div>
  );
}
