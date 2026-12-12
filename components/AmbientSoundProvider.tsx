"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useAmbientSound } from "@/hooks/useAmbientSound";

type AmbientSoundContextValue = ReturnType<typeof useAmbientSound>;

const AmbientSoundContext = createContext<AmbientSoundContextValue | null>(null);

export function AmbientSoundProvider({ children }: { children: ReactNode }) {
  const ambient = useAmbientSound();
  return (
    <AmbientSoundContext.Provider value={ambient}>
      {children}
    </AmbientSoundContext.Provider>
  );
}

export function useAmbientSoundContext() {
  const ctx = useContext(AmbientSoundContext);
  if (!ctx) {
    throw new Error(
      "useAmbientSoundContext must be used within an AmbientSoundProvider"
    );
  }
  return ctx;
}
