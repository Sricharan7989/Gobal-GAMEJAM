import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Must match the 48px cell of the hero-floor utility for a seamless loop.
const GRID_CELL = 48;

/** The hero's infinite loops and scroll-linked exit, left out below 768px. */
export function addDesktopExtras(
  section: HTMLElement,
  q: gsap.utils.SelectorFunc,
) {
  const [plane] = q('[data-hero="plane"]');
  const grid = gsap.fromTo(
    plane,
    { y: 0 },
    { y: GRID_CELL, duration: 1.2, ease: "none", repeat: -1 },
  );
  const idle = (self: ScrollTrigger) => {
    grid.paused(!self.isActive);
    gsap.set(plane, { willChange: self.isActive ? "transform" : "auto" });
  };
  ScrollTrigger.create({
    trigger: section,
    start: "top bottom",
    end: "bottom top",
    onToggle: idle,
    onRefresh: idle,
  });

  gsap.fromTo(
    q('[data-hero="arrow"]'),
    { y: 0 },
    {
      y: 8,
      delay: 2,
      duration: 0.7,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    },
  );

  gsap
    .timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    })
    .to(q('[data-exit="headline"]'), { y: -80, opacity: 0 }, 0)
    .to(q('[data-exit="stats"]'), { y: -40 }, 0)
    .to(q('[data-exit="grid"]'), { opacity: 0.2 }, 0);
}
