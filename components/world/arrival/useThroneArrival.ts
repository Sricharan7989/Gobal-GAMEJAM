import { useEffect } from "react";
import { useWorldStore } from "@/lib/store";
import {
  STATIONS,
  SUMMIT_ZONE,
  THRONE_PLATFORM,
  type Vec3,
} from "@/lib/world-config";
import {
  arriveAtThrone,
  cancelInvitation,
  leaveThrone,
  resetThrone,
} from "./throneSequence";

const throne = STATIONS.find(({ id }) => id === "throne");

function isOnPlatform([x, y, z]: Vec3, wasOn: boolean) {
  if (!throne) return false;
  const [centreX, height, centreZ] = throne.position;
  const { enterDrop, leaveDrop, leaveSlack } = SUMMIT_ZONE;
  const reach = THRONE_PLATFORM.radius + (wasOn ? leaveSlack : 0);
  return (
    Math.hypot(x - centreX, z - centreZ) <= reach &&
    y >= height - (wasOn ? leaveDrop : enterDrop)
  );
}

/** Watches for the player stepping on to and off the throne platform. */
export function useThroneArrival() {
  useEffect(() => {
    let onTop = false;
    useWorldStore.getState().recallThrone();
    const unsubscribe = useWorldStore.subscribe((state) => {
      const { playerPosition, openPanelKey } = state;
      // Opened by hand: closing it must not bring the invitation back.
      if (openPanelKey) cancelInvitation();
      const next = isOnPlatform(playerPosition, onTop);
      if (next === onTop) return;
      onTop = next;
      if (next) arriveAtThrone();
      else leaveThrone();
    });
    return () => {
      unsubscribe();
      resetThrone();
    };
  }, []);
}
