import { useEffect } from "react";
import type { AnimationAction } from "three";
import { useWorldStore } from "@/lib/store";
import { ANIMATION_FADE } from "@/lib/world-config";

/** Idle, Walk or Run from the store, always crossfaded. */
export function usePlayerAnimation(
  actions: Record<string, AnimationAction | null>,
) {
  const clip = useWorldStore((state) => {
    if (!state.isMoving) return "Idle";
    return state.isRunning ? "Run" : "Walk";
  });

  useEffect(() => {
    const action = actions[clip];
    action?.reset().fadeIn(ANIMATION_FADE).play();
    return () => {
      action?.fadeOut(ANIMATION_FADE);
    };
  }, [actions, clip]);
}
