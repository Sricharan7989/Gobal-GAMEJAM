import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { world } from "@/lib/content";
import type { LAMPS } from "@/lib/lantern-path";
import { LAMP_CARD_FADE } from "@/lib/world-config";

interface LampCardBodyProps {
  entry: (typeof LAMPS)[number];
  /** The lamp being read, or -1. The card may still be showing the last one. */
  target: number;
  visible: boolean;
  onHidden: () => void;
}

export default function LampCardBody({
  entry,
  target,
  visible,
  onHidden,
}: LampCardBodyProps) {
  const card = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.to(card.current, {
        autoAlpha: visible ? 1 : 0,
        y: visible ? 0 : 8,
        duration: LAMP_CARD_FADE,
        overwrite: true,
        onComplete: visible ? undefined : onHidden,
      });
    },
    // target is here so that a hidden card hears about the next lamp too.
    { dependencies: [visible, entry.id, target] },
  );

  return (
    // Anchored by its bottom centre, so a long description grows upward.
    <div className="w-72 -translate-x-1/2 -translate-y-full">
      <div
        ref={card}
        role="status"
        className="invisible rounded-md border border-base bg-raised p-3 opacity-0"
      >
        <p className="font-mono text-xs text-accent">
          {entry.dayLabel} · {entry.time}
        </p>
        <h3 className="mt-1 font-display text-sm font-semibold text-hi">
          {entry.title}
        </h3>
        <p className="mt-1 text-xs text-lo">{entry.description}</p>
        <p className="mt-2 flex items-center gap-2 text-xs text-lo">
          <kbd className="rounded-sm border border-accent px-2 font-mono text-accent">
            {world.interactKey}
          </kbd>
          {world.fullSchedule}
        </p>
      </div>
    </div>
  );
}
