import { useRef, useState, type RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isAnchorScrolling } from "./lenis";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Condense past 80px, hide on scroll down past 200px, show on scroll up. */
export function useNavbarScroll(
  scope: RefObject<HTMLElement | null>,
  pathname: string,
) {
  const [solid, setSolid] = useState(false);
  const hideTween = useRef<gsap.core.Tween | null>(null);

  useGSAP(
    () => {
      const sync = (self: ScrollTrigger) => setSolid(self.isActive);
      ScrollTrigger.create({
        trigger: document.body,
        start: "80px top",
        // Open-ended: ending at "max" would turn it off at the page bottom.
        end: "+=1000000",
        onToggle: sync,
        onRefresh: sync,
      });

      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const hide = gsap.to(scope.current, {
          y: -100,
          duration: 0.3,
          paused: true,
        });
        hideTween.current = hide;

        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            const keepVisible =
              self.scroll() <= 200 ||
              self.direction < 0 ||
              isAnchorScrolling();
            if (keepVisible) hide.reverse();
            else hide.play();
          },
        });

        return () => {
          hideTween.current = null;
        };
      });
    },
    { scope, dependencies: [pathname], revertOnUpdate: true },
  );

  // Height is faked with transforms: the background layer is scaled from
  // 80px to 64px and the content moves up by half the difference.
  useGSAP(
    () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const shared = { duration: reduced ? 0 : 0.3, overwrite: "auto" } as const;

      gsap.to("[data-nav-bg]", {
        ...shared,
        opacity: solid ? 1 : 0,
        scaleY: solid ? 0.8 : 1,
      });
      gsap.to("[data-nav-line]", {
        ...shared,
        opacity: solid ? 1 : 0,
        y: solid ? -16 : 0,
      });
      gsap.to("[data-nav-row]", { ...shared, y: solid ? -8 : 0 });
      gsap.to("[data-nav-logo]", { ...shared, scale: solid ? 0.85 : 1 });
    },
    { scope, dependencies: [solid] },
  );

  const show = () => hideTween.current?.reverse();

  return { show };
}
