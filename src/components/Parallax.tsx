"use client";

import type { ReactNode } from "react";

import { useParallax } from "@/lib/useParallax";

type Props = {
  speed?: number;
  className?: string;
  children: ReactNode;
};

export default function Parallax({ speed = 0.15, className = "", children }: Props) {
  const ref = useParallax<HTMLDivElement>(speed);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}
