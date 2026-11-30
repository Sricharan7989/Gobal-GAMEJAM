import { LAMPS } from "@/lib/lantern-path";
import { selectActiveLampId, useWorldStore } from "@/lib/store";
import { LAMP_LEVELS } from "@/lib/world-config";

/** Eases each lamp's brightness towards what its state calls for. */
export function stepLevels(levels: number[], amount: number) {
  const state = useWorldStore.getState();
  const activeId = selectActiveLampId(state);
  LAMPS.forEach(({ id }, index) => {
    const target =
      id === activeId
        ? LAMP_LEVELS.active
        : state.visitedLampIds.includes(id)
          ? LAMP_LEVELS.visited
          : LAMP_LEVELS.untouched;
    const level = levels[index] ?? LAMP_LEVELS.untouched;
    levels[index] = level + (target - level) * amount;
  });
}
