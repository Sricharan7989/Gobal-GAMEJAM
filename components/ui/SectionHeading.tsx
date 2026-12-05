"use client";

import { useRef } from "react";
import { useHeadingReveal } from "@/lib/animations/useHeadingReveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: SectionHeadingProps) {
  const scope = useRef<HTMLDivElement>(null);
  useHeadingReveal(scope);
  const centered = align === "center";

  return (
    <div ref={scope} className={centered ? "text-center" : undefined}>
      {/* w-fit so the clip wipe spans the text, not the whole column. */}
      <p
        data-eyebrow
        className={`w-fit font-mono text-sm uppercase tracking-widest text-accent ${centered ? "mx-auto" : ""}`}
      >
        {eyebrow}
      </p>
      <h2 data-title className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-lg text-lo">{subtitle}</p>}
    </div>
  );
}
