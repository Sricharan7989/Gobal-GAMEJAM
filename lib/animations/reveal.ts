import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Hides the targets, then reveals each group as it scrolls into view, once.
 * Elements already above the viewport on load are revealed straight away.
 */
export function revealOnScroll(
  targets: Element[],
  from: gsap.TweenVars = { y: 40 },
  { start = "top 85%", ...to }: gsap.TweenVars & { start?: string } = {},
) {
  if (targets.length === 0) return;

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
        duration: 0.6,
        ease: "power2.out",
        ...to,
        overwrite: true,
      }),
  });
}
