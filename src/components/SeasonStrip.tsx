"use client";

import { useEffect, useState } from "react";

import { varieties } from "@/data/varieties";

const months = Array.from({ length: 12 }, (_, i) => i + 1);

export default function SeasonStrip() {
  const seasonalVarieties = varieties.filter((variety) => variety.months.length > 0);
  const yearRoundVarieties = varieties.filter((variety) => variety.months.length === 0);

  const [currentMonth, setCurrentMonth] = useState<number | null>(null);
  useEffect(() => {
    // Reads the real-world clock, which must stay out of server rendering/prerendering.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrentMonth(new Date().getMonth() + 1);
  }, []);

  return (
    <section id="season" className="scroll-mt-24 border-y border-ink/10 bg-paper/60 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-xs font-medium tracking-[0.2em] text-ink/40 uppercase">Availability</span>
            <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">品種產期月曆</h2>
          </div>
          <p className="max-w-sm text-xs text-ink/50 sm:text-right">
            {yearRoundVarieties.map((variety) => variety.name).join("、")}採溫室栽培，全年皆可出貨。
          </p>
        </div>

        <div className="overflow-x-auto">
          <div className="grid min-w-[640px] grid-cols-12 gap-px bg-ink/10">
            {months.map((month) => {
              const active = seasonalVarieties.filter((variety) => variety.months.includes(month));
              const isCurrent = month === currentMonth;
              return (
                <div key={month} className="relative flex flex-col items-center gap-2 bg-paper px-1 py-4">
                  {isCurrent && <span className="absolute inset-x-0 top-0 h-0.5 bg-accent" />}
                  <span className={`text-[11px] font-medium ${isCurrent ? "text-accent" : "text-ink/40"}`}>
                    {month}月
                  </span>
                  <div className="flex min-h-[18px] flex-col items-center gap-1">
                    {active.map((variety) => (
                      <span
                        key={variety.nameEn}
                        title={variety.name}
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: variety.accent }}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
          {varieties.map((variety) => (
            <span key={variety.nameEn} className="flex items-center gap-1.5 text-xs text-ink/60">
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: variety.accent }} />
              {variety.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
