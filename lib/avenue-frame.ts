import type { Piece } from "@/lib/placement";
import {
  AVENUE,
  AVENUE_TILE_THICKNESS,
  STONE_SIZES,
  type BlockerSpec,
} from "@/lib/world-config";

export type AvenueSettings = typeof AVENUE;
/** 1 is the left of the road as walked from the gate, -1 the right. */
export type Side = 1 | -1;
export const SIDES: Side[] = [1, -1];

/** Road coordinates: distance along from the start, and offset to the left. */
export function avenueFrame(settings: AvenueSettings) {
  const { startX, startZ, endX, endZ, roadWidth } = settings;
  const length = Math.hypot(endX - startX, endZ - startZ) || 1;
  const ux = (endX - startX) / length;
  const uz = (endZ - startZ) / length;

  const at = (along: number, left: number) => ({
    x: startX + ux * along + uz * left,
    z: startZ + uz * along - ux * left,
  });
  const local = (x: number, z: number) => ({
    along: (x - startX) * ux + (z - startZ) * uz,
    left: (x - startX) * uz - (z - startZ) * ux,
  });
  /** Zero on the road between the walls. */
  const distanceFrom = (x: number, z: number) => {
    const { along, left } = local(x, z);
    return Math.hypot(
      Math.max(-along, along - length, 0),
      Math.max(Math.abs(left) - roadWidth / 2, 0),
    );
  };

  return {
    length,
    yaw: Math.atan2(ux, uz),
    /** The yaw that faces from one side towards the middle of the road. */
    inward: (side: Side) => Math.atan2(-uz * side, ux * side),
    at,
    local,
    distanceFrom,
  };
}

export type AvenueFrame = ReturnType<typeof avenueFrame>;

/** Floor tiles stretched to fill a stretch of road exactly. */
export function pave(
  frame: AvenueFrame,
  { tileSize, tileTop }: AvenueSettings,
  from: number,
  to: number,
  width: number,
): Piece[] {
  const length = to - from;
  if (length < 0.1) return [];
  const across = Math.max(1, Math.round(width / tileSize));
  const rows = Math.max(1, Math.round(length / tileSize));
  const { tile } = STONE_SIZES;

  return Array.from({ length: across * rows }, (_, index): Piece => {
    const column = index % across;
    const row = Math.floor(index / across);
    const { x, z } = frame.at(
      from + ((row + 0.5) * length) / rows,
      ((column + 0.5) / across - 0.5) * width,
    );
    return {
      position: [x, tileTop - AVENUE_TILE_THICKNESS, z],
      yaw: frame.yaw,
      scale: [
        width / across / tile.width,
        AVENUE_TILE_THICKNESS / tile.height,
        length / rows / tile.width,
      ],
    };
  });
}

/** Upright wall sections down both sides, with one blocker behind each row. */
export function buildWalls(frame: AvenueFrame, settings: AvenueSettings) {
  const { roadWidth, wallHeight, wallGap } = settings;
  const { wall } = STONE_SIZES;
  const tall = wallHeight / wall.height;
  const depth = wall.depth * tall;
  const nominal = wall.width * tall;
  const count = Math.max(
    1,
    Math.round((frame.length + wallGap) / (nominal + wallGap)),
  );
  const width = Math.max(0.1, (frame.length - wallGap * (count - 1)) / count);
  const offset = roadWidth / 2 + depth / 2;

  const pieces = SIDES.flatMap((side) =>
    Array.from({ length: count }, (_, index): Piece => {
      const along = index * (width + wallGap) + width / 2;
      const { x, z } = frame.at(along, side * offset);
      return {
        position: [x, 0, z],
        yaw: frame.inward(side),
        scale: [width / wall.width, tall, tall],
      };
    }),
  );
  const blockers = SIDES.map((side): BlockerSpec => ({
    ...frame.at(frame.length / 2, side * offset),
    width: frame.length,
    depth,
    yaw: frame.inward(side),
  }));

  return { pieces, blockers, offset };
}
