import { cn } from "@/lib/utils";

type SectionEyebrowProps = {
  children: React.ReactNode;
  className?: string;
  /** Line color — default black ink; use white/45 on dark sections */
  tone?: "ink" | "muted" | "on-dark";
};

/** Надзаголовок HI: 17px medium uppercase + hairline одной ширины по сайту. */
export function SectionEyebrow({
  children,
  className,
  tone = "ink",
}: SectionEyebrowProps) {
  const text =
    tone === "on-dark"
      ? "text-white/55"
      : tone === "muted"
        ? "text-[color:var(--muted)]"
        : "text-[color:var(--ink)]";
  const line =
    tone === "on-dark"
      ? "bg-white/35"
      : tone === "muted"
        ? "bg-[color:var(--line)]"
        : "bg-[color:var(--ink)]";

  return (
    <div
      className={cn("shrink-0", className)}
      style={{ width: "min(var(--eyebrow-rule), calc(100vw - 2.5rem))" }}
    >
      <p className={cn("type-eyebrow leading-[1.2]", text)}>{children}</p>
      <div className={cn("mt-3 h-px w-full", line)} aria-hidden />
    </div>
  );
}
