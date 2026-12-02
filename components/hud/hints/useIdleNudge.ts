import { useEffect, useState } from "react";
import { pulseCrown } from "@/components/world/arrival/crownReactions";
import { useWorldStore } from "@/lib/store";
import { HINTS } from "@/lib/world-config";

/** True once a player who has found nothing has stood still for too long. */
export function useIdleNudge(enabled: boolean) {
  const isMoving = useWorldStore((state) => state.isMoving);
  const isLost = useWorldStore((state) => state.visitedStationIds.length === 0);
  const [nudging, setNudging] = useState(false);
  const waiting = enabled && isLost && !isMoving;

  useEffect(() => {
    if (!waiting) return;
    const timer = setInterval(() => {
      setNudging(true);
      pulseCrown();
    }, HINTS.idle * 1000);
    return () => {
      clearInterval(timer);
      setNudging(false);
    };
  }, [waiting]);

  return nudging;
}
