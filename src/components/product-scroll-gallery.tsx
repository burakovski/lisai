"use client";

import Image from "next/image";
import { useState } from "react";
import { ProductLightbox } from "@/components/product-lightbox";

export function ProductScrollGallery({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (!images.length) return null;

  return (
    <>
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-4 xl:gap-5">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            aria-label={`Открыть фото ${i + 1}`}
            className="relative aspect-[3/4] w-full cursor-zoom-in overflow-hidden border border-[color:var(--line)] bg-[color:var(--paper)] text-left"
            onClick={() => setOpenIndex(i)}
          >
            <Image
              src={src}
              alt={i === 0 ? alt : ""}
              fill
              priority={i < 2}
              className="object-cover"
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 45vw, 35vw"
            />
          </button>
        ))}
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
