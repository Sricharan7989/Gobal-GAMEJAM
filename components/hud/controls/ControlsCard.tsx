import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/animations/media";
import { controlsCard } from "@/lib/content";
import { useControlsCard } from "@/lib/controls-card";
import { CONTROLS_CARD } from "@/lib/world-config";
import KeyCap from "./KeyCap";

gsap.registerPlugin(useGSAP);

/** Cut like the station plaques: carved stone with a gold title. */
export default function ControlsCard() {
  const card = useRef<HTMLDivElement>(null);
  const open = useControlsCard((state) => state.mode !== null);

  useGSAP(
    () => {
      const slide = prefersReducedMotion() ? 0 : CONTROLS_CARD.slide;
      if (open) gsap.set(card.current, { y: slide });
      gsap.to(card.current, {
        autoAlpha: open ? 1 : 0,
        y: open ? 0 : slide,
        duration: CONTROLS_CARD.fade,
        overwrite: true,
        onComplete: open ? undefined : useControlsCard.getState().gone,
      });
    },
    { dependencies: [open] },
  );

  return (
    <div
      ref={card}
      role="region"
      aria-label={controlsCard.title}
      className="pointer-events-none invisible fixed bottom-16 left-4 z-50 w-80 rounded-md border border-base bg-raised/90 p-4 opacity-0 shadow-[inset_0_1px_0_var(--border-color-base),inset_0_0_14px_var(--background-color-base)]"
    >
      <h2 className="font-display text-sm font-semibold tracking-[0.22em] text-accent uppercase">
        {controlsCard.title}
      </h2>
      <dl className="mt-3 space-y-2">
        {controlsCard.rows.map(({ action, keys }) => (
          <div key={action} className="flex items-center justify-between gap-3">
            <dt className="flex flex-wrap items-center gap-1">
              {keys.map((group, index) => (
                <span key={group.join()} className="flex items-center gap-0.5">
                  {index > 0 && (
                    <span className="mr-0.5 text-xs text-lo">
                      {controlsCard.or}
                    </span>
                  )}
                  {group.map((label) => (
                    <KeyCap key={label} label={label} />
                  ))}
                </span>
              ))}
            </dt>
            <dd className="text-xs text-hi">{action}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
