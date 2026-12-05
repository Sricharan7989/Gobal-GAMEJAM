import { useMemo } from "react";
import { useAvenue } from "@/lib/avenue";
import { seededRandom } from "@/lib/random";
import { useRuins } from "@/lib/ruins";
import { scatterZones, type Zone } from "@/lib/scatter-zones";
import { useTuning } from "@/lib/tuning";
import {
  ISLAND_RADIUS,
  SCATTER_MODELS,
  SCATTER_SCALE_RANGE,
} from "@/lib/world-config";

export interface Scattered {
  x: number;
  z: number;
  yaw: number;
  scale: number;
  /** World units, used to keep things clear of each other. */
  radius: number;
}

const ATTEMPTS_PER_ITEM = 80;
/** How much two neighbours' circles may overlap. */
const CROWDING = 0.75;

interface Request {
  count: number;
  falloff: number;
  seed: number;
  model: { scale: number; radius: number };
  zones: Zone[];
  taken: Scattered[];
}

/** Places items one at a time, so raising a count keeps the earlier ones. */
function scatter({ count, falloff, seed, model, zones, taken }: Request) {
  const random = seededRandom(seed);
  const placed: Scattered[] = [];
  const { min, max } = SCATTER_SCALE_RANGE;

  for (let i = 0; i < count * ATTEMPTS_PER_ITEM && placed.length < count; i++) {
    // Area grows with r, so this power gives a density of r to the falloff.
    const distance = ISLAND_RADIUS * random() ** (1 / (falloff + 2));
    const angle = random() * Math.PI * 2;
    const x = Math.cos(angle) * distance;
    const z = Math.sin(angle) * distance;
    const yaw = random() * Math.PI * 2;
    const scale = model.scale * (min + random() * (max - min));
    const radius = model.radius * scale;

    if (zones.some((zone) => zone(x, z) < radius)) continue;
    const crowded = (other: Scattered) =>
      Math.hypot(other.x - x, other.z - z) < (other.radius + radius) * CROWDING;
    if (taken.some(crowded) || placed.some(crowded)) continue;
    placed.push({ x, z, yaw, scale, radius });
  }
  return placed;
}

/** The same seed and sliders always give the same island. */
export function useScatter() {
  const avenue = useAvenue();
  const ruins = useRuins();
  const treeCount = useTuning((state) => state.treeCount);
  const rockCount = useTuning((state) => state.rockCount);
  const falloff = useTuning((state) => state.scatterFalloff);
  const seed = useTuning((state) => state.scatterSeed);

  return useMemo(() => {
    const zones = scatterZones(avenue);
    const shared = { falloff, zones };
    const stones = ruins.all.map(({ area }) => ({ ...area, yaw: 0, scale: 0 }));
    const trees = scatter({
      ...shared,
      count: treeCount,
      seed: seed * 2,
      model: SCATTER_MODELS.tree,
      taken: stones,
    });
    const rocks = scatter({
      ...shared,
      count: rockCount,
      seed: seed * 2 + 1,
      model: SCATTER_MODELS.rock,
      taken: [...stones, ...trees],
    });
    return { trees, rocks };
  }, [avenue, ruins, treeCount, rockCount, falloff, seed]);
}
