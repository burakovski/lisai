import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts } from "@/data/posts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Статья" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <article className="pb-16 pt-28 md:pb-24 md:pt-32">
      <div className="mx-auto w-full max-w-[1680px] px-5 md:px-10 lg:px-14">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/blog"
            className="text-sm text-[color:var(--muted)] transition hover:text-[color:var(--accent)]"
          >
            ← Блог
          </Link>
          <p className="mt-8 text-xs text-[color:var(--muted)]">
            {new Date(post.date).toLocaleDateString("ru-RU", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
          <h1 className="type-title type-title-page mt-3 leading-[0.92] text-[color:var(--ink)]">
            {post.title}
          </h1>
          <p className="type-lead mt-5 text-[color:var(--ink-soft)]">{post.excerpt}</p>
          <div className="mt-10 space-y-5 border-t border-[color:var(--line)] pt-10 type-prose text-[color:var(--ink-soft)]">
            {post.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}