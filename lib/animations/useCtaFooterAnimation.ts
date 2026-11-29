import type { RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { countUpOnEnter } from "./countUp";
import { withMotion, type Motion } from "./media";
import { revealOnScroll } from "./reveal";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const CHAR_STEP = 0.02;

function buildCharReveal(
  title: Element,
  split: SplitText,
  time: Motion["time"],
) {
  const timeline = gsap.timeline({
    scrollTrigger: { trigger: title, start: "clamp(top 80%)", once: true },
    onComplete: () => {
      split.revert();
    },
  });

  // One tween per word keeps each stagger small on a long headline.
  let offset = 0;
  split.words.forEach((word) => {
    const chars = split.chars.filter((char) => word.contains(char));
    timeline.from(
      chars,
      { scale: 0.8, opacity: 0, duration: time(0.4), stagger: time(CHAR_STEP) },
      offset * time(CHAR_STEP),
    );
    offset += chars.length;
  });

  return timeline;
}

export function useCtaFooterAnimation(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const q = gsap.utils.selector(scope);

      withMotion(({ time }) => {
        const [title] = q("[data-cta-title]");
        const split = SplitText.create(title, {
          type: "words,chars",
          autoSplit: true,
          onSplit: (self) => buildCharReveal(title, self, time),
        });

        // The wrapper is always present; the number streams in inside it.
        const [availability] = q("[data-availability]");
        const restoreCount = countUpOnEnter(
          availability,
          () => availability.querySelector<HTMLElement>("[data-count]"),
          String,
          time(1.4),
        );

        const stopReveal = revealOnScroll(
          time,
          q("[data-footer-column]"),
          { y: 30 },
          { start: "top 95%", stagger: 0.1 },
        );

        return () => {
          split.revert();
          restoreCount();
          stopReveal();
        };
      });
    },
    { scope },
  );
}
