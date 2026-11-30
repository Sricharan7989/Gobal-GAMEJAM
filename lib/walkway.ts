import { CubicBezierCurve, Vector2 } from "three";
import { seededRandom } from "@/lib/random";
import { SPAWN, STATIONS, THRONE_PLATFORM, WALKWAY } from "@/lib/world-config";

export interface Stone {
  x: number;
  z: number;
  yaw: number;
  radius: number;
  /** Depth as a fraction of width. */
  squash: number;
  /** Brightness multiplier. */
  shade: number;
}

const throne = STATIONS.find(({ id }) => id === "throne");
const { radius, stepCount, stepDepth } = THRONE_PLATFORM;
const [throneX, , throneZ] = throne?.position ?? SPAWN;

/** The ground point where the throne steps begin. */
const stepsFoot = new Vector2(
  throneX,
  throneZ + radius + stepCount * stepDepth,
);

/** Two staggered stones across, along a shallow S from spawn to the steps. */
function layStones(): Stone[] {
  const start = new Vector2(SPAWN[0], SPAWN[2]);
  const third = stepsFoot.clone().sub(start).divideScalar(3);
  const side = new Vector2(WALKWAY.sway, 0);
  const curve = new CubicBezierCurve(
    start,
    start.clone().add(third).add(side),
    stepsFoot.clone().sub(third).sub(side),
    stepsFoot,
  );
  const random = seededRandom(WALKWAY.seed);
  const jitter = (amount: number) => (random() - 0.5) * 2 * amount;
  const rows = Math.floor(curve.getLength() / WALKWAY.spacing);

  return Array.from({ length: rows * 2 }, (_, index) => {
    const lane = index % 2 === 0 ? -1 : 1;
    const along = (Math.floor(index / 2) + (lane > 0 ? 0.75 : 0.25)) / rows;
    const point = curve.getPointAt(along);
    const tangent = curve.getTangentAt(along);
    const across = lane * (WALKWAY.width / 4) + jitter(0.08);
    return {
      x: point.x - tangent.y * across,
      z: point.y + tangent.x * across,
      yaw: random() * Math.PI,
      radius: WALKWAY.stoneRadius * (1 + jitter(0.18)),
      squash: 0.8 + jitter(0.12),
      shade: 1 + jitter(0.22),
    };
  });
}

export const STONES = layStones();
