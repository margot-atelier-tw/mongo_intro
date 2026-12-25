import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

import { articles } from "@/data/articles";

export const metadata: Metadata = {
  title: "芒果知識｜芒果本舖",
  description: "挑選、保存、品種比較——關於芒果的實用知識都在這裡。",
};

export default function BlogIndex() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <span className="text-xs font-medium tracking-[0.2em] text-ink/40 uppercase">Journal</span>
          <h1 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">芒果知識</h1>
          <p className="mt-3 max-w-xl text-sm text-ink/60 sm:text-base">
            挑選技巧、保存方式、品種比較——果農想和你分享的芒果小知識。
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px bg-ink/10 md:grid-cols-3">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="group flex flex-col bg-paper/60 backdrop-blur-sm transition-colors hover:bg-paper"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={article.cover}
                  alt={article.title}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <p className="text-xs tracking-[0.1em] text-ink/40">
                  {article.date} · {article.readTime}
                </p>
                <h2 className="font-serif text-xl font-semibold text-ink">{article.title}</h2>
                <p className="text-sm leading-relaxed text-ink/65">{article.excerpt}</p>
                <span className="mt-auto flex items-center gap-2 text-sm font-medium text-ink/70">
                  閱讀全文
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
