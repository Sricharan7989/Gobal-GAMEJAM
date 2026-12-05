import { Vector3, type Camera } from "three";
import type { Control } from "./controls";

const UP = new Vector3(0, 1, 0);
const forward = new Vector3();
const right = new Vector3();

/** Turns a per-frame lerp factor tuned at 60fps into one for any frame rate. */
export const smoothing = (factor: number, delta: number) =>
  1 - Math.pow(1 - factor, delta * 60);

/** Signed difference between -PI and PI, so turns never go the long way. */
export const shortestAngle = (from: number, to: number) =>
  Math.atan2(Math.sin(to - from), Math.cos(to - from));

/** Writes a unit (or zero) ground direction, relative to the camera's facing. */
export function inputDirection(
  keys: Record<Control, boolean>,
  camera: Camera,
  target: Vector3,
) {
  camera.getWorldDirection(forward).setY(0).normalize();
  right.crossVectors(forward, UP);
  return target
    .set(0, 0, 0)
    .addScaledVector(forward, Number(keys.forward) - Number(keys.back))
    .addScaledVector(right, Number(keys.right) - Number(keys.left))
    .normalize();
}
