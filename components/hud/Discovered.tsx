"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/animations/media";
import { world } from "@/lib/content";
import { useWorldStore } from "@/lib/store";
import { DISCOVERY_CELEBRATION, STATION_COUNT } from "@/lib/world-config";

gsap.registerPlugin(useGSAP);

export default function Discovered() {
  const badge = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLSpanElement>(null);
  const found = useWorldStore((state) => state.visitedStationIds.length);
  const complete = found >= STATION_COUNT;

  useGSAP(
    () => {
      if (!complete) return;
      const { scale, grow, settle, rest } = DISCOVERY_CELEBRATION;
      if (prefersReducedMotion()) {
        gsap.to(glow.current, { opacity: rest });
        return;
      }
      gsap
        .timeline()
        .to(badge.current, { scale, duration: grow, ease: "back.out(2)" })
        .to(glow.current, { opacity: 1, duration: grow }, 0)
        .to(badge.current, { scale: 1, duration: settle, ease: "power2.inOut" })
        .to(glow.current, { opacity: rest, duration: settle }, "<");
    },
    { dependencies: [complete] },
  );

  return (
    <div
      ref={badge}
      role="status"
      className={`pointer-events-none fixed top-40 left-4 z-40 origin-top-left rounded-md border bg-raised px-4 py-3 font-mono text-sm tabular-nums ${complete ? "border-accent text-accent" : "border-base text-lo"}`}
    >
      <span
        ref={glow}
        aria-hidden="true"
        className="accent-glow absolute inset-0 rounded-md opacity-0"
      />
      {world.discovered
        .replace("{found}", String(found))
        .replace("{total}", String(STATION_COUNT))}
    </div>
  );
}
