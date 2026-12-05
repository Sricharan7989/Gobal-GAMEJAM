import { useEffect } from "react";
import { useDevStore } from "./devStore";

export function useDevKeys() {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      // Leaves browser shortcuts such as Ctrl+R alone.
      if (event.ctrlKey || event.metaKey || event.altKey || event.repeat)
        return;
      // Typing into a tuning panel field is not a shortcut.
      if (event.target instanceof HTMLInputElement) return;
      const state = useDevStore.getState();
      if (event.code === "Backquote") return state.toggle();
      if (!state.enabled) return;
      if (event.code === "KeyT") state.setMode("translate");
      if (event.code === "KeyR") state.setMode("rotate");
      if (event.code === "KeyS") state.setMode("scale");
      if (event.code === "KeyG") state.toggleGrid();
      if (event.code === "KeyB") state.toggleBlockers();
      if (event.code === "KeyO") state.setOrbit(!state.orbit);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
}
