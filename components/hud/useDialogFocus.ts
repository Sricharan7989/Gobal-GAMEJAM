import { useEffect, type RefObject } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * While open: focus starts in the dialog, Tab cannot leave it and Escape
 * closes it. Afterwards focus goes back to the game canvas.
 */
export function useDialogFocus(
  dialog: RefObject<HTMLElement | null>,
  open: boolean,
  close: () => void,
) {
  useEffect(() => {
    const root = dialog.current;
    if (!open || !root) return;
    root.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.code === "Escape") return close();
      if (event.key !== "Tab") return;
      const items = [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
        (item) => !item.closest("[inert]"),
      );
      const index = items.findIndex((item) => item === document.activeElement);
      // -1 means focus is on the dialog itself, or has strayed outside it.
      const wraps = event.shiftKey
        ? index <= 0
        : index === -1 || index === items.length - 1;
      if (!wraps) return;
      event.preventDefault();
      items.at(event.shiftKey ? -1 : 0)?.focus();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document
        .querySelector<HTMLElement>("[data-world] canvas")
        ?.focus({ preventScroll: true });
    };
  }, [dialog, open, close]);
}
