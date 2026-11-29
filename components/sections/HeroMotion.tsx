"use client";

import { useCallback, useRef, useState, type ReactNode } from "react";
import { useHeroTimeline } from "@/lib/animations/useHeroTimeline";
import HeroBoot from "./HeroBoot";

export default function HeroMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLElement>(null);
  const [bootDone, setBootDone] = useState(false);
  const finishBoot = useCallback(() => setBootDone(true), []);

  useHeroTimeline(scope, bootDone);

  return (
    <>
      <section
        ref={scope}
        id="home"
        className="relative isolate flex min-h-svh flex-col overflow-clip"
      >
        {children}
      </section>
      {/* Outside the section: its stacking context would trap the overlay under the navbar. */}
      <HeroBoot onDone={finishBoot} />
    </>
  );
}
