import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/data/posts";

export const metadata: Metadata = {
  title: "Блог",
  description: "Заметки и новости Лисай Маргариты.",
};

export default function BlogPage() {
  return (
    <div className="mx-auto w-full max-w-[1680px] px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-32 lg:px-14">
      <div className="max-w-3xl">
        <h1 className="type-title type-title-page text-[color:var(--ink)]">
          Блог
        </h1>
        <p className="type-lead mt-4 text-[color:var(--ink-soft)]">
          Короткие тексты о настоящести, любви без ума и том, как проходит работа.
        </p>

        <div className="mt-12 space-y-0 border-y border-[color:var(--line)]">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="border-t border-[color:var(--line)] py-8 first:border-t-0"
            >
              <p className="text-xs text-[color:var(--muted)]">
                {new Date(post.date).toLocaleDateString("ru-RU", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
              <h2 className="type-title mt-2 text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.05] text-[color:var(--ink)]">
                <Link
                  href={`/blog/${post.slug}`}
                  className="transition hover:text-[color:var(--accent)]"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mt-3 type-body text-[color:var(--ink-soft)]">
                {post.excerpt}
              </p>
              <Link
                href={`/blog/${post.slug}`}
                className="type-nav mt-4 inline-block text-[color:var(--accent)] underline-offset-4 hover:underline"
              >
                Читать
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}