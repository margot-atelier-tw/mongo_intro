"use client";

import { useState } from "react";

import { useName } from "@/components/NameProvider";

export default function WelcomeBanner() {
  const { name } = useName();
  const [dismissed, setDismissed] = useState(false);

  if (!name || dismissed) return null;

  return (
    <div className="flex items-center justify-center gap-3 bg-ink px-6 py-2 text-xs text-paper sm:text-sm">
      <span>
        嗨，{name}！歡迎來到芒果本舖呦 🥭
      </span>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="關閉"
        className="text-paper/60 hover:text-paper"
      >
        ✕
      </button>
    </div>
  );
}
