import type { RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/animations/media";
import { PANEL_MOTION } from "@/lib/world-config";

gsap.registerPlugin(useGSAP);

/** Backdrop fades; the card also scales and slides unless motion is reduced. */
export function usePanelMotion(
  backdrop: RefObject<HTMLElement | null>,
  card: RefObject<HTMLElement | null>,
  open: boolean,
  onExited: () => void,
) {
  useGSAP(
    () => {
      const reduce = prefersReducedMotion();
      const { fromScale, fromY, reducedFade } = PANEL_MOTION;
      const away = reduce
        ? { opacity: 0 }
        : { opacity: 0, scale: fromScale, y: fromY };
      const shared = {
        duration: reduce ? reducedFade : PANEL_MOTION[open ? "open" : "close"],
        ease: open ? "power3.out" : "power3.in",
        overwrite: true,
      } as const;

      if (open) {
        const here = reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 };
        gsap.fromTo(
          backdrop.current,
          { opacity: 0 },
          { opacity: 1, ...shared },
        );
        gsap.fromTo(card.current, away, { ...here, ...shared });
      } else {
        gsap.to(backdrop.current, { opacity: 0, ...shared });
        gsap.to(card.current, { ...away, ...shared, onComplete: onExited });
      }
    },
    { dependencies: [open] },
  );
}
