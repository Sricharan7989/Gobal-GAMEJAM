import { Plane, Vector3 } from "three";
import type { Piece } from "@/lib/placement";
import {
  MONUMENT,
  PLATFORM_STONE,
  STATIONS,
  STONE_SIZES,
  THRONE_PLATFORM,
} from "@/lib/world-config";

const throne = STATIONS.find(({ id }) => id === "throne");
const [centreX, height, centreZ] = throne?.position ?? [0, 0, 0];

const { sides, proud, hidden, tiles } = PLATFORM_STONE;
const turn = (Math.PI * 2) / sides;
/** From the centre to the middle of each flat side. */
const face = THRONE_PLATFORM.radius + proud;
const sideWidth = 2 * face * Math.tan(turn / 2);

const { wall, tile } = STONE_SIZES;
const SLAB = 0.05;
// Just short of the platform's top, so the tiles cover the sections' caps.
const tall = (height + MONUMENT.tile.top - SLAB) / wall.height;

/** Wall sections round the side, carved face outwards. */
export const PLATFORM_WALLS: Piece[] = Array.from(
  { length: sides },
  (_, index) => index,
)
  .filter((index) => !hidden.includes(index))
  .map((index): Piece => {
    const angle = index * turn;
    const reach = face - (wall.depth / 2) * tall;
    return {
      position: [
        centreX + Math.sin(angle) * reach,
        0,
        centreZ + Math.cos(angle) * reach,
      ],
      yaw: angle,
      scale: [sideWidth / wall.width, tall, tall],
    };
  });

const size = (face * 2) / tiles;
const offsets = Array.from(
  { length: tiles },
  (_, i) => (i - (tiles - 1) / 2) * size,
);

/** A square of tiles over the whole top, trimmed by PLATFORM_CLIP. */
export const PLATFORM_TILES: Piece[] = offsets.flatMap((x) =>
  offsets.map((z): Piece => ({
    position: [centreX + x, height + MONUMENT.tile.top - SLAB, centreZ + z],
    yaw: 0,
    scale: [size / tile.width, SLAB / tile.height, size / tile.width],
  })),
);

const centre = new Vector3(centreX, 0, centreZ);

/** One plane per side; together they cut the tiles to the walls' outline. */
export const PLATFORM_CLIP = Array.from({ length: sides }, (_, index) => {
  const angle = index * turn;
  const inward = new Vector3(-Math.sin(angle), 0, -Math.cos(angle));
  return new Plane(inward, face - inward.dot(centre));
});
