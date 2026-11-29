import { useRef, type RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

gsap.registerPlugin(useGSAP);

/**
 * Opens the panel at openIndex and closes the rest. Height is animated on
 * purpose here: an accordion has to push the content below it.
 */
export function useFaqAnimation(
  scope: RefObject<HTMLElement | null>,
  openIndex: number | null,
) {
  const mounted = useRef(false);

  useGSAP(
    () => {
      const q = gsap.utils.selector(scope);
      const instant =
        !mounted.current ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      mounted.current = true;

      const icons = q("[data-faq-icon]");
      q("[data-faq-panel]").forEach((panel, index) => {
        const open = index === openIndex;
        const shared = { ease: "power2.inOut", overwrite: true } as const;

        gsap.to(panel, {
          ...shared,
          height: open ? "auto" : 0,
          duration: instant ? 0 : 0.4,
        });
        gsap.to(panel.firstElementChild, {
          ...shared,
          opacity: open ? 1 : 0,
          duration: instant ? 0 : 0.25,
          delay: open && !instant ? 0.15 : 0,
        });
        gsap.to(icons[index], {
          ...shared,
          rotation: open ? 45 : 0,
          duration: instant ? 0 : 0.4,
        });
      });
    },
    { scope, dependencies: [openIndex] },
  );
}
