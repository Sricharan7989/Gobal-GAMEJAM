import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { team } from "@/lib/content";
import { selectActiveMemberId, useWorldStore } from "@/lib/store";
import { GUARD, STATION_FADE_LERP } from "@/lib/world-config";
import { smoothing } from "../movement";

export interface GuardLevel {
  /** Brightness multiplier for the armour. */
  light: number;
  /** Strength of the glow at its feet. */
  glow: number;
}

/** Eases every soldier towards untouched, visited or active. */
export function useGuardLevels() {
  const levels = useRef<GuardLevel[]>(
    team.map(() => ({ light: GUARD.levels.untouched, glow: 0 })),
  );

  useFrame((_, delta) => {
    const state = useWorldStore.getState();
    const activeId = selectActiveMemberId(state);
    const amount = smoothing(STATION_FADE_LERP, delta);
    levels.current.forEach((level, index) => {
      const id = team[index]?.id ?? "";
      const mood =
        id === activeId
          ? "active"
          : state.visitedMemberIds.includes(id)
            ? "visited"
            : "untouched";
      const glow = mood === "untouched" ? 0 : GUARD.glow[mood];
      level.light += (GUARD.levels[mood] - level.light) * amount;
      level.glow += (glow - level.glow) * amount;
    });
  });

  return levels;
}
