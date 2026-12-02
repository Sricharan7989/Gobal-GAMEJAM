import { useEffect, useState } from "react";
import { useWorldStore } from "@/lib/store";
import { HINTS } from "@/lib/world-config";

type Stage = "move" | "quiet" | "gap" | "path" | "done";

const NEXT: Partial<Record<Stage, { stage: Stage; after: number }>> = {
  move: { stage: "quiet", after: HINTS.moveFor },
  gap: { stage: "path", after: HINTS.pathDelay },
  path: { stage: "done", after: HINTS.pathFor },
};

/** How to move, then, once the player has, where to go. */
export function useMoveStage(ready: boolean) {
  const hasMoved = useWorldStore((state) => state.hasPlayerMoved);
  const [stage, setStage] = useState<Stage>("move");
  if (hasMoved && (stage === "move" || stage === "quiet")) setStage("gap");

  useEffect(() => {
    const next = NEXT[stage];
    if (!ready || !next) return;
    const timer = setTimeout(() => setStage(next.stage), next.after * 1000);
    return () => clearTimeout(timer);
  }, [ready, stage]);

  return stage;
}
