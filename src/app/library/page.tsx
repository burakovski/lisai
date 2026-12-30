import type { Metadata } from "next";
import { LibraryRow } from "@/components/library/library-row";
import { libraryEntries } from "@/data/library";

export const metadata: Metadata = {
  title: "Библиотека смыслов",
  description:
    "Тексты, аудио и видео Маргариты Лисай — для тишины, присутствия и знакомства с пространством.",
};

export default function LibraryPage() {
  return (
    <div className="mx-auto w-full max-w-[1680px] px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-32 lg:px-14">
      <h1 className="type-title type-title-page text-[color:var(--ink)]">
        Библиотека смыслов
      </h1>

      <ul className="mt-12 md:mt-16">
        {libraryEntries.map((entry) => (
          <LibraryRow key={entry.slug} entry={entry} />
        ))}
      </ul>
    </div>
  );
}