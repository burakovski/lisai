import Image from "next/image";
import Link from "next/link";
import type { LibraryEntry } from "@/data/library";

function formatLibraryDate(iso: string) {
  return new Date(iso).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function LibraryRow({ entry }: { entry: LibraryEntry }) {
  const meta = [formatLibraryDate(entry.date), entry.duration]
    .filter(Boolean)
    .join(" · ");

  return (
    <li className="border-t border-[color:var(--ink)] first:border-t-0">
      <Link
        href={`/library/${entry.slug}`}
        className="group grid gap-6 py-8 transition-colors hover:bg-[color:var(--paper-soft)]/50 md:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] md:items-start md:gap-10 md:py-10 lg:gap-14"
      >
        <div className="min-w-0 md:pr-2">
          <h2 className="type-title type-title-card leading-[1.05] text-[color:var(--ink)] transition-colors group-hover:text-[color:var(--accent)]">
            {entry.title}
          </h2>
          <p className="mt-3 max-w-md type-body text-[color:var(--ink-soft)]">
            {entry.excerpt}
          </p>
          <p className="mt-5 text-xs text-[color:var(--muted)]">{meta}</p>
        </div>

        <figure className="relative min-w-0">
          <div className="relative aspect-[3/2] w-full overflow-hidden bg-[color:var(--paper-soft)]">
            <Image
              src={entry.image}
              alt=""
              fill
              className="object-cover transition duration-500 group-hover:scale-[1.02]"
              sizes="(max-width: 768px) 100vw, 58vw"
            />
          </div>
        </figure>
      </Link>
    </li>
  );
}