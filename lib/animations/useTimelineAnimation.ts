import type { RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { withMotion } from "./media";
import { revealOnScroll } from "./reveal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Scrubs the line down the schedule and pops each dot as the tip reaches it. */
function growLine(section: HTMLElement) {
  const line = section.querySelector<HTMLElement>(".timeline-line");
  if (!line) return;

  const dots = gsap.utils.toArray<HTMLElement>("[data-timeline-dot]", section);
  const pops = dots.map((dot) =>
    gsap.fromTo(
      dot,
      { scale: 0 },
      { scale: 1, duration: 0.4, ease: "back.out(3)", paused: true },
    ),
  );

  // Line progress at which the tip reaches each dot. offset* ignores transforms.
  let marks: number[] = [];
  const measure = () => {
    marks = dots.map((dot) => {
      const item = dot.offsetParent;
      const itemTop = item instanceof HTMLElement ? item.offsetTop : 0;
      const center = itemTop + dot.offsetTop + dot.offsetHeight / 2;
      return center / line.offsetHeight;
    });
  };
  const sync = (progress: number) =>
    marks.forEach((mark, i) => {
      if (progress >= mark) pops[i].play();
      else pops[i].reverse();
    });

  gsap.fromTo(
    line,
    { scaleY: 0, transformOrigin: "top" },
    {
      scaleY: 1,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top 70%",
        end: "bottom 80%",
        scrub: true,
        onUpdate: (self) => sync(self.progress),
        onRefresh: (self) => {
          measure();
          sync(self.progress);
        },
      },
    },
  );
}

export function useTimelineAnimation(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const section = scope.current;
      if (!section) return;
      const q = gsap.utils.selector(section);
      withMotion(({ isDesktop, time }) => {
        const cleanups = [
          revealOnScroll(time, q("[data-timeline-text]"), { x: -40 }, {
            stagger: 0.1,
          }),
        ];
        if (isDesktop) growLine(section);
        else {
          const marks = q(".timeline-line, [data-timeline-dot]");
          cleanups.push(revealOnScroll(time, marks, {}));
        }

        q("[data-day-divider]").forEach((divider) => {
          gsap.from(divider, {
            scaleX: 0,
            duration: time(0.5),
            ease: "power2.out",
            scrollTrigger: {
              trigger: divider,
              start: "clamp(top 85%)",
              once: true,
            },
          });
        });

        return () => cleanups.forEach((cleanup) => cleanup());
      });
    },
    { scope },
  );
}
