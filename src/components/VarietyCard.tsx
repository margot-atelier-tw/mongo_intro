import Image from "next/image";

import type { Variety } from "@/data/varieties";

type Props = {
  variety: Variety;
  index: number;
  className?: string;
};

export default function VarietyCard({ variety, index, className = "" }: Props) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <article className={`group flex flex-col border border-ink/10 bg-paper/50 backdrop-blur-sm ${className}`}>
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          src={variety.image}
          alt={variety.name}
          fill
          sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
        <span className="absolute top-3 left-3 rounded-sm bg-paper/85 px-2 py-1 text-[11px] font-medium text-ink/70">
          {variety.tag}
        </span>
        <span className="absolute top-3 right-3 text-xs font-medium tracking-[0.2em] text-paper/80">{num}</span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <div>
          <h3 className="font-serif text-xl font-semibold text-ink">{variety.name}</h3>
          <p className="text-[11px] font-medium tracking-[0.15em] text-ink/40 uppercase">{variety.nameEn}</p>
        </div>
        <p className="text-sm leading-relaxed text-ink/65">{variety.description}</p>
        <span className="mt-auto w-fit rounded-sm border border-ink/15 px-2.5 py-1 text-xs text-ink/60">
          {variety.season}
        </span>
      </div>
    </article>
  );
}
