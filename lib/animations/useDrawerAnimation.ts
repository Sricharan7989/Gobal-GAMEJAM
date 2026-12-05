import { useRef, type RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import { withMotion } from "./media";

gsap.registerPlugin(useGSAP);

export function useDrawerAnimation(
  scope: RefObject<HTMLElement | null>,
  open: boolean,
) {
  // Stays null under reduced motion, where the drawer just shows and hides.
  const timeline = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      withMotion(({ time }) => {
        timeline.current = gsap
          .timeline({
            paused: true,
            onReverseComplete: () => {
              gsap.set(scope.current, { visibility: "hidden" });
            },
          })
          .fromTo(
            "[data-drawer-backdrop]",
            { opacity: 0 },
            { opacity: 1, duration: 0.3 },
            0,
          )
          .fromTo(
            "[data-drawer-panel]",
            { xPercent: 100 },
            { xPercent: 0, duration: 0.35, ease: "power3.out" },
            0,
          )
          .fromTo(
            "[data-drawer-item]",
            { x: 40, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.25, stagger: 0.06 },
            0.2,
          );
        timeline.current.timeScale(1 / time(1));

        return () => {
          timeline.current = null;
        };
      });
    },
    { scope },
  );

  useGSAP(
    () => {
      if (open) {
        gsap.set(scope.current, { visibility: "visible" });
        timeline.current?.play();
      } else if (timeline.current) {
        timeline.current.reverse();
      } else {
        gsap.set(scope.current, { visibility: "hidden" });
      }
    },
    { scope, dependencies: [open] },
  );
}
