import {
  ARMOUR,
  brazierBlocker,
  MONUMENT_PILLARS,
  PLATFORM_BRAZIERS,
  SITE_BRAZIERS_PLACED,
  STAIR_ORIGIN,
  STATUES,
} from "@/lib/monument";
import type { Piece } from "@/lib/placement";
import { STAIR, STONE_SIZES, type BlockerSpec } from "@/lib/world-config";

const box =
  (width: number, depth: number) =>
  ({ position: [x, , z], yaw, scale }: Piece): BlockerSpec => ({
    x,
    z,
    width: width * scale[0],
    depth: depth * scale[2],
    yaw,
  });

const { pillar, statue, armour } = STONE_SIZES;

const { inner, outer, frontZ } = STAIR.parapet;
const stairSides: BlockerSpec[] = [-1, 1].map((side) => ({
  x: STAIR_ORIGIN.x + side * ((inner + outer) / 2) * STAIR.scale,
  z: STAIR_ORIGIN.z + ((frontZ + STAIR.backZ) / 2) * STAIR.scale,
  width: (outer - inner) * STAIR.scale,
  depth: (frontZ - STAIR.backZ) * STAIR.scale,
}));

/** The fixed stone. Ruins and the avenue bring their own. */
export const MONUMENT_BLOCKERS: BlockerSpec[] = [
  ...stairSides,
  ...MONUMENT_PILLARS.map(box(pillar.width, pillar.width)),
  ...STATUES.map(box(statue.width, statue.width)),
  ...ARMOUR.map(box(armour.width, armour.depth)),
  ...[...PLATFORM_BRAZIERS, ...SITE_BRAZIERS_PLACED].map(brazierBlocker),
];
