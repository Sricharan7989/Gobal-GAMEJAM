import { STONES } from "@/lib/walkway";
import {
  BANNER_ROW,
  ISLAND_RADIUS,
  SCATTER_CLEARANCE,
  SPAWN,
  STATIONS,
  THRONE_PLATFORM,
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
    if (id === "throne") {
      const { radius, stepCount, stepDepth, stepWidth } = THRONE_PLATFORM;
      const length = radius + stepCount * stepDepth;
      zones.push(circle(x, z, radius));
      zones.push(rectangle(x, z + length / 2, stepWidth, length));
    }
    return zones;
  });
}

const fixed: Zone[] = [
  ...stationZones(),
  ...STONES.map(({ x, z, radius }) =>
    circle(x, z, SCATTER_CLEARANCE.path + radius),
  ),
  circle(SPAWN[0], SPAWN[2], SCATTER_CLEARANCE.spawn),
  (x, z) => ISLAND_RADIUS - SCATTER_CLEARANCE.rim - Math.hypot(x, z),
];

/** Every excluded area, including one round each lamp on the lantern path. */
export const scatterZones = (lamps: { x: number; z: number }[]): Zone[] => [
  ...fixed,
  ...lamps.map(({ x, z }) => circle(x, z, SCATTER_CLEARANCE.station)),
];
