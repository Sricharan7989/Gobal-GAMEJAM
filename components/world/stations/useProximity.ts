import { useEffect, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import type { Object3D } from "three";
import { useWorldStore } from "@/lib/store";
import { PROXIMITY_INTERVAL, type StationId } from "@/lib/world-config";

/** Ground distance to every station the player is currently within range of. */
const inRange = new Map<StationId, number>();

function activateNearest() {
  let nearest: StationId | null = null;
  let best = Infinity;
  for (const [id, distance] of inRange) {
    if (distance < best) {
      nearest = id;
      best = distance;
    }
  }
  const { activeStationId, setActiveStationId } = useWorldStore.getState();
  if (nearest !== activeStationId) setActiveStationId(nearest);
}

/** Enters a station into the nearest-wins contest, or withdraws it with null. */
export function reportDistance(id: StationId, distance: number | null) {
  if (distance === null) inRange.delete(id);
  else inRange.set(id, distance);
  activateNearest();
}

export function useProximity(
  id: StationId,
  station: RefObject<Object3D | null>,
  radius: number,
) {
  const frame = useRef(0);

  useEffect(() => () => reportDistance(id, null), [id]);

  useFrame(() => {
    if (frame.current++ % PROXIMITY_INTERVAL !== 0 || !station.current) return;
    const [x, , z] = useWorldStore.getState().playerPosition;
    // Read from the object, so a dev-mode drag moves the trigger with it.
    const { position } = station.current;
    const distance = Math.hypot(position.x - x, position.z - z);
    reportDistance(id, distance <= radius ? distance : null);
  });
}
