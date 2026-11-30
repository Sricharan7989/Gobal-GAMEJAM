import { Matrix4, Vector3, type Mesh } from "three";
import { PLAYER_RADIUS } from "@/lib/world-config";

const blockers: Mesh[] = [];
const inverse = new Matrix4();
const local = new Vector3();

/** Attach as the `ref` of an invisible box or cylinder the player cannot enter. */
export function blockerRef(mesh: Mesh | null) {
  if (!mesh) return;
  mesh.userData.blocker = true;
  blockers.push(mesh);
  return () => {
    blockers.splice(blockers.indexOf(mesh), 1);
  };
}

/** For the dev wireframe view. */
export const getBlockers = (): readonly Mesh[] => blockers;

/** Footprint test in the blocker's own space, so yaw and scale are respected. */
function contains(mesh: Mesh, x: number, z: number) {
  if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
  const box = mesh.geometry.boundingBox;
  if (!box) return false;
  inverse.copy(mesh.matrixWorld).invert();
  local.set(x, mesh.matrixWorld.elements[13], z).applyMatrix4(inverse);
  const margin = PLAYER_RADIUS / mesh.matrixWorld.getMaxScaleOnAxis();
  if (mesh.userData.round) {
    return Math.hypot(local.x, local.z) < box.max.x + margin;
  }
  return (
    Math.abs(local.x) < box.max.x + margin &&
    Math.abs(local.z) < box.max.z + margin
  );
}

/**
 * True if the move goes into a blocker it was not already inside, so a player
 * caught by a resized or dragged prop can still walk out.
 */
export function entersBlocker(
  fromX: number,
  fromZ: number,
  x: number,
  z: number,
) {
  return blockers.some(
    (mesh) => contains(mesh, x, z) && !contains(mesh, fromX, fromZ),
  );
}
