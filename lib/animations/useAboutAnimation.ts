import type { RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { withMotion } from "./media";
import { revealOnScroll } from "./reveal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function useAboutAnimation(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const q = gsap.utils.selector(scope);
      withMotion(({ isDesktop, time }) => {
        const image = q("[data-about-image]");
        const cleanups = [
          revealOnScroll(time, q("[data-about-text]"), { y: 40 }, {
            stagger: 0.1,
          }),
        ];

        if (isDesktop) {
          gsap.fromTo(
            image,
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "none",
              // Ends early enough that a nav jump lands on the full image.
              scrollTrigger: {
                trigger: image[0],
                start: "top 85%",
                end: "top 35%",
                scrub: true,
              },
            },
          );
        } else {
          cleanups.push(revealOnScroll(time, image, {}));
        }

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
            duration: time(0.3),
            stagger: time(0.1),
            ease: "back.out(2)",
          })
          .from(
            q("[data-bullet-text]"),
            { x: -12, opacity: 0, duration: time(0.4), stagger: time(0.1) },
            time(0.15),
          );

        return () => cleanups.forEach((cleanup) => cleanup());
      });
    },
    { scope },
  );
}
