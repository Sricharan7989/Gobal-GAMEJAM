import type { Vec3 } from "@/lib/world-config";

/** One copy of a stone model in the world. */
export interface Piece {
  position: Vec3;
  /** Radians, applied before the tilt. */
  yaw: number;
  /** Lean about the piece's own x and z axes. */
  tilt?: [x: number, z: number];
  scale: Vec3;
}

export const uniform = (scale: number): Vec3 => [scale, scale, scale];
