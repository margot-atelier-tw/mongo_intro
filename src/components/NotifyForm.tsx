"use client";

import { useState } from "react";

export default function NotifyForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex items-center gap-3 rounded-sm border border-accent/30 bg-accent/10 px-6 py-4 text-sm text-ink">
        <span className="text-lg">✓</span>
        謝謝留言！請耐心等待我們的好消息 🥭
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-start">
      <input
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="your@email.com"
        className="w-full flex-1 border border-ink/15 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink/35 focus:border-accent focus:outline-none"
      />
      <button
        type="submit"
        className="rounded-sm bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent"
      >
        搶先登記
      </button>
    </form>
  );
}
