import type { RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { withMotion, type Motion } from "./media";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

function buildReveal(
  root: Element,
  eyebrow: Element,
  split: SplitText,
  time: Motion["time"],
) {
  // Room for descenders, which a tight mask would clip.
  split.masks.forEach((mask) =>
    mask.classList.add("pb-[0.15em]", "-mb-[0.15em]"),
  );

  return (
    gsap
      .timeline({
        scrollTrigger: {
          trigger: root,
          start: "clamp(top 80%)",
          once: true,
        },
        // Restore plain text so it reflows normally from here on.
        onComplete: () => {
          split.revert();
        },
      })
      .fromTo(
        eyebrow,
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: time(0.5) },
        0,
      )
      // Past 100 so nothing peeks into the descender padding.
      .from(
        split.words,
        {
          yPercent: 120,
          duration: time(0.7),
          stagger: time(0.04),
          ease: "power3.out",
        },
        time(0.1),
      )
  );
}

export function useHeadingReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const eyebrow = root.querySelector("[data-eyebrow]");
      const title = root.querySelector("[data-title]");
      if (!eyebrow || !title) return;

      withMotion(({ time }) => {
        // autoSplit re-splits the lines if fonts load or the width changes.
        const split = SplitText.create(title, {
          type: "words,lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) => buildReveal(root, eyebrow, self, time),
        });

        return () => {
          split.revert();
        };
      });
    },
    { scope },
  );
}
