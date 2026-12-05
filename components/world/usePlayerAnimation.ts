import type { AnimationAction, AnimationMixer } from "three";
import { useWorldStore } from "@/lib/store";
import type { ClipName } from "@/lib/world-config";
import { useClipPlayer } from "./animation/useClipPlayer";
import { useIdleVariation } from "./animation/useIdleVariation";
import { useMoveInput } from "./animation/useMoveInput";

/** Idle, Walk or Run from the store, with the player's moves played over. */
export function usePlayerAnimation(
  actions: Record<string, AnimationAction | null>,
  mixer: AnimationMixer,
) {
  const base = useWorldStore((state): ClipName => {
    if (!state.isMoving) return "Idle";
    return state.isRunning ? "Run" : "Walk";
  });

  useClipPlayer({ actor: "warrior", actions, mixer, base });
  useMoveInput();
  useIdleVariation();
}
