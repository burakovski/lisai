"use client";

import Image from "next/image";
import { useState } from "react";
import { ProductLightbox } from "@/components/product-lightbox";

export function ProductScrollGallery({
  images,
  alt,
  omitFirst = false,
}: {
  images: string[];
  alt: string;
  /** Hide the first image in the grid (still available in the lightbox). */
  omitFirst?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const items = omitFirst ? images.slice(1) : images;

  if (!items.length) return null;

  return (
    <>
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-4 xl:gap-5">
        {items.map((src, i) => {
          const fullIndex = omitFirst ? i + 1 : i;
          return (
            <button
              key={src}
              type="button"
              aria-label={`Открыть фото ${fullIndex + 1}`}
              className="relative aspect-[3/4] w-full cursor-zoom-in overflow-hidden border border-[color:var(--line)] bg-[color:var(--paper)] text-left"
              onClick={() => setOpenIndex(fullIndex)}
            >
              <Image
                src={src}
                alt={fullIndex === 0 ? alt : ""}
                fill
                priority={i < 2}
                className="object-cover"
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 45vw, 35vw"
              />
            </button>
          );
        })}
      </div>

      {openIndex !== null && (
        <ProductLightbox
          images={images}
          alt={alt}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onIndexChange={setOpenIndex}
        />
      )}
    </>
  );
}
