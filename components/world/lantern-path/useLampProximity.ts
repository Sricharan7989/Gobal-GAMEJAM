import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { LAMPS } from "@/lib/lantern-path";
import { selectActiveLampId, useWorldStore } from "@/lib/store";
import { LAMP_INTERACT_RADIUS, PROXIMITY_INTERVAL } from "@/lib/world-config";
import { reportDistance } from "../stations/useProximity";

/** One pass over all lamps finds the nearest, instead of each checking itself. */
export function useLampProximity(lamps: { x: number; z: number }[]) {
  const frame = useRef(0);
  const activeId = useWorldStore(selectActiveLampId);

  useEffect(() => {
    if (activeId) useWorldStore.getState().visitLamp(activeId);
  }, [activeId]);

  useEffect(() => () => reportDistance("lanternPath", null), []);

  useFrame(() => {
    if (frame.current++ % PROXIMITY_INTERVAL !== 0) return;
    const { playerPosition, nearLampId, setNearLampId } =
      useWorldStore.getState();
    const [x, , z] = playerPosition;
    let nearest = -1;
    let best = LAMP_INTERACT_RADIUS;
    for (let index = 0; index < lamps.length; index++) {
      const distance = Math.hypot(lamps[index].x - x, lamps[index].z - z);
      if (distance <= best) {
        nearest = index;
        best = distance;
      }
    }
    // The id goes in first, so activation never sees a stale lamp.
    const id = LAMPS[nearest]?.id ?? null;
    if (id !== nearLampId) setNearLampId(id);
    reportDistance("lanternPath", id ? best : null);
  });
}
