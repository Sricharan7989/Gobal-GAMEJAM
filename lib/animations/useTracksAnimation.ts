import type { RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { withMotion } from "./media";
import { revealOnScroll } from "./reveal";

gsap.registerPlugin(useGSAP);

const MAX_TILT = 8;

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
  // Promoted to its own layer only while it can move.
  const settle = gsap
    .delayedCall(0.5, () => {
      gsap.set(face, { willChange: "auto" });
    })
    .pause();
  const onEnter = () => {
    settle.pause();
    gsap.set(face, { willChange: "transform" });
  };
  const reset = () => {
    rotateX(0);
    rotateY(0);
    settle.restart(true);
  };

  card.addEventListener("pointerenter", onEnter);
  card.addEventListener("pointermove", onMove);
  card.addEventListener("pointerleave", reset);
  return () => {
    card.removeEventListener("pointerenter", onEnter);
    card.removeEventListener("pointermove", onMove);
    card.removeEventListener("pointerleave", reset);
  };
}

export function useTracksAnimation(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const q = gsap.utils.selector(scope);
      withMotion(({ hasCursor, time }) => {
        const cards = q("[data-track]");
        const stopReveal = revealOnScroll(
          time,
          cards,
          { y: 60 },
          { stagger: 0.12, ease: "power3.out" },
        );
        const removers = hasCursor ? cards.map(addTilt) : [];

        return () => {
          stopReveal();
          removers.forEach((remove) => remove());
        };
      });
    },
    { scope },
  );
}
