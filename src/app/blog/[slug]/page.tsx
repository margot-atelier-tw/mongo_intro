import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { articles } from "@/data/articles";

export const instant = false;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return {};
  return {
    title: `${article.title}｜芒果本舖`,
    description: article.excerpt,
  };
}

export default async function BlogArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  return (
    <article className="px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <Link href="/blog" className="group flex items-center gap-2 text-sm font-medium text-ink/60">
          <span className="transition-transform group-hover:-translate-x-1">←</span>
          返回芒果知識
        </Link>

        <p className="mt-8 text-xs tracking-[0.1em] text-ink/40">
          {article.date} · {article.readTime}
        </p>
        <h1 className="mt-3 font-serif text-3xl leading-snug font-semibold text-ink sm:text-4xl">
          {article.title}
        </h1>

        <div className="relative mt-8 h-64 w-full overflow-hidden rounded-sm border border-ink/10 sm:h-96">
          <Image
            src={article.cover}
            alt={article.title}
            fill
            priority
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="mt-10 flex flex-col gap-5">
          {article.content.map((block, index) =>
            block.startsWith("### ") ? (
              <h2 key={index} className="mt-4 font-serif text-xl font-semibold text-ink">
                {block.replace("### ", "")}
              </h2>
            ) : (
              <p key={index} className="text-base leading-relaxed text-ink/70">
                {block}
              </p>
            ),
          )}
        </div>

        <div className="mt-14 border-t border-ink/10 pt-8">
          <Link
            href="/#notify"
            className="inline-flex w-fit rounded-sm bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent"
          >
搶先登記通知我
          </Link>
        </div>
      </div>
    </article>
  );
}
