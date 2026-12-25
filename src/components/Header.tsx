"use client";

import Link from "next/link";
import { useState } from "react";

const navItems = [
  { href: "/#varieties", label: "芒果品種" },
  { href: "/blog", label: "芒果知識" },
  { href: "/game", label: "小遊戲" },
  { href: "/#about", label: "果園故事" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <Link href="/#hero" className="flex flex-col leading-none">
          <span className="text-[10px] font-medium tracking-[0.3em] text-ink/50 uppercase">Tainan · Yujing</span>
          <span className="font-serif text-2xl font-semibold tracking-wide text-ink">芒果本舖</span>
        </Link>

        <nav className="hidden items-center gap-10 text-sm text-ink/70 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="group relative py-1">
              {item.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
          <Link
            href="/#notify"
            className="rounded-sm bg-ink px-4 py-2 text-xs font-medium tracking-wide text-paper transition-colors hover:bg-accent"
          >
            搶先預約
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label="開啟選單"
          aria-expanded={open}
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span className={`h-px w-5 bg-ink transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-px w-5 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`h-px w-5 bg-ink transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-ink/10 bg-paper px-6 py-4 md:hidden">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-sm px-2 py-2.5 text-sm text-ink/80"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#notify"
            onClick={() => setOpen(false)}
            className="mt-1 rounded-sm bg-ink px-2 py-2.5 text-center text-sm font-medium text-paper"
          >
            搶先預約
          </Link>
        </nav>
      )}
    </header>
  );
}
