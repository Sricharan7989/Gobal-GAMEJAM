import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Avenue } from "@/lib/avenue";
import { team } from "@/lib/content";
import { selectActiveMemberId, useWorldStore } from "@/lib/store";
import { GUARD, PROXIMITY_INTERVAL } from "@/lib/world-config";
import { nearestWithin } from "../stations/nearest";
import { reportDistance } from "../stations/useProximity";

/** One pass finds the nearest soldier and whether the player is on the road. */
export function useAvenueProximity({ soldiers, distanceFrom }: Avenue) {
  const frame = useRef(0);
  const activeId = useWorldStore(selectActiveMemberId);

  useEffect(() => {
    if (activeId) useWorldStore.getState().visitMember(activeId);
  }, [activeId]);

  useEffect(() => () => reportDistance("avenue", null), []);

  useFrame(() => {
    if (frame.current++ % PROXIMITY_INTERVAL !== 0) return;
    const { playerPosition, nearMemberId, setNearMemberId } =
      useWorldStore.getState();
    const [x, , z] = playerPosition;
    const { index } = nearestWithin(soldiers, x, z, GUARD.activeRadius);
    // The id goes in first, so activation never sees a stale soldier.
    const id = team[index]?.id ?? null;
    if (id !== nearMemberId) setNearMemberId(id);
    // Anywhere on the road outranks every other station.
    reportDistance("avenue", distanceFrom(x, z) === 0 ? 0 : null);
  });
}
