"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { handleAnchorClick, setLenis } from "@/lib/animations/lenis";

gsap.registerPlugin(useGSAP, ScrollTrigger);
// A phone's collapsing address bar must not re-measure every trigger.
ScrollTrigger.config({ ignoreMobileResize: true });

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Lenis disables its own smoothing when the user prefers reduced motion.
      const lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);
      setLenis(lenis);
      // On window so that component handlers get to preventDefault first.
      window.addEventListener("click", handleAnchorClick);

      // gsap.ticker reports seconds, Lenis expects milliseconds.
      const raf = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      // Web fonts reflow the page, which moves every trigger position.
      document.fonts.ready.then(() => ScrollTrigger.refresh());

      return () => {
        window.removeEventListener("click", handleAnchorClick);
        setLenis(null);
        gsap.ticker.remove(raf);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
      };
    },
    { scope },
  );

  return (
    <div ref={scope} className="contents">
      {children}
    </div>
  );
}
