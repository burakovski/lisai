"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type ExpandImageProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
};

/**
 * Scroll reveal: black rect grows 0 → full width;
 * photo starts fading in once width reaches 50%.
 */
export function ExpandImage({ src, alt, className, sizes }: ExpandImageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const frame = frameRef.current;
    const photo = photoRef.current;
    if (!root || !frame || !photo) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      frame.style.width = "100%";
      photo.style.opacity = "1";
      return;
    }

    let raf = 0;
    const update = () => {
      const rect = root.getBoundingClientRect();
      const vh = window.innerHeight;
      // Trigger as section text enters — when block approaches viewport
      const start = vh * 0.92;
      const end = vh * 0.28;
      const progress = Math.min(
        1,
        Math.max(0, (start - rect.top) / Math.max(1, start - end)),
      );

      const widthEased = 1 - Math.pow(1 - progress, 2.4);
      frame.style.width = `${widthEased * 100}%`;

      // Reveal photo from half-width onward
      if (widthEased < 0.5) {
        photo.style.opacity = "0";
      } else {
        const t = (widthEased - 0.5) / 0.5;
        const fade = 1 - Math.pow(1 - t, 1.8);
        photo.style.opacity = String(fade);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={rootRef} className={cn("w-full", className)}>
      <div className="relative aspect-[3/4] w-full">
        <div
          ref={frameRef}
          className="absolute inset-y-0 left-0 overflow-hidden bg-[color:var(--accent)] will-change-[width]"
          style={{ width: "0%" }}
        >
          <div
            ref={photoRef}
            className="absolute inset-0 will-change-[opacity]"
            style={{ opacity: 0 }}
          >
            <Image
              src={src}
              alt={alt}
              fill
              quality={70}
              className="object-cover object-[50%_22%]"
              sizes={sizes}
              style={{ imageOrientation: "none" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
