"use client";

import type { ReactNode } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

type FadeInSectionProps = {
  id?: string;
  className?: string;
  children: ReactNode;
};

export default function FadeInSection({
  id,
  className = "",
  children,
}: FadeInSectionProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.08 });

  return (
    <section
      ref={ref}
      id={id}
      className={`scrollFadeSection ${isVisible ? "scrollFadeSectionVisible" : ""} ${className}`}
    >
      {children}
    </section>
  );
}
