import { useArrival } from "@/lib/arrival";
import { selectCardCleared, useControlsCard } from "@/lib/controls-card";
import { useWorldStore } from "@/lib/store";
import { useIdleNudge } from "./useIdleNudge";
import { useInteractHint } from "./useInteractHint";
import { useMoveStage } from "./useMoveStage";

export type HintId = "move" | "path" | "interact";

/** The one hint worth showing right now. */
export function useHintSequence(): HintId | null {
  const introDone = useArrival((state) => state.intro === "done");
  // The controls card comes first, and nothing shares the screen with it.
  const cardCleared = useControlsCard(selectCardCleared);
  const ready = introDone && cardCleared;
  const panelOpen = useWorldStore((state) => state.openPanelKey !== null);
  const stage = useMoveStage(ready && !panelOpen);
  const foundThrone = useWorldStore((state) =>
    state.visitedStationIds.includes("throne"),
  );
  const nudging = useIdleNudge(ready && !panelOpen);
  // The path leads to the throne, so it need not linger for someone there.
  const leading =
    stage === "gap" || stage === "path" || (stage === "linger" && !foundThrone);
  // Held back, not just hidden, so its one showing is not spent unseen.
  const interact = useInteractHint(ready && !leading, panelOpen);

  if (!ready || panelOpen) return null;
  // Outranks the rest: the road to the throne runs straight past a station.
  if (leading) return stage === "gap" ? null : "path";
  if (interact) return "interact";
  return nudging ? "move" : null;
}
