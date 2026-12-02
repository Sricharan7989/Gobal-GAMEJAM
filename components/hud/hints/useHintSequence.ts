import { useArrival } from "@/lib/arrival";
import { useWorldStore } from "@/lib/store";
import { useIdleNudge } from "./useIdleNudge";
import { useInteractHint } from "./useInteractHint";
import { useMoveStage } from "./useMoveStage";

export type HintId = "move" | "path" | "interact";

/** The one hint worth showing right now. */
export function useHintSequence(): HintId | null {
  const ready = useArrival((state) => state.intro === "done");
  const panelOpen = useWorldStore((state) => state.openPanelKey !== null);
  const stage = useMoveStage(ready);
  const foundThrone = useWorldStore((state) =>
    state.visitedStationIds.includes("throne"),
  );
  const nudging = useIdleNudge(ready && !panelOpen);
  const interact = useInteractHint(ready, panelOpen);

  if (!ready || panelOpen) return null;
  if (interact) return "interact";
  if (nudging || stage === "move") return "move";
  // The path leads to the throne, so it is no help to someone who has been.
  return stage === "path" && !foundThrone ? "path" : null;
}
