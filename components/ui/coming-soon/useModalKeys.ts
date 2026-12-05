import { useEffect, type RefObject } from "react";

/**
 * While open the card owns the keyboard: nothing underneath hears a key, so the
 * warrior stays put and Escape cannot also close a panel behind it.
 */
export function useModalKeys(
  dialog: RefObject<HTMLElement | null>,
  open: boolean,
  close: () => void,
) {
  useEffect(() => {
    const root = dialog.current;
    if (!open || !root) return;
    const before = document.activeElement;
    root.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      event.stopPropagation();
      if (event.code === "Escape") return close();
      if (event.key !== "Tab") return;
      // The close button is the only stop.
      event.preventDefault();
      root.querySelector("button")?.focus();
    };

    window.addEventListener("keydown", onKeyDown, true);
    return () => {
      window.removeEventListener("keydown", onKeyDown, true);
      if (before instanceof HTMLElement) before.focus({ preventScroll: true });
    };
  }, [dialog, open, close]);
}
