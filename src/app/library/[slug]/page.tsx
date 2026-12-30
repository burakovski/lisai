import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLibraryEntry, libraryEntries } from "@/data/library";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return libraryEntries.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = getLibraryEntry(slug);
  if (!entry) return { title: "Материал" };
  return { title: entry.title, description: entry.excerpt };
}

function formatArticleDate(iso: string) {
  return new Date(iso).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function LibraryEntryPage({ params }: Props) {
  const { slug } = await params;
  const entry = getLibraryEntry(slug);
  if (!entry) notFound();

  const byline = [
    formatArticleDate(entry.date),
    entry.duration,
    entry.kind === "audio"
      ? "Аудио"
      : entry.kind === "video"
        ? "Видео"
        : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <article className="pb-16 pt-28 md:pb-24 md:pt-32">
      <div className="mx-auto w-full max-w-[1680px] px-5 md:px-10 lg:px-14">
        <Link
          href="/library"
          className="text-sm text-[color:var(--muted)] transition hover:text-[color:var(--accent)]"
        >
          ← Библиотека смыслов
        </Link>

        <figure className="relative mt-8 w-full overflow-hidden bg-[color:var(--paper-soft)] md:mt-10">
          <div className="relative aspect-[3/2] w-full md:aspect-[16/9] md:max-h-[min(72vh,42rem)]">
            <Image
              src={entry.image}
              alt=""
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1680px) 100vw, 1680px"
            />
          </div>
        </figure>

        <div className="mx-auto mt-10 max-w-3xl md:mt-12 lg:mt-14">
          <p className="text-xs text-[color:var(--muted)]">{byline}</p>
          <h1 className="type-title type-title-section mt-3 leading-[0.92] text-[color:var(--ink)]">
            {entry.title}
          </h1>
          <p className="type-prose mt-5 text-[color:var(--ink-soft)]">
            {entry.excerpt}
          </p>

          {entry.body ? (
            <div className="mt-10 space-y-5 border-t border-[color:var(--line)] pt-10 type-prose text-[color:var(--ink-soft)]">
              {entry.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          ) : null}

          {entry.kind !== "text" ? (
            <div
              className="mt-12 border border-[color:var(--line)] bg-[color:var(--paper-soft)] px-5 py-6 md:px-6"
              aria-label={entry.kind === "audio" ? "Аудиозапись" : "Видеозапись"}
            >
              <div className="flex items-center gap-4">
                <span
                  className="grid h-12 w-12 shrink-0 place-items-center border border-[color:var(--ink)]/25 text-[color:var(--ink)]"
                  aria-hidden
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="type-eyebrow text-[color:var(--ink)]">
                    {entry.kind === "audio" ? "Слушать" : "Смотреть"}
                    {entry.duration ? ` · ${entry.duration}` : ""}
                  </p>
                  <div className="mt-3 h-1 w-full bg-[color:var(--line)]" aria-hidden />
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}