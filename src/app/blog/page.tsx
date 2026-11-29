import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/data/posts";

export const metadata: Metadata = {
  title: "Блог",
  description: "Заметки и новости Лисай Маргариты.",
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-14 md:px-8 md:py-20">
      <p className="type-eyebrow text-[color:var(--muted)]">
        Новости
      </p>
      <h1 className="mt-3 type-title text-[clamp(2.5rem,5vw,3.75rem)] text-[color:var(--ink)]">
        Блог
      </h1>
      <p className="mt-4 max-w-2xl text-[color:var(--ink-soft)]">
        Короткие тексты о настоящести, любви без ума и том, как проходит работа.
      </p>

      <div className="mt-12 space-y-10">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="border-b border-[color:var(--line)] pb-10"
          >
            <p className="text-xs text-[color:var(--muted)]">
              {new Date(post.date).toLocaleDateString("ru-RU", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
            <h2 className="mt-2 type-title text-[clamp(1.75rem,3vw,2.25rem)] text-[color:var(--ink)]">
              <Link
                href={`/blog/${post.slug}`}
                className="hover:text-[color:var(--bordeaux)]"
              >
                {post.title}
              </Link>
            </h2>
            <p className="mt-3 text-[color:var(--ink-soft)]">{post.excerpt}</p>
            <Link
              href={`/blog/${post.slug}`}
              className="mt-4 inline-block text-sm text-[color:var(--bordeaux)] underline-offset-4 hover:underline"
            >
              Читать
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
