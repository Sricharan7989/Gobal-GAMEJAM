import { Raycaster, Vector3, type Intersection, type Object3D } from "three";
import { GROUND_RAY_HEIGHT, MAX_STRIDE } from "@/lib/world-config";
import { entersBlocker } from "./blockers";

const walkables: Object3D[] = [];
const raycaster = new Raycaster();
const origin = new Vector3();
const DOWN = new Vector3(0, -1, 0);
const hits: Intersection[] = [];

/** Attach as the `ref` of any mesh the player may stand on. */
export function walkableRef(object: Object3D | null) {
  if (!object) return;
  object.userData.walkable = true;
  walkables.push(object);
  return () => {
    walkables.splice(walkables.indexOf(object), 1);
  };
}

/** Height of the highest walkable surface under (x, z), or null off the island. */
function groundHeight(x: number, z: number, fromY: number) {
  raycaster.set(origin.set(x, fromY + GROUND_RAY_HEIGHT, z), DOWN);
  hits.length = 0;
  raycaster.intersectObjects(walkables, false, hits);
  return hits.length > 0 ? hits[0].point.y : null;
}

/** Moves if the spot has ground, is not too high and is clear. Returns ground. */
function tryStep(
  position: Vector3,
  dx: number,
  dz: number,
  ground: number,
  maxStep: number,
) {
  if (dx === 0 && dz === 0) return ground;
  const next = groundHeight(position.x + dx, position.z + dz, ground);
  if (next === null || next - ground > maxStep) return ground;
  const { x, z } = position;
  if (entersBlocker(x, z, x + dx, z + dz)) return ground;
  position.x += dx;
  position.z += dz;
  return next;
}

// Turns away from the wanted heading, smallest first. Stopping at 75 degrees
// means pushing head-on into a wall still stops the player.
const DEFLECTIONS = [15, 30, 45, 60, 75].flatMap((degrees) => {
  const angle = (degrees * Math.PI) / 180;
  return [angle, -angle];
});

/**
 * Moves with a single raycast in open ground. When that is blocked, each axis is
 * tried alone, so the player slides instead of stopping.
 */
function slide(
  position: Vector3,
  dx: number,
  dz: number,
  ground: number,
  maxStep: number,
) {
  const { x, z } = position;
  const direct = tryStep(position, dx, dz, ground, maxStep);
  if (position.x !== x || position.z !== z) return direct;

  // The surface underfoot may have changed, for example by a dev-mode drag.
  const here = groundHeight(x, z, ground) ?? ground;
  const afterX = tryStep(position, dx, 0, here, maxStep);
  let result = tryStep(position, 0, dz, afterX, maxStep);
  const progressed = () =>
    Math.hypot(position.x - x, position.z - z) > Math.hypot(dx, dz) * 0.2;
  if (progressed()) return result;

  // On a curved wall both axes can point into it, so try turning along it.
  for (const angle of DEFLECTIONS) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    result = tryStep(
      position,
      (dx * cos - dz * sin) * cos,
      (dx * sin + dz * cos) * cos,
      result,
      maxStep,
    );
    if (progressed()) break;
  }
  return result;
}

/** Returns the ground height to settle on. */
export function moveOnGround(
  position: Vector3,
  dx: number,
  dz: number,
  ground: number,
  maxStep: number,
) {
  const count = Math.max(1, Math.ceil(Math.hypot(dx, dz) / MAX_STRIDE));
  let result = ground;
  for (let i = 0; i < count; i++) {
    result = slide(position, dx / count, dz / count, result, maxStep);
  }
  return result;
}
