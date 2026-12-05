import type { AvenueFrame, AvenueSettings, Side } from "@/lib/avenue-frame";
import { SIDES } from "@/lib/avenue-frame";
import { brazier, type Brazier } from "@/lib/monument";
import type { Piece } from "@/lib/placement";
import { mountTorch, type Torch } from "@/lib/torches";
import { GATE, STONE_SIZES, type BlockerSpec } from "@/lib/world-config";

const { gate, wall, brazier: bowl } = STONE_SIZES;

/** Shifted sideways so the open half, not the closed one, sits on the road. */
export const gateX = (scale: number) =>
  (-(gate.open.from + gate.open.to) / 2) * scale;

/** A box given by its extent in the gate's own x and z. */
function slab(scale: number, x0: number, x1: number, z0: number, z1: number) {
  return {
    x: gateX(scale) + ((x0 + x1) / 2) * scale,
    z: GATE.z + ((z0 + z1) / 2) * scale,
    width: (x1 - x0) * scale,
    depth: (z1 - z0) * scale,
  };
}

/** The solid wall, the closed leaf and the swung one. */
function gateBlockers(scale: number): BlockerSpec[] {
  const { half, back, front, open, leaf } = gate;
  return [
    slab(scale, -half, open.from, back, front),
    slab(scale, open.to, half, back, front),
    slab(scale, leaf.minX, open.from, front, leaf.reach),
  ];
}

/**
 * Carries each avenue row forward to the gate, then turns it inwards until it
 * butts against the gate's own wall.
 */
function joinWalls(
  frame: AvenueFrame,
  settings: AvenueSettings,
  offset: number,
  scale: number,
) {
  const tall = settings.wallHeight / wall.height;
  const depth = wall.depth * tall;
  const reach = -frame.local(0, GATE.z).along - depth / 2;
  const pieces: Piece[] = [];
  const blockers: BlockerSpec[] = [];
  const torches: Torch[] = [];
  const add = (x: number, z: number, yaw: number, length: number) => {
    const piece: Piece = {
      position: [x, 0, z],
      yaw,
      scale: [length / wall.width, tall, tall],
    };
    pieces.push(piece);
    blockers.push({ x, z, width: length, depth, yaw });
    return piece;
  };

  SIDES.forEach((side: Side) => {
    if (reach > 0.05) {
      const { x, z } = frame.at(-reach / 2, side * offset);
      add(x, z, frame.inward(side), reach);
    }
    const row = frame.at(0, side * offset).x;
    const away = Math.sign(row - gateX(scale)) || 1;
    const edge = gateX(scale) + away * (gate.half * scale - GATE.overlap);
    const length = (row + (away * depth) / 2 - edge) * away;
    if (length <= 0.05) return;
    const piece = add(edge + (away * length) / 2, GATE.z, 0, length);
    const face = GATE.torchHeight / tall;
    torches.push(mountTorch(piece, [0, face, wall.depth / 2]));
  });

  return { pieces, blockers, torches };
}

/** One in front of each pier, framing the way in. */
function gateBraziers(scale: number, size: number): Brazier[] {
  const z = GATE.z + gate.front * scale + bowl.radius * size + 0.05;
  return SIDES.map((side) =>
    brazier(gateX(scale) + side * gate.pierCentre * scale, 0, z, size, true),
  );
}

export function layoutGate(
  frame: AvenueFrame,
  settings: AvenueSettings,
  offset: number,
  scale: number,
) {
  const walls = joinWalls(frame, settings, offset, scale);
  return {
    walls: walls.pieces,
    torches: walls.torches,
    braziers: gateBraziers(scale, settings.brazierScale),
    blockers: [...gateBlockers(scale), ...walls.blockers],
  };
}
