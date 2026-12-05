import type { Object3D } from "three";
import type { Avenue } from "@/lib/avenue";
import { useTuning } from "@/lib/tuning";
import { ALTAR_MODEL, STATION_PARTS, type StationId } from "@/lib/world-config";

const found = new Map<StationId, Object3D>();

/** Height of a station's label over its origin. */
function labelHeight(id: Exclude<StationId, "avenue">) {
  const { labelHeight: height } = STATION_PARTS[id];
  if (id !== "lanternPath") return height;
  const { altar_s, lanternPathScale } = useTuning.getState();
  return height + ALTAR_MODEL.height * altar_s * lanternPathScale;
}

/** Where a label hangs, and how far the player is from what it names. */
export function locateStation(
  id: StationId,
  { scene, avenue }: { scene: Object3D; avenue: Avenue },
  [px, , pz]: number[],
) {
  if (id === "avenue") {
    // Named at the arch end, and "near" from anywhere along the road.
    const { start, settings, distanceFrom } = avenue;
    const distance = distanceFrom(px, pz);
    return { ...start, y: settings.labelHeight, distance };
  }
  // Read from the object, so a dev-mode drag takes the label with it.
  let object = found.get(id);
  if (!object?.parent) {
    object = scene.getObjectByName(id);
    if (!object) return null;
    found.set(id, object);
  }
  const { x, y, z } = object.position;
  const distance = Math.hypot(x - px, z - pz);
  return { x, y: y + labelHeight(id), z, distance };
}
