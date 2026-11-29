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
    <article className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      <Link
        href="/blog"
        className="text-sm text-[color:var(--muted)] hover:text-[color:var(--bordeaux)]"
      >
        ← Блог
      </Link>
      <p className="mt-6 text-xs text-[color:var(--muted)]">
        {new Date(post.date).toLocaleDateString("ru-RU", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </p>
      <h1 className="mt-3 type-title text-[clamp(2.5rem,5vw,3.75rem)] leading-tight text-[color:var(--ink)]">
        {post.title}
      </h1>
      <div className="mt-10 space-y-5 text-lg leading-relaxed text-[color:var(--ink-soft)]">
        {post.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
