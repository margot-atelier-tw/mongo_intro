import type { Metadata } from "next";
import Link from "next/link";

import MangoCatchGame from "@/components/MangoCatchGame";

export const metadata: Metadata = {
  title: "接芒果小遊戲｜芒果本舖",
  description: "限時 15 秒的接芒果小遊戲，純粹娛樂放鬆一下。",
};

export default function GamePage() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-medium tracking-[0.2em] text-ink/40 uppercase">Just For Fun</span>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">接芒果小遊戲</h1>
        <p className="mt-3 text-sm text-ink/60 sm:text-base">
          等芒果上市之前，先來活動一下手指，純粹娛樂，沒有獎品 🥲
        </p>
      </div>

      <div className="mt-10">
        <MangoCatchGame />
      </div>

      <div className="mt-10 text-center">
        <Link href="/" className="text-sm font-medium text-ink/60 transition-colors hover:text-ink">
          ← 回到芒果本舖首頁
        </Link>
      </div>
    </section>
  );
}
