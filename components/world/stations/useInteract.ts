import { useEffect } from "react";
import { useWorldStore } from "@/lib/store";
import type { PanelKey } from "@/lib/types";
import type { StationId } from "@/lib/world-config";

/** While a station is active: E opens or closes it, and some open themselves. */
export function useInteract(
  id: StationId,
  panelKey: PanelKey,
  isActive: boolean,
  autoOpen: boolean,
) {
  useEffect(() => {
    if (!isActive) return;
    if (autoOpen) useWorldStore.getState().autoOpenPanel(id, panelKey);

    const onKeyDown = (event: KeyboardEvent) => {
      // A held key repeats, which would flicker the panel open and shut.
      if (event.code !== "KeyE" || event.repeat) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const { openPanelKey, isInputLocked, setOpenPanelKey } =
        useWorldStore.getState();
      if (isInputLocked) return;
      setOpenPanelKey(openPanelKey ? null : panelKey);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [id, panelKey, isActive, autoOpen]);
}
