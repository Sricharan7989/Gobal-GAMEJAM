import { useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { classicPath } from "@/lib/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function useActiveSection(ids: string[], pathname: string) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useGSAP(
    () => {
      ids.forEach((id) => {
        const section = document.getElementById(id);
        if (!section) return;

        const sync = (self: ScrollTrigger) =>
          setActiveId((current) => {
            if (self.isActive) return id;
            return current === id ? null : current;
          });

        ScrollTrigger.create({
          trigger: section,
          start: "top center",
          end: "bottom center",
          onToggle: sync,
          onRefresh: sync,
        });
      });

      // Page height changes (FAQ, streamed content) move the trigger points.
      const refresh = gsap
        .delayedCall(0.2, () => ScrollTrigger.refresh())
        .pause();
      const observer = new ResizeObserver(() => refresh.restart(true));
      observer.observe(document.body);

      return () => observer.disconnect();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return pathname === classicPath ? activeId : null;
}
