"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

import { articles } from "@/data/articles";

export default function BlogCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  function scrollByCards(direction: 1 | -1) {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const amount = (card?.offsetWidth ?? 320) + 24;
    el.scrollBy({ left: amount * direction, behavior: "smooth" });
  }

  return (
    <div>
      <div
        ref={scrollerRef}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {articles.map((article) => (
          <Link
            key={article.slug}
            href={`/blog/${article.slug}`}
            data-card
            className="group flex w-[280px] shrink-0 snap-start flex-col border border-ink/10 bg-paper/60 backdrop-blur-sm transition-colors hover:bg-paper sm:w-[340px]"
          >
            <div className="relative h-44 w-full overflow-hidden">
              <Image
                src={article.cover}
                alt={article.title}
                fill
                sizes="(min-width: 640px) 340px, 280px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <p className="text-xs tracking-[0.1em] text-ink/40">
                {article.date} · {article.readTime}
              </p>
              <h3 className="font-serif text-lg font-semibold text-ink">{article.title}</h3>
              <p className="line-clamp-2 text-sm leading-relaxed text-ink/65">{article.excerpt}</p>
              <span className="mt-auto flex items-center gap-2 text-sm font-medium text-ink/70">
                閱讀全文
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-6 flex justify-end gap-3">
        <button
          type="button"
          onClick={() => scrollByCards(-1)}
          aria-label="上一篇"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => scrollByCards(1)}
          aria-label="下一篇"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
        >
          →
        </button>
      </div>
    </div>
  );
}
