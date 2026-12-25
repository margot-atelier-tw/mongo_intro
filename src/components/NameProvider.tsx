"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const STORAGE_KEY = "mango-honpo-name";

type NameContextValue = {
  name: string | null;
  hydrated: boolean;
  setName: (name: string) => void;
};

const NameContext = createContext<NameContextValue | null>(null);

export function NameProvider({ children }: { children: ReactNode }) {
  const [name, setNameState] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    // Reads persisted state from localStorage once on mount, after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (stored) setNameState(stored);
    setHydrated(true);
  }, []);

  function setName(newName: string) {
    setNameState(newName);
    window.localStorage.setItem(STORAGE_KEY, newName);
  }

  return <NameContext.Provider value={{ name, hydrated, setName }}>{children}</NameContext.Provider>;
}

export function useName() {
  const ctx = useContext(NameContext);
  if (!ctx) throw new Error("useName must be used within NameProvider");
  return ctx;
}
