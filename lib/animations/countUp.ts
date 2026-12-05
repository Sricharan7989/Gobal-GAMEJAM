import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Counts a [data-value] node up from 0 when `trigger` enters the viewport.
 * The node is looked up on every frame because it may stream in late.
 * Returns a cleanup that restores the final value.
 */
export function countUpOnEnter(
  trigger: Element,
  getNode: () => HTMLElement | null,
  format: (value: number) => string,
  duration: number,
) {
  const state = { progress: 0 };
  let tween: gsap.core.Tween | undefined;

  const write = (progress: number) => {
    const node = getNode();
    if (!node?.firstChild) return;
    // nodeValue keeps React's own text node in place.
    node.firstChild.nodeValue = format(
      Math.round(Number(node.dataset.value) * progress),
    );
  };

  write(0);
  ScrollTrigger.create({
    trigger,
    start: "clamp(top 85%)",
    once: true,
    onEnter: () => {
      tween = gsap.to(state, {
        progress: 1,
        duration,
        ease: "power1.out",
        onUpdate: () => write(state.progress),
      });
    },
  });

  return () => {
    tween?.kill();
    write(1);
  };
}
