import { useMemo } from "react";
import { Euler, Vector3 } from "three";
import { useShallow } from "zustand/react/shallow";
import { propKeys, useTuning } from "@/lib/tuning";
import {
  PROPS,
  type BlockerSpec,
  type PropId,
  type Vec3,
} from "@/lib/world-config";

export interface Transform {
  position: Vec3;
  rotation: Vec3;
  scale: number;
}

/** A ground spot and facing, for props that are repeated. */
export interface Placement {
  x: number;
  z: number;
  yaw: number;
}

/** One prop's live transform, following its sliders. */
export function usePropTransform(id: PropId): Transform {
  const [x, y, z, rx, ry, rz, scale] = useTuning(
    useShallow((state) => propKeys(id).map((key) => state[key])),
  );
  return useMemo(
    () => ({ position: [x, y, z], rotation: [rx, ry, rz], scale }),
    [x, y, z, rx, ry, rz, scale],
  );
}

const turn = (x: number, z: number, yaw: number) => ({
  x: x * Math.cos(yaw) + z * Math.sin(yaw),
  z: -x * Math.sin(yaw) + z * Math.cos(yaw),
});

/** Carries a model's footprint through its transform to each placement. */
export function placeFootprint(
  id: PropId,
  { position, rotation, scale }: Transform,
  placements: Placement[] = [{ x: 0, z: 0, yaw: 0 }],
): BlockerSpec[] {
  return placements.flatMap((place) =>
    PROPS[id].footprint.map((spec) => {
      const local = turn(spec.x * scale, spec.z * scale, rotation[1]);
      const moved = turn(
        local.x + position[0],
        local.z + position[2],
        place.yaw,
      );
      const centre = { x: moved.x + place.x, z: moved.z + place.z };
      return "radius" in spec
        ? { ...centre, radius: spec.radius * scale }
        : {
            ...centre,
            width: spec.width * scale,
            depth: spec.depth * scale,
            yaw: (spec.yaw ?? 0) + rotation[1] + place.yaw,
          };
    }),
  );
}

/** Where a point given in a model's own units ends up at one placement. */
export function modelPoint(
  place: Placement,
  { position, rotation, scale }: Transform,
  local: Vec3,
): Vec3 {
  const point = new Vector3(...local)
    .multiplyScalar(scale)
    .applyEuler(new Euler(...rotation))
    .add(new Vector3(...position))
    .applyAxisAngle(new Vector3(0, 1, 0), place.yaw);
  return [point.x + place.x, point.y, point.z + place.z];
}
