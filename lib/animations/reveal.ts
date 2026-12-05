import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Motion } from "./media";

gsap.registerPlugin(ScrollTrigger);

interface RevealOptions {
  start?: string;
  stagger?: number;
  ease?: string;
}

/**
 * Hides the targets, then reveals each group as it scrolls into view, once.
 * Elements already above the viewport on load are revealed straight away.
 * Returns a cleanup for the tweens, which are created outside the context.
 */
export function revealOnScroll(
  time: Motion["time"],
  targets: Element[],
  from: gsap.TweenVars = { y: 40 },
  { start = "top 85%", stagger = 0, ease = "power2.out" }: RevealOptions = {},
) {
  if (targets.length === 0) return () => {};

  gsap.set(targets, { ...from, opacity: 0 });
  ScrollTrigger.batch(targets, {
    // clamp keeps the start reachable for elements at the very page bottom.
    start: `clamp(${start})`,
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        x: 0,
        y: 0,
        scale: 1,
        opacity: 1,
        duration: time(0.6),
        stagger: time(stagger),
        ease,
        overwrite: true,
      }),
  });

  return () => {
    gsap.killTweensOf(targets);
  };
}
