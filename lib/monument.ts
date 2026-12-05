import { uniform, type Piece } from "@/lib/placement";
import {
  BRAZIER_SITES,
  FIRE,
  MONUMENT,
  SITE_BRAZIERS,
  STAIR,
  STATIONS,
  STONE_SIZES,
  type BlockerSpec,
} from "@/lib/world-config";

const throne = STATIONS.find(({ id }) => id === "throne");
const [centreX, height, centreZ] = throne?.position ?? [0, 0, 0];

export const STAIR_ORIGIN = { x: centreX, z: centreZ + STAIR.offset };

/** A spot on a circle round the throne; 0 degrees is the stair side. */
function around(degrees: number, radius: number) {
  const angle = (degrees * Math.PI) / 180;
  return {
    x: centreX + Math.sin(angle) * radius,
    z: centreZ + Math.cos(angle) * radius,
    angle,
  };
}

const { pillars, braziers, armour, statues, tile } = MONUMENT;
const mirrored = [-1, 1];

export const MONUMENT_PILLARS: Piece[] = Array.from(
  { length: pillars.count },
  (_, index) => {
    const step = (pillars.to - pillars.from) / (pillars.count - 1);
    const { x, z, angle } = around(pillars.from + index * step, pillars.radius);
    return { position: [x, 0, z], yaw: angle, scale: uniform(pillars.scale) };
  },
);

/** The pair beside the throne. The avenue posts its own guard. */
export const ARMOUR: Piece[] = mirrored.map((side) => ({
  position: [centreX + side * armour.x, height + tile.top, centreZ + armour.z],
  yaw: -side * armour.turn,
  scale: uniform(armour.scale),
}));

export const STATUES: Piece[] = mirrored.map((side) => ({
  position: [centreX + side * statues.x, 0, centreZ + statues.z],
  yaw: side * statues.turn,
  scale: uniform(statues.scale),
}));

export interface Brazier extends Piece {
  /** Only these cast real light; the rest fake it with a glow on the ground. */
  real: boolean;
  onPlatform: boolean;
  /** Overrides the usual brazier light. */
  light?: { intensity: number; distance: number };
  /** Radius of the faked pool, where it is not the usual one. */
  glow?: number;
}

export const brazier = (
  x: number,
  y: number,
  z: number,
  scale: number,
  real: boolean,
): Brazier => ({
  position: [x, y, z],
  yaw: 0,
  scale: uniform(scale),
  real,
  onPlatform: y > 0,
});

export const brazierBlocker = ({
  position: [x, , z],
  scale,
}: Brazier): BlockerSpec => ({
  x,
  z,
  radius: STONE_SIZES.brazier.radius * scale[0],
});

/** The four on the throne platform. The avenue brings its own. */
export const PLATFORM_BRAZIERS: Brazier[] = braziers.angles.map((degrees) => {
  const { x, z } = around(degrees, braziers.radius);
  const real = braziers.lit.includes(degrees);
  return {
    ...brazier(x, height + tile.top, z, braziers.scale, real),
    light: FIRE.platformLight,
  };
});

/** The free-standing ones that took over from the lantern posts. */
export const SITE_BRAZIERS_PLACED: Brazier[] = BRAZIER_SITES.map(
  ({ x, z, real = false }) => ({
    ...brazier(x, 0, z, SITE_BRAZIERS.scale, real),
    glow: SITE_BRAZIERS.glow,
  }),
);
