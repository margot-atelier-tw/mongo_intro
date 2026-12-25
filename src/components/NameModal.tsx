"use client";

import { useState } from "react";

import { useName } from "@/components/NameProvider";

export default function NameModal() {
  const { name, hydrated, setName } = useName();
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  if (!hydrated || name !== null) return null;

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) {
      setError("先告訴我們怎麼稱呼你吧！");
      return;
    }
    setName(trimmed);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="name-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/50 px-6 backdrop-blur-sm"
    >
      <div className="w-full max-w-sm border border-ink/10 bg-paper p-8 text-center">
        <span className="text-4xl">🥭</span>
        <h2 id="name-modal-title" className="mt-4 font-serif text-2xl font-semibold text-ink">
          歡迎來到芒果本舖
        </h2>
        <p className="mt-2 text-sm text-ink/60">在開始逛之前，想先知道怎麼稱呼你？</p>
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
          <input
            autoFocus
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
              setError("");
            }}
            placeholder="你的稱呼"
            className="w-full border border-ink/15 bg-paper px-4 py-3 text-center text-sm text-ink placeholder:text-ink/35 focus:border-accent focus:outline-none"
          />
          {error && <p className="text-xs text-accent">{error}</p>}
          <button
            type="submit"
            className="rounded-sm bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent"
          >
            開始逛逛
          </button>
        </form>
      </div>
    </div>
  );
}
