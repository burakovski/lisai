"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function ProductGallery({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];

  if (!current) return null;

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-[3/4] w-full min-h-[min(72svh,40rem)] overflow-hidden border border-[color:var(--ink)] bg-[color:var(--paper)] md:min-h-[min(78svh,48rem)]">
        <Image
          key={current}
          src={current}
          alt={alt}
          fill
          priority
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 55vw"
        />
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-5 gap-2 md:gap-3">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Фото ${i + 1}`}
              aria-pressed={i === active}
              className={cn(
                "relative aspect-[3/4] overflow-hidden border bg-[color:var(--paper)] transition-[border-color,opacity]",
                i === active
                  ? "border-[color:var(--ink)]"
                  : "border-[color:var(--line)] opacity-80 hover:opacity-100",
              )}
            >
              <Image
                src={src}
                alt=""
                fill
                className="object-cover"
                sizes="120px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
