import { useEffect, useState } from "react";
import { useWorldStore } from "@/lib/store";
import { HINTS } from "@/lib/world-config";

/** "path" always shows; "linger" gives way once the throne has been found. */
type Stage = "wait" | "gap" | "path" | "linger" | "done";

const NEXT: Partial<Record<Stage, { stage: Stage; after: number }>> = {
  gap: { stage: "path", after: HINTS.pathDelay },
  path: { stage: "linger", after: HINTS.pathMin },
  linger: { stage: "done", after: HINTS.pathFor - HINTS.pathMin },
};

/** Once the player has moved, and the slot is free, where to go. */
export function useMoveStage(ready: boolean) {
  const hasMoved = useWorldStore((state) => state.hasPlayerMoved);
  const [stage, setStage] = useState<Stage>("wait");
  if (ready && hasMoved && stage === "wait") setStage("gap");

  useEffect(() => {
    const next = NEXT[stage];
    if (!ready || !next) return;
    const timer = setTimeout(() => setStage(next.stage), next.after * 1000);
    return () => clearTimeout(timer);
  }, [ready, stage]);

  return stage;
}
