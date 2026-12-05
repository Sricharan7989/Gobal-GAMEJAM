import { useEffect } from "react";
import { useComingSoon } from "@/lib/coming-soon";
import { useControlsCard } from "@/lib/controls-card";
import { CONTROLS_CARD } from "@/lib/world-config";

/** The keys the card lists: any of them says it has been read. */
const LISTED = new Set([
  "KeyW", "KeyA", "KeyS", "KeyD",
  "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight",
  "ShiftLeft", "ShiftRight", "Space", "KeyF", "KeyQ", "KeyE", "Escape",
]);

/** H toggles the card; Escape closes it; the first-load one also times out. */
export function useControlsKeys() {
  const mode = useControlsCard((state) => state.mode);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
      if (event.target instanceof HTMLInputElement) return;
      // The coming-soon card is modal.
      if (useComingSoon.getState().open) return;
      const { mode: current, toggle, close } = useControlsCard.getState();
      if (event.code === "KeyH") return toggle();
      if (!current) return;
      if (event.code === "Escape") {
        // The card is on top, so a panel underneath stays open.
        event.stopPropagation();
        return close();
      }
      if (current === "auto" && LISTED.has(event.code)) close();
    };
    // Capture, to get to Escape before an open panel does.
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, []);

  useEffect(() => {
    if (mode !== "auto") return;
    const { close } = useControlsCard.getState();
    // A click is the attack control.
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof HTMLCanvasElement) close();
    };
    const timer = setTimeout(close, CONTROLS_CARD.seconds * 1000);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [mode]);
}
