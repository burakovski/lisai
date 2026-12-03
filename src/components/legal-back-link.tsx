"use client";

import { useRouter } from "next/navigation";
import { markScrollRestore, saveScroll } from "@/lib/scroll-memory";

export function LegalBackLink() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => {
        saveScroll(window.location.pathname);
        markScrollRestore();
        if (typeof window !== "undefined" && window.history.length > 1) {
          router.back();
          return;
        }
        router.push("/");
      }}
      className="type-eyebrow text-[color:var(--muted)] transition hover:text-[color:var(--ink)]"
    >
      Вернуться назад
    </button>
  );
}
