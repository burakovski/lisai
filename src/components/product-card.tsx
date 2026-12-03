import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "@/data/products";

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  return (
    <Link href={`/catalog/${product.slug}`} className="group flex flex-col gap-4">
      <div className="relative aspect-[520/659] w-full overflow-hidden border border-[color:var(--line)] bg-[color:var(--paper)]">
        <div className="absolute inset-5 overflow-hidden md:inset-6 lg:inset-8">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.title}
              fill
              priority={priority}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div
              className="absolute inset-0 bg-[color:var(--paper-soft)]"
              aria-hidden
            />
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2 text-[color:var(--ink)]">
        <p className="text-[clamp(1.75rem,2.5vw,2.25rem)] font-medium leading-[1.22] tracking-[-0.02em]">
          {formatPrice(product.price, product.currency)}
        </p>
        <div className="flex flex-col gap-0.5">
          <p className="text-base font-medium leading-6">
            {product.listTitle ?? product.title}
          </p>
          <p className="text-base font-normal leading-[1.625] text-[color:var(--ink-soft)]">
            {product.short}
          </p>
        </div>
      </div>
    </Link>
  );
}
