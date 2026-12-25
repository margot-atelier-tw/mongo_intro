"use client";

import { useEffect, useRef, useState } from "react";

const GAME_DURATION = 15;
const BASKET_HALF_WIDTH = 8;
const CATCH_RADIUS = 9;
const SPAWN_INTERVAL_MS = 650;
const FALL_MS_RANGE: [number, number] = [1700, 2500];

type MangoSim = {
  id: number;
  x: number;
  bornAt: number;
  fallMs: number;
  resolved: boolean;
};

type RenderMango = { id: number; x: number; progress: number };
type GameState = "idle" | "playing" | "over";

function resultMessage(score: number) {
  if (score >= 15) return "芒果接收高手！手速太快了吧 🏆";
  if (score >= 8) return "手感不錯，再練習一下更厲害！";
  return "再接再厲，下次一定能接更多！";
}

export default function MangoCatchGame() {
  const [gameState, setGameState] = useState<GameState>("idle");
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [basketX, setBasketX] = useState(50);
  const [mangoes, setMangoes] = useState<RenderMango[]>([]);

  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const idCounterRef = useRef(0);
  const simRef = useRef({
    mangoes: [] as MangoSim[],
    score: 0,
    basketX: 50,
    lastSpawn: 0,
    startTime: 0,
  });

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  function moveBasketTo(clientX: number) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const percent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(100 - BASKET_HALF_WIDTH, Math.max(BASKET_HALF_WIDTH, percent));
    simRef.current.basketX = clamped;
    setBasketX(clamped);
  }

  function handlePointerMove(event: React.PointerEvent) {
    if (gameState !== "playing") return;
    moveBasketTo(event.clientX);
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    if (gameState !== "playing") return;
    if (event.key === "ArrowLeft") {
      const next = Math.max(BASKET_HALF_WIDTH, simRef.current.basketX - 6);
      simRef.current.basketX = next;
      setBasketX(next);
    } else if (event.key === "ArrowRight") {
      const next = Math.min(100 - BASKET_HALF_WIDTH, simRef.current.basketX + 6);
      simRef.current.basketX = next;
      setBasketX(next);
    }
  }

  function startGame() {
    simRef.current = {
      mangoes: [],
      score: 0,
      basketX: 50,
      lastSpawn: 0,
      startTime: performance.now(),
    };
    setScore(0);
    setBasketX(50);
    setMangoes([]);
    setTimeLeft(GAME_DURATION);
    setGameState("playing");

    const tick = (now: number) => {
      const sim = simRef.current;
      const elapsed = now - sim.startTime;
      const remaining = GAME_DURATION - elapsed / 1000;

      if (remaining <= 0) {
        setScore(sim.score);
        setTimeLeft(0);
        setMangoes([]);
        setGameState("over");
        rafRef.current = null;
        return;
      }

      if (now - sim.lastSpawn > SPAWN_INTERVAL_MS) {
        sim.lastSpawn = now;
        idCounterRef.current += 1;
        const [min, max] = FALL_MS_RANGE;
        sim.mangoes.push({
          id: idCounterRef.current,
          x: 10 + Math.random() * 80,
          bornAt: now,
          fallMs: min + Math.random() * (max - min),
          resolved: false,
        });
      }

      const nextMangoes: MangoSim[] = [];
      for (const mango of sim.mangoes) {
        const progress = (now - mango.bornAt) / mango.fallMs;

        if (!mango.resolved && progress >= 0.85 && progress < 1) {
          if (Math.abs(mango.x - sim.basketX) < CATCH_RADIUS) {
            sim.score += 1;
            continue;
          }
        }

        if (progress >= 1) continue;
        nextMangoes.push(mango);
      }
      sim.mangoes = nextMangoes;

      setScore(sim.score);
      setTimeLeft(Math.max(0, remaining));
      setMangoes(sim.mangoes.map((m) => ({ id: m.id, x: m.x, progress: (now - m.bornAt) / m.fallMs })));

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-4 flex items-center justify-between text-sm text-ink/70">
        <span>⏱ 剩餘秒數：{Math.ceil(timeLeft)}</span>
        <span>🥭 得分：{score}</span>
      </div>

      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        className="relative h-[420px] touch-none overflow-hidden rounded-sm border border-ink/10 bg-paper/60 outline-none select-none sm:h-[480px]"
      >
        {mangoes.map((mango) => (
          <span
            key={mango.id}
            className="absolute -translate-x-1/2 text-3xl"
            style={{ left: `${mango.x}%`, top: `${mango.progress * 88}%` }}
          >
            🥭
          </span>
        ))}

        {gameState === "playing" && (
          <span
            className="absolute bottom-3 -translate-x-1/2 text-4xl"
            style={{ left: `${basketX}%` }}
          >
            🧺
          </span>
        )}

        {gameState === "idle" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center">
            <span className="text-5xl">🥭</span>
            <h2 className="font-serif text-2xl font-semibold text-ink">接芒果小遊戲</h2>
            <p className="max-w-xs text-sm leading-relaxed text-ink/60">
              移動滑鼠或手指控制籃子，接住掉下來的芒果！限時 15 秒，看你能接到幾顆。
            </p>
            <button
              type="button"
              onClick={startGame}
              className="rounded-sm bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent"
            >
              開始遊戲
            </button>
          </div>
        )}

        {gameState === "over" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-paper/90 p-8 text-center backdrop-blur-sm">
            <span className="text-5xl">🎉</span>
            <h2 className="font-serif text-2xl font-semibold text-ink">遊戲結束！</h2>
            <p className="text-ink/70">
              你接到了 <span className="font-serif text-2xl font-semibold text-ink">{score}</span> 顆芒果
            </p>
            <p className="max-w-xs text-sm text-ink/60">{resultMessage(score)}</p>
            <button
              type="button"
              onClick={startGame}
              className="rounded-sm bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent"
            >
              再玩一次
            </button>
          </div>
        )}
      </div>

      <p className="mt-4 text-center text-xs text-ink/40">
        電腦：移滑鼠或按方向鍵 ←→ 移動籃子．手機：直接用手指拖曳
      </p>
    </div>
  );
}
