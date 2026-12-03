"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

type SmokeProps = {
  className?: string;
  intensity?: "soft" | "medium" | "strong";
  /** dark = white wisps on black (oracle); light = gray on white */
  tone?: "dark" | "light";
};

export function Smoke({
  className,
  intensity = "medium",
  tone = "light",
}: SmokeProps) {
  const opacity =
    intensity === "soft" ? 0.5 : intensity === "strong" ? 1 : 0.75;

  const a =
    tone === "dark" ? "/images/smoke-dark-a.avif" : "/images/smoke-light-a.avif";
  const b =
    tone === "dark" ? "/images/smoke-dark-b.avif" : "/images/smoke-light-b.avif";
  const c = tone === "dark" ? "/images/smoke-dark-c.avif" : "/images/smoke-1.avif";

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
      aria-hidden
    >
      <div className="absolute -inset-[35%] smoke-layer-a" style={{ opacity }}>
        <Image
          src={a}
          alt=""
          fill
          className={cn(
            "object-cover scale-125",
            tone === "dark" ? "mix-blend-screen" : "mix-blend-multiply",
          )}
          sizes="100vw"
          unoptimized
        />
      </div>
      <div
        className="absolute -inset-[45%] smoke-layer-b"
        style={{ opacity: opacity * 0.95 }}
      >
        <Image
          src={b}
          alt=""
          fill
          className={cn(
            "object-cover scale-110 blur-[1px]",
            tone === "dark" ? "mix-blend-screen" : "mix-blend-multiply",
          )}
          sizes="100vw"
          unoptimized
        />
      </div>
      <div
        className="absolute -inset-[25%] smoke-layer-a"
        style={{ opacity: opacity * 0.8, animationDuration: "38s" }}
      >
        <Image
          src={c}
          alt=""
          fill
          className={cn(
            "object-cover scale-150 blur-[2px]",
            tone === "dark" ? "mix-blend-soft-light" : "mix-blend-multiply",
          )}
          sizes="100vw"
          unoptimized
        />
      </div>
      <div
        className="absolute -inset-[50%] smoke-layer-b"
        style={{ opacity: opacity * 0.55, animationDuration: "48s" }}
      >
        <Image
          src={a}
          alt=""
          fill
          className={cn(
            "object-cover scale-[1.6] blur-[3px]",
            tone === "dark" ? "mix-blend-screen" : "mix-blend-multiply",
          )}
          sizes="100vw"
          unoptimized
        />
      </div>

      <div
        className={cn(
          "absolute inset-0",
          tone === "dark"
            ? "bg-[radial-gradient(ellipse_at_20%_85%,rgba(255,255,255,0.28),transparent_50%),radial-gradient(ellipse_at_85%_15%,rgba(255,255,255,0.18),transparent_45%),radial-gradient(ellipse_at_50%_50%,rgba(255,255,255,0.06),transparent_60%)]"
            : "bg-[radial-gradient(ellipse_at_50%_100%,rgba(160,160,165,0.12),transparent_55%)]",
        )}
      />
    </div>
  );
}
