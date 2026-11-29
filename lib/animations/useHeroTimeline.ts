import { useEffect, useRef, useState, type RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { addAmbient } from "./heroAmbient";
import { addCounters } from "./heroCounters";
import { addDesktopExtras } from "./heroDesktop";
import { withMotion } from "./media";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export function useHeroTimeline(
  scope: RefObject<HTMLElement | null>,
  bootDone: boolean,
) {
  const [fontsReady, setFontsReady] = useState(false);
  // Crossing a breakpoint rebuilds the timeline; the intro must not replay.
  const played = useRef(false);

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

      // GSAP owns the hidden state from here. This must come before any
      // from() tween, or it would record opacity 0 as the destination.
      delete document.documentElement.dataset.intro;

      withMotion(({ isDesktop, time }) => {
        const headline = new SplitText(part("headline"), {
          type: "words,chars",
        });
        const tagline = new SplitText(part("tagline"), { type: "words" });

        gsap.set(headline.chars, {
          transformOrigin: "50% 50% -60px",
          transformPerspective: 600,
        });

        const intro = gsap
          .timeline({
            onComplete: () => {
              played.current = true;
            },
          })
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
          .from(part("cue"), { opacity: 0 }, 2);
        const restoreCounts = addCounters(intro, part("stat"), 1.6);
        intro.timeScale(1 / time(1));
        if (played.current) intro.progress(1);

        if (isDesktop) addDesktopExtras(section, q);

        return () => {
          headline.revert();
          tagline.revert();
          restoreCounts();
        };
      });

      // Cursor effects need a wide screen with a mouse.
      withMotion(
        ({ hasCursor, matches }) => {
          if (hasCursor && matches.wide) return addAmbient(q);
        },
        { wide: "(min-width: 1024px)" },
      );
    },
    { scope, dependencies: [start], revertOnUpdate: true },
  );
}
