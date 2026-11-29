import type { RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DESKTOP_MOTION, MOBILE_MOTION, MOTION } from "./media";
import { revealOnScroll } from "./reveal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function useAboutAnimation(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const q = gsap.utils.selector(scope);
      const mm = gsap.matchMedia();

      mm.add(DESKTOP_MOTION, () => {
        const [image] = q("[data-about-image]");
        gsap.fromTo(
          image,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            // Ends early enough that a nav jump lands on the full image.
            scrollTrigger: {
              trigger: image,
              start: "top 85%",
              end: "top 35%",
              scrub: true,
            },
          },
        );
      });

      mm.add(MOBILE_MOTION, () => {
        revealOnScroll(q("[data-about-image]"), {});
      });

      mm.add(MOTION, () => {
        revealOnScroll(q("[data-about-text]"), { y: 40 }, { stagger: 0.1 });

        const [list] = q("[data-about-list]");
        gsap
          .timeline({
            scrollTrigger: {
              trigger: list,
              start: "clamp(top 85%)",
              once: true,
            },
          })
          .from(q("[data-bullet-marker]"), {
            scale: 0,
            duration: 0.3,
            stagger: 0.1,
            ease: "back.out(2)",
          })
          .from(
            q("[data-bullet-text]"),
            { x: -12, opacity: 0, duration: 0.4, stagger: 0.1 },
            0.15,
          );
      });
    },
    { scope },
  );
}
