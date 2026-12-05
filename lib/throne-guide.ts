import { isCinematic } from "@/lib/arrival";
import { useWorldStore } from "@/lib/store";
import { THRONE_GUIDE_FADE } from "@/lib/world-config";

/** Whether either throne indicator has any business being on screen. */
export function guideWanted() {
  const { hasReachedThrone, openPanelKey } = useWorldStore.getState();
  return !hasReachedThrone && openPanelKey === null && !isCinematic();
}

/** Walks an opacity towards shown or hidden at a steady rate. */
export function stepGuide(level: number, shown: boolean, delta: number) {
  const step = delta / THRONE_GUIDE_FADE;
  return shown ? Math.min(1, level + step) : Math.max(0, level - step);
}
