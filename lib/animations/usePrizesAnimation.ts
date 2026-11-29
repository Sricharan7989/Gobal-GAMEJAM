import type { RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { formatRupees } from "@/lib/format";
import { countUpOnEnter } from "./countUp";
import { MOTION } from "./media";
import { revealOnScroll } from "./reveal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function usePrizesAnimation(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const q = gsap.utils.selector(scope);

      gsap.matchMedia().add(MOTION, () => {
        const [podium] = q("[data-podium]");
        // Source order is 1st, 2nd, 3rd.
        const [first, ...runnersUp] = q("[data-podium-step]");

        gsap.set([first, ...runnersUp], {
          scaleY: 0,
          transformOrigin: "bottom",
        });
        const rise = { scaleY: 1, duration: 0.7, ease: "back.out(1.4)" };
        gsap
          .timeline({
            scrollTrigger: {
              trigger: podium,
              start: "clamp(top 80%)",
              once: true,
            },
          })
          .to(runnersUp, rise, 0)
          .to(first, rise, 0.2);

        gsap.to(q("[data-glow]"), {
          opacity: 1,
          duration: 1.8,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          // Idle while off screen.
          scrollTrigger: {
            trigger: podium,
            toggleActions: "play pause resume pause",
          },
        });

        revealOnScroll(q("[data-chip]"), { scale: 0.9 }, { stagger: 0.1 });

        // Triggered by the untransformed list: scaled steps measure wrongly.
        const restores = q("[data-count-group]").flatMap((group) =>
          gsap.utils
            .toArray<HTMLElement>("[data-count]", group)
            .map((node) => countUpOnEnter(group, () => node, formatRupees)),
        );

        return () => restores.forEach((restore) => restore());
      });
    },
    { scope },
  );
}
