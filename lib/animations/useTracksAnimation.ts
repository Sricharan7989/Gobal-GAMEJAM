import type { RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { MOTION } from "./media";
import { revealOnScroll } from "./reveal";

gsap.registerPlugin(useGSAP);

const MAX_TILT = 8;
const TILT = `(min-width: 768px) and (hover: hover) and (pointer: fine) and ${MOTION}`;

/** Tilts [data-tilt] towards the cursor; the untilted parent takes the events. */
function addTilt(card: Element) {
  const face = card.querySelector("[data-tilt]");
  if (!(card instanceof HTMLElement) || !face) return () => {};

  gsap.set(face, { transformPerspective: 800 });
  const vars = { duration: 0.4, ease: "power3" };
  const rotateX = gsap.quickTo(face, "rotationX", vars);
  const rotateY = gsap.quickTo(face, "rotationY", vars);

  const onMove = (event: PointerEvent) => {
    const box = card.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    rotateX(-y * 2 * MAX_TILT);
    rotateY(x * 2 * MAX_TILT);
  };
  const reset = () => {
    rotateX(0);
    rotateY(0);
  };

  card.addEventListener("pointermove", onMove);
  card.addEventListener("pointerleave", reset);
  return () => {
    card.removeEventListener("pointermove", onMove);
    card.removeEventListener("pointerleave", reset);
  };
}

export function useTracksAnimation(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const q = gsap.utils.selector(scope);
      const mm = gsap.matchMedia();

      mm.add(MOTION, () => {
        revealOnScroll(
          q("[data-track]"),
          { y: 60 },
          { stagger: 0.12, ease: "power3.out" },
        );
      });

      mm.add(TILT, () => {
        const removers = q("[data-track]").map(addTilt);
        return () => removers.forEach((remove) => remove());
      });
    },
    { scope },
  );
}
