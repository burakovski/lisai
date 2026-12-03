"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { markScrollRestore, saveScroll } from "@/lib/scroll-memory";
import { cn } from "@/lib/utils";

export function ProductBackLink({
  variant = "text",
  className,
}: {
  variant?: "text" | "icon";
  className?: string;
}) {
  const router = useRouter();

  function goBack() {
    saveScroll(window.location.pathname);
    markScrollRestore();
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
      return;
    }
    router.push("/catalog");
  }

  if (variant === "icon") {
    return (
      <button
        type="button"
        aria-label="Назад"
        onClick={goBack}
        className={className}
      >
        <ArrowLeft className="size-5" strokeWidth={1.5} aria-hidden />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={goBack}
      className={cn(
        "type-eyebrow inline-flex items-center gap-1.5 !leading-[1.25] text-[color:var(--muted)] transition hover:text-[color:var(--ink)]",
        className,
      )}
    >
      <ArrowLeft className="size-4 shrink-0" strokeWidth={1.5} aria-hidden />
      Назад
    </button>
  );
}
