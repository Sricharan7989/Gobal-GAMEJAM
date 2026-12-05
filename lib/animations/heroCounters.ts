import gsap from "gsap";
import { formatCount } from "@/lib/format";

/**
 * Adds one count-up per stat tile and returns a function restoring the final
 * values. The value node is looked up on every frame because live stats can
 * stream in after the timeline has been built.
 */
export function addCounters(
  timeline: gsap.core.Timeline,
  tiles: Element[],
  at: number,
) {
  const finishers = tiles.map((tile, index) => {
    const state = { progress: 0 };
    const write = (progress: number) => {
      const node = tile.querySelector<HTMLElement>("[data-count]");
      if (!node?.firstChild) return;
      const { value, prefix, suffix } = node.dataset;
      // nodeValue keeps React's own text node in place.
      node.firstChild.nodeValue = formatCount(
        Number(value) * progress,
        prefix,
        suffix,
      );
    };

    write(0);
    timeline.to(
      state,
      {
        progress: 1,
        duration: 1.4,
        ease: "power1.out",
        onUpdate: () => write(state.progress),
      },
      at + index * 0.1,
    );

    return () => write(1);
  });

  return () => finishers.forEach((finish) => finish());
}
