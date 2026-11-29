import { useEffect, useState, type RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { addAmbient } from "./heroAmbient";
import { addCounters } from "./heroCounters";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const GRID_CELL = 48;
const MOTION = "(prefers-reduced-motion: no-preference)";

export function useHeroTimeline(
  scope: RefObject<HTMLElement | null>,
  bootDone: boolean,
) {
  const [fontsReady, setFontsReady] = useState(false);

  // SplitText measures glyphs, so it has to wait for the web fonts.
  useEffect(() => {
    let mounted = true;
    document.fonts.ready.then(() => {
      if (mounted) setFontsReady(true);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const start = bootDone && fontsReady;

  useGSAP(
    () => {
      const section = scope.current;
      if (!start || !section) return;

      const q = gsap.utils.selector(section);
      const part = (name: string) => q(`[data-hero="${name}"]`);
      const mm = gsap.matchMedia();

      // GSAP owns the hidden state from here. This must come before any
      // from() tween, or it would record opacity 0 as the destination.
      delete document.documentElement.dataset.intro;

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.from(q("[data-reveal]"), { opacity: 0, duration: 0.3 });
      });

      mm.add(MOTION, () => {
        const headline = new SplitText(part("headline"), {
          type: "words,chars",
        });
        const tagline = new SplitText(part("tagline"), { type: "words" });

        const grid = gsap.fromTo(
          part("plane"),
          { y: 0 },
          { y: GRID_CELL, duration: 1.2, ease: "none", repeat: -1 },
        );
        const idle = (self: ScrollTrigger) => grid.paused(!self.isActive);
        ScrollTrigger.create({
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          onToggle: idle,
          onRefresh: idle,
        });

        gsap.set(headline.chars, {
          transformOrigin: "50% 50% -60px",
          transformPerspective: 600,
        });

        const intro = gsap
          .timeline()
          .from(part("grid"), { opacity: 0, duration: 0.4 }, 0)
          .from(part("glow"), { scale: 0, duration: 0.4 }, 0)
          .from(
            headline.chars,
            {
              yPercent: 120,
              rotateX: -80,
              opacity: 0,
              duration: 0.8,
              stagger: 0.025,
              ease: "power4.out",
            },
            0.4,
          )
          .from(part("badge"), { y: 20, opacity: 0 }, 0.9)
          .from(tagline.words, { y: 20, opacity: 0, stagger: 0.03 }, 1)
          .from(part("meta"), { y: 20, opacity: 0 }, 1.2)
          .from(
            part("button"),
            { scale: 0.85, opacity: 0, stagger: 0.08, ease: "back.out(2)" },
            1.4,
          )
          .from(part("stat"), { y: 24, opacity: 0, stagger: 0.1 }, 1.6)
          .from(part("cue"), { opacity: 0 }, 2)
          .fromTo(
            part("arrow"),
            { y: 0 },
            { y: 8, duration: 0.7, ease: "sine.inOut", yoyo: true, repeat: -1 },
            2,
          );
        const restoreCounts = addCounters(intro, part("stat"), 1.6);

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

        return () => {
          headline.revert();
          tagline.revert();
          restoreCounts();
        };
      });

      mm.add(`(min-width: 1024px) and ${MOTION}`, () => addAmbient(q));
    },
    { scope, dependencies: [start], revertOnUpdate: true },
  );
}
