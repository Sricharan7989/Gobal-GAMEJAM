import { Euler, Vector3 } from "three";
import type { Piece } from "@/lib/placement";
import { TORCH, type Vec3 } from "@/lib/world-config";

export interface Torch {
  position: Vec3;
  /** Faces away from the wall it hangs on. */
  yaw: number;
  tilt: [x: number, z: number];
  flame: Vec3;
  /** Casts real light; the rest only glow. */
  real?: boolean;
  /** Radius of the faked pool, where it is not the usual one. */
  glow?: number;
}

const euler = new Euler();

/** Mounts a torch at a point given in a piece's own, unscaled space. */
export function mountTorch(piece: Piece, local: Vec3): Torch {
  const [tiltX, tiltZ] = piece.tilt ?? [0, 0];
  euler.set(tiltX, piece.yaw, tiltZ, "YXZ");
  const mount = new Vector3(...local)
    .multiply(new Vector3(...piece.scale))
    .applyEuler(euler)
    .add(new Vector3(...piece.position));
  const flame = new Vector3(0, TORCH.flameHeight, TORCH.reach)
    .applyEuler(euler)
    .add(mount);
  return {
    position: mount.toArray(),
    yaw: piece.yaw,
    tilt: [tiltX, tiltZ],
    flame: flame.toArray(),
  };
}
