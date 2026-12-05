import type { Avenue } from "@/lib/avenue";
import {
  MONUMENT_PILLARS,
  PLATFORM_BRAZIERS,
  SITE_BRAZIERS_PLACED,
  STAIR_ORIGIN,
  STATUES,
} from "@/lib/monument";
import {
  BANNER_ROW,
  ISLAND_RADIUS,
  SCATTER_CLEARANCE,
  SPAWN,
  STAIR,
  STATIONS,
  STONE_SIZES,
} from "@/lib/world-config";

/** Gap from a point to an excluded area; negative is inside it. */
export type Zone = (x: number, z: number) => number;

const circle =
  (cx: number, cz: number, radius: number): Zone =>
  (x, z) =>
    Math.hypot(x - cx, z - cz) - radius;

function rectangle(cx: number, cz: number, width: number, depth: number): Zone {
  return (x, z) => {
    const dx = Math.abs(x - cx) - width / 2;
    const dz = Math.abs(z - cz) - depth / 2;
    return dx > 0 || dz > 0
      ? Math.hypot(Math.max(dx, 0), Math.max(dz, 0))
      : Math.max(dx, dz);
  };
}

function stationZones(): Zone[] {
  const { station } = SCATTER_CLEARANCE;
  return STATIONS.flatMap(({ id, position: [x, , z] }) => {
    const zones = [circle(x, z, station)];
    // The banner row is much wider than a single spot.
    if (id === "banners") {
      const half = ((BANNER_ROW.count - 1) * BANNER_ROW.spacing) / 2;
      zones.push(rectangle(x, z, (half + station) * 2, station * 2));
    }
    return zones;
  });
}

const { parapet, scale, backZ } = STAIR;

/** The stairs, and room round each fixed stone piece. */
const monumentZones: Zone[] = [
  rectangle(
    STAIR_ORIGIN.x,
    STAIR_ORIGIN.z,
    parapet.outer * 2 * scale,
    (parapet.frontZ - backZ) * scale,
  ),
  ...[
    ...MONUMENT_PILLARS,
    ...STATUES,
    ...PLATFORM_BRAZIERS,
    ...SITE_BRAZIERS_PLACED,
  ].map(
    ({ position: [x, , z] }) => circle(x, z, STONE_SIZES.pillar.width),
  ),
];

const fixed: Zone[] = [
  ...stationZones(),
  ...monumentZones,
  circle(SPAWN[0], SPAWN[2], SCATTER_CLEARANCE.spawn),
  (x, z) => ISLAND_RADIUS - SCATTER_CLEARANCE.rim - Math.hypot(x, z),
];

/** Every excluded area, including the avenue. */
export const scatterZones = (avenue: Avenue): Zone[] => [
  ...fixed,
  // Walls and braziers stand just outside the road.
  (x, z) => avenue.distanceFrom(x, z) - 1 - SCATTER_CLEARANCE.path,
];
