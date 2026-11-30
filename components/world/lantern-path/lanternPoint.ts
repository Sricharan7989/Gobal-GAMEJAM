import { Euler, Vector3 } from "three";
import type { Placement, Transform } from "@/lib/props";
import { LANTERN_MODEL, type Vec3 } from "@/lib/world-config";

const point = new Vector3();
const euler = new Euler();
const up = new Vector3(0, 1, 0);

/** Where a lamp's glass is, in the world: it hangs out from the post. */
export function lanternPoint(lamp: Placement, transform: Transform): Vec3 {
  point
    .set(...LANTERN_MODEL.light)
    .multiplyScalar(transform.scale)
    .applyEuler(euler.set(...transform.rotation))
    .add(new Vector3(...transform.position))
    .applyAxisAngle(up, lamp.yaw);
  return [point.x + lamp.x, point.y, point.z + lamp.z];
}
