import { useEffect, type RefObject } from "react";
import { getLenis } from "@/lib/animations/lenis";

const FOCUSABLE = "a[href], button:not([disabled])";

/** Scroll lock, focus trap and the Escape / resize close paths. */
export function useDrawerBehaviour(
  open: boolean,
  onClose: () => void,
  panelRef: RefObject<HTMLElement | null>,
  triggerRef: RefObject<HTMLButtonElement | null>,
) {
  useEffect(() => {
    const panel = panelRef.current;
    if (!open || !panel) return;
    const trigger = triggerRef.current;
    const { documentElement, body } = document;

    getLenis()?.stop();
    documentElement.style.overflow = "hidden";
    body.style.overflow = "hidden";

    const focusable = () =>
      Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
    // preventScroll: the panel is still off screen at this point.
    focusable()[0]?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const items = focusable();
      const first = items[0];
      const last = items[items.length - 1];
      const inside = panel.contains(document.activeElement);
      const leavingStart = event.shiftKey && document.activeElement === first;
      const leavingEnd = !event.shiftKey && document.activeElement === last;

      if (!inside || leavingStart || leavingEnd) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      }
    };

    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => {
      if (desktop.matches) onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
      documentElement.style.overflow = "";
      body.style.overflow = "";
      getLenis()?.start();
      trigger?.focus({ preventScroll: true });
    };
  }, [open, onClose, panelRef, triggerRef]);
}
