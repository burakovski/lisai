/** Library entries → WordPress CPT / posts in phase B. */

import { body as bodyDnevnik } from "@/data/library-bodies/dnevnik-prisutstviya";
import { body as bodyLyubov } from "@/data/library-bodies/lyubov-bez-usloviy";
import { body as bodyMeditatsiya } from "@/data/library-bodies/meditatsiya-istochnik";
import { body as bodyRazgovor } from "@/data/library-bodies/razgovor-s-kartoy";
import { body as bodyTishina } from "@/data/library-bodies/tishina-pered-voprosom";
import { body as bodyVecher } from "@/data/library-bodies/vechernee-ispovelenie";

export type LibraryKind = "text" | "audio" | "video";

export type LibraryEntry = {
  slug: string;
  kind: LibraryKind;
  title: string;
  excerpt: string;
  date: string;
  duration?: string;
  body?: string[];
  image: string;
  imageCredit?: string;
};

export const libraryEntries: LibraryEntry[] = [
  {
    slug: "tishina-pered-voprosom",
    kind: "text",
    title: "Тишина перед вопросом",
    excerpt:
      "Короткая заметка о том, как остановиться и не торопить ответ — дать место присутствию.",
    date: "2026-12-01",
    image: "/images/mission/01.png",
    body: bodyTishina,
  },
  {
    slug: "lyubov-bez-usloviy",
    kind: "text",
    title: "Любовь без условий",
    excerpt: "Различие между сценарием ума и живым чувством в повседневных ситуациях.",
    date: "2026-11-18",
    image: "/images/mission/02.png",
    body: bodyLyubov,
  },
  {
    slug: "meditatsiya-istochnik",
    kind: "audio",
    title: "Медитация «Источник»",
    excerpt: "12-минутная аудиопрактика присутствия: дыхание, внимание к груди, мягкое расширение.",
    date: "2026-11-05",
    duration: "12 мин",
    image: "/images/mission/03.png",
    body: bodyMeditatsiya,
  },
  {
    slug: "razgovor-s-kartoy",
    kind: "video",
    title: "Как вести разговор с картой",
    excerpt:
      "Видео-навигация по проводнику: один расклад, один вопрос, без спешки и без «правильного» ответа.",
    date: "2026-10-20",
    duration: "8 мин",
    image: "/reviews/review-2-poster.png",
    body: bodyRazgovor,
  },
  {
    slug: "dnevnik-prisutstviya",
    kind: "text",
    title: "Дневник присутствия",
    excerpt: "Структура для записей после работы с Оракулом: что почувствовали, что отпустили.",
    date: "2026-10-08",
    image: "/images/mission/04.png",
    body: bodyDnevnik,
  },
  {
    slug: "vechernee-ispovelenie",
    kind: "audio",
    title: "Вечернее возвращение",
    excerpt: "Короткая аудиозапись для завершения дня: благодарность и отпускание сценариев.",
    date: "2026-09-28",
    duration: "7 мин",
    image: "/images/mission/05.png",
    body: bodyVecher,
  },
];

export function getLibraryEntry(slug: string) {
  return libraryEntries.find((e) => e.slug === slug);
}

const kindLabel: Record<LibraryKind, string> = {
  text: "Текст",
  audio: "Аудио",
  video: "Видео",
};

export function libraryKindLabel(kind: LibraryKind) {
  return kindLabel[kind];
}