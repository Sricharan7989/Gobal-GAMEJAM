"use client";

import { useRef, useState, type ComponentType } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useControlsCard } from "@/lib/controls-card";
import { HINTS } from "@/lib/world-config";
import InteractHint from "./InteractHint";
import MoveHint from "./MoveHint";
import PathHint from "./PathHint";
import { useHintSequence, type HintId } from "./useHintSequence";

gsap.registerPlugin(useGSAP);

const VIEWS: Record<HintId, ComponentType> = {
  move: MoveHint,
  path: PathHint,
  interact: InteractHint,
};

/** One slot: the old hint fades out completely before the next fades in. */
export default function Hints() {
  const box = useRef<HTMLDivElement>(null);
  const wanted = useHintSequence();
  // Gone at once, not faded, so it never shows alongside the card.
  const covered = useControlsCard((state) => state.onScreen);
  const [shown, setShown] = useState<HintId | null>(null);
  if (!shown && wanted) setShown(wanted);

  useGSAP(
    () => {
      if (!shown) return;
      const leaving = wanted !== shown;
      gsap.to(box.current, {
        autoAlpha: leaving ? 0 : 1,
        duration: HINTS.fade,
        overwrite: true,
        onComplete: leaving ? () => setShown(null) : undefined,
      });
    },
    { dependencies: [wanted, shown] },
  );

  const View = shown ? VIEWS[shown] : null;

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-40 flex flex-col items-center justify-end pb-24 ${covered ? "hidden" : ""}`}
    >
      <div
        ref={box}
        role="status"
        className="invisible flex flex-col items-center gap-3 opacity-0"
      >
        {View && <View />}
      </div>
    </div>
  );
}
