import type { RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { withMotion } from "./media";
import { revealOnScroll } from "./reveal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Loops the doubled track by half its width; eases to a stop on hover. */
function addMarquee(viewport: Element, track: Element) {
  const loop = gsap
    .timeline({ repeat: -1 })
    .fromTo(
      track,
      { xPercent: 0 },
      { xPercent: -50, duration: 30, ease: "none" },
    );

  const idle = (self: ScrollTrigger) => {
    loop.paused(!self.isActive);
    gsap.set(track, { willChange: self.isActive ? "transform" : "auto" });
  };
  ScrollTrigger.create({
    trigger: viewport,
    start: "top bottom",
    end: "bottom top",
    onToggle: idle,
    onRefresh: idle,
  });

  const ease = (timeScale: number) =>
    gsap.to(loop, { timeScale, duration: 0.4, overwrite: true });
  const slow = () => ease(0);
  const resume = () => ease(1);
  // Keyboard focus can land on a card that has scrolled out of the window.
  const showFocused = (event: Event) => {
    const target = event.target instanceof Element ? event.target : null;
    const item = target?.closest("li");
    if (item && track instanceof HTMLElement && target?.matches(":focus-visible")) {
      loop.progress(item.offsetLeft / (track.scrollWidth / 2));
    }
    loop.timeScale(0);
  };
  const events = [
    ["pointerenter", slow],
    ["pointerleave", resume],
    ["focusin", showFocused],
    ["focusout", resume],
  ] as const;

  events.forEach(([name, handler]) =>
    viewport.addEventListener(name, handler),
  );
  return () =>
    events.forEach(([name, handler]) =>
      viewport.removeEventListener(name, handler),
    );
}

export function useSponsorsAnimation(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const q = gsap.utils.selector(scope);

      withMotion(({ time }) => {
        const stopReveal = revealOnScroll(time, q("[data-tier]"), { y: 40 }, {
          stagger: 0.12,
        });
        const [viewport] = q("[data-marquee]");
        const [track] = q(".marquee-track");
        // The one loop that also runs on small screens.
        const stopMarquee =
          viewport && track ? addMarquee(viewport, track) : undefined;

        return () => {
          stopReveal();
          stopMarquee?.();
        };
      });
    },
    { scope },
  );
}
