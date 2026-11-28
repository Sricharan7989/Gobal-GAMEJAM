import { useEffect, useState, type RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

gsap.registerPlugin(useGSAP);

/** Slides a 1px-wide bar under the active link using x and scaleX. */
export function useNavIndicator(
  scope: RefObject<HTMLElement | null>,
  activeId: string | null,
) {
  const [layout, setLayout] = useState(0);

  // Link positions change with the breakpoint and when web fonts load.
  useEffect(() => {
    const list = scope.current;
    if (!list) return;
    const observer = new ResizeObserver(() => setLayout((n) => n + 1));
    observer.observe(list);
    return () => observer.disconnect();
  }, [scope]);

  useGSAP(
    () => {
      const bar = scope.current?.querySelector("[data-indicator]");
      if (!bar) return;
      const link = activeId
        ? scope.current?.querySelector<HTMLElement>(`a[href="#${activeId}"]`)
        : null;
      const duration = window.matchMedia("(prefers-reduced-motion: reduce)")
        .matches
        ? 0
        : 0.3;

      if (!link) {
        gsap.to(bar, { opacity: 0, duration, overwrite: "auto" });
        return;
      }

      const position = { x: link.offsetLeft, scaleX: link.offsetWidth };
      // Appear in place rather than sliding in from the far left.
      if (gsap.getProperty(bar, "opacity") === 0) gsap.set(bar, position);
      gsap.to(bar, { ...position, opacity: 1, duration, overwrite: "auto" });
    },
    { scope, dependencies: [activeId, layout] },
  );
}
