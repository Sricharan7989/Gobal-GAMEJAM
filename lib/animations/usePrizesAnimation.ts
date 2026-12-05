import type { RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { formatRupees } from "@/lib/format";
import { countUpOnEnter } from "./countUp";
import { withMotion, type Motion } from "./media";
import { revealOnScroll } from "./reveal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Runners-up rise first, then 1st; plus the looping glow on 1st. */
function addPodium(q: gsap.utils.SelectorFunc, time: Motion["time"]) {
  const [podium] = q("[data-podium]");
  // Source order is 1st, 2nd, 3rd.
  const [first, ...runnersUp] = q("[data-podium-step]");

  gsap.set([first, ...runnersUp], { scaleY: 0, transformOrigin: "bottom" });
  const rise = { scaleY: 1, duration: time(0.7), ease: "back.out(1.4)" };
  gsap
    .timeline({
      scrollTrigger: { trigger: podium, start: "clamp(top 80%)", once: true },
    })
    .to(runnersUp, rise, 0)
    .to(first, rise, time(0.2));

  gsap.to(q("[data-glow]"), {
    opacity: 1,
    duration: 1.8,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
    // Idle while off screen.
    scrollTrigger: { trigger: podium, toggleActions: "play pause resume pause" },
  });
}

export function usePrizesAnimation(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const q = gsap.utils.selector(scope);

      withMotion(({ isDesktop, time }) => {
        const cleanups = [
          revealOnScroll(time, q("[data-chip]"), { scale: 0.9 }, {
            stagger: 0.1,
          }),
        ];
        // Stacked on small screens, so a shared podium rise would not read.
        if (isDesktop) addPodium(q, time);
        else cleanups.push(revealOnScroll(time, q("[data-podium-step]"), {}));

        // Triggered by the untransformed list: scaled steps measure wrongly.
        q("[data-count-group]").forEach((group) => {
          gsap.utils
            .toArray<HTMLElement>("[data-count]", group)
            .forEach((node) => {
              cleanups.push(
                countUpOnEnter(group, () => node, formatRupees, time(1.4)),
              );
            });
        });

        return () => cleanups.forEach((cleanup) => cleanup());
      });
    },
    { scope },
  );
}
