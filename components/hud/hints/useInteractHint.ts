import { useEffect, useState } from "react";
import { hasSeen, markSeen } from "@/lib/session";
import { useWorldStore } from "@/lib/store";
import { HINTS } from "@/lib/world-config";

/** True during the first visit to any station, and never again after it. */
export function useInteractHint(ready: boolean, panelOpen: boolean) {
  const isNear = useWorldStore((state) => state.activeStationId !== null);
  const [status, setStatus] = useState<"unseen" | "showing" | "spent">(() =>
    hasSeen("interactHint") ? "spent" : "unseen",
  );

  if (status === "unseen" && ready && isNear && !panelOpen) {
    setStatus("showing");
  }
  if (status === "showing" && (!isNear || panelOpen)) setStatus("spent");

  useEffect(() => {
    if (status !== "showing") return;
    markSeen("interactHint");
    const timer = setTimeout(() => setStatus("spent"), HINTS.interactFor * 1000);
    return () => clearTimeout(timer);
  }, [status]);

  return status === "showing";
}
