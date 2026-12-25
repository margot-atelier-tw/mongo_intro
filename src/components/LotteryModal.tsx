"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "mango-lottery-last-draw";
const WIN_RATE = 0.1;
const COUPON_CODE = "MANGO90";

type DrawState = "idle" | "drawing" | "win" | "lose";

export default function LotteryModal() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<DrawState>("idle");
  const [drawnToday, setDrawnToday] = useState(false);

  useEffect(() => {
    if (!open) return;
    // Reads external state (localStorage + real-world clock) on open, not derivable from props/state.
    const lastDraw = window.localStorage.getItem(STORAGE_KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDrawnToday(lastDraw === new Date().toDateString());
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function handleDraw() {
    setState("drawing");
    window.setTimeout(() => {
      const won = Math.random() < WIN_RATE;
      window.localStorage.setItem(STORAGE_KEY, new Date().toDateString());
      setDrawnToday(true);
      setState(won ? "win" : "lose");
    }, 1100);
  }

  function handleOpen() {
    setState("idle");
    setOpen(true);
  }

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        className="fixed right-6 bottom-6 z-40 flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper shadow-lg transition-transform hover:scale-105 hover:bg-accent"
      >
        <span className="text-lg">🎁</span>
        抽優惠券
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lottery-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 px-6 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-sm border border-ink/10 bg-paper p-8 text-center"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="關閉"
              className="absolute top-4 right-4 text-ink/40 hover:text-ink"
            >
              ✕
            </button>

            <span className="text-xs font-medium tracking-[0.2em] text-ink/40 uppercase">Lucky Draw</span>
            <h2 id="lottery-title" className="mt-2 font-serif text-2xl font-semibold text-ink">
              芒果優惠抽獎
            </h2>

            <div className={`my-8 text-6xl ${state === "drawing" ? "animate-bounce" : ""}`}>
              {state === "win" ? "🎉" : state === "lose" ? "🥲" : "🥭"}
            </div>

            {state === "idle" && !drawnToday && (
              <>
                <p className="text-sm leading-relaxed text-ink/60">
                  每天一次機會，有 10% 機率抽中芒果 9 折優惠券！
                </p>
                <button
                  type="button"
                  onClick={handleDraw}
                  className="mt-6 w-full rounded-sm bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent"
                >
                  試試手氣
                </button>
              </>
            )}

            {state === "idle" && drawnToday && (
              <p className="text-sm leading-relaxed text-ink/60">
                今天已經抽過囉，明天再來試試手氣吧！
              </p>
            )}

            {state === "drawing" && <p className="text-sm text-ink/60">抽獎中…</p>}

            {state === "win" && (
              <div className="flex flex-col items-center gap-3">
                <p className="text-sm font-medium text-ink">恭喜中獎！獲得芒果 9 折優惠券</p>
                <p className="rounded-sm border border-accent/40 bg-accent/10 px-4 py-2 font-mono text-lg tracking-widest text-ink">
                  {COUPON_CODE}
                </p>
                <p className="text-xs text-ink/50">上市開賣時輸入此序號即可使用，記得先留下 Email 才不會錯過上市通知。</p>
              </div>
            )}

            {state === "lose" && (
              <div className="flex flex-col items-center gap-3">
                <p className="text-sm font-medium text-ink">差一點點，謝謝參與！</p>
                <p className="text-xs text-ink/50">明天再來試一次手氣，或是先留下 Email，開賣消息不錯過。</p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
