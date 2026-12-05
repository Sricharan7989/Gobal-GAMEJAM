import { SIDES, type AvenueFrame } from "@/lib/avenue-frame";
import { uniform, type Piece } from "@/lib/placement";
import { mountTorch, type Torch } from "@/lib/torches";
import { FLANK_TORCHES, STONE_SIZES } from "@/lib/world-config";

/** Torches facing outwards, one on the back of every avenue wall section. */
export function flankTorches(
  frame: AvenueFrame,
  walls: Piece[],
  offset: number,
): Torch[] {
  const perSide = walls.length / SIDES.length;
  const tall = walls[0]?.scale[1] ?? 1;
  const back = offset + STONE_SIZES.wall.back * tall;
  return SIDES.flatMap((side) =>
    Array.from({ length: perSide }, (_, index): Torch => {
      const { x, z } = frame.at(
        (frame.length * (index + 0.5)) / perSide,
        side * back,
      );
      const face: Piece = {
        position: [x, 0, z],
        yaw: frame.inward(side) + Math.PI,
        scale: uniform(1),
      };
      return {
        ...mountTorch(face, [0, FLANK_TORCHES.height, 0]),
        glow: FLANK_TORCHES.glow,
      };
    }),
  );
}
