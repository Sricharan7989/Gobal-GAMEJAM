import { useMemo } from "react";
import { useAvenue } from "@/lib/avenue";
import type { Piece } from "@/lib/placement";
import { seededRandom } from "@/lib/random";
import { ruinPiece, type Between, type Ruin } from "@/lib/ruin-piece";
import { scatterZones, type Zone } from "@/lib/scatter-zones";
import { mountTorch } from "@/lib/torches";
import { useTuning } from "@/lib/tuning";
import { ISLAND_RADIUS, RUINS, STONE_SIZES } from "@/lib/world-config";

type Spot = { x: number; z: number };

const near = (a: Spot, b: Spot, gap: number) =>
  Math.hypot(a.x - b.x, a.z - b.z) < gap;

function layRuins(clusters: number, seed: number, zones: Zone[]) {
  const random = seededRandom(seed);
  const between: Between = ({ min, max }) => min + random() * (max - min);
  const disc = (centre: Spot, radius: number) => {
    const angle = random() * Math.PI * 2;
    const reach = Math.sqrt(random()) * radius;
    return {
      x: centre.x + Math.cos(angle) * reach,
      z: centre.z + Math.sin(angle) * reach,
    };
  };
  const placed: Ruin[] = [];
  const centres: Spot[] = [];

  function cluster(centre: Spot) {
    const wanted = Math.round(between(RUINS.pieces));
    const group: Ruin[] = [];
    for (let i = 0; i < RUINS.attempts && group.length < wanted; i++) {
      const ruin = ruinPiece(disc(centre, RUINS.spread), random, between);
      const { x, z, radius } = ruin.area;
      if (zones.some((zone) => zone(x, z) < radius)) continue;
      const crowded = [...placed, ...group].some(({ area }) =>
        near(area, ruin.area, (area.radius + radius) * 0.65),
      );
      if (!crowded) group.push(ruin);
    }
    return group;
  }

  for (let i = 0; i < clusters * RUINS.attempts; i++) {
    if (centres.length >= clusters) break;
    const centre = disc({ x: 0, z: 0 }, ISLAND_RADIUS);
    if (centres.some((other) => near(other, centre, RUINS.clusterGap))) continue;
    const group = cluster(centre);
    // A lone stone is not a ruin.
    if (group.length < RUINS.pieces.min) continue;
    centres.push(centre);
    placed.push(...group);
  }

  const torches = placed
    .filter(({ kind, fallen }) => kind === "wall" && !fallen)
    .filter(() => random() < RUINS.torchShare)
    .map(({ piece }) =>
      mountTorch(piece, [
        0,
        STONE_SIZES.wall.height * 0.55,
        STONE_SIZES.wall.depth / 2,
      ]),
    );
  const of = (kind: Ruin["kind"]): Piece[] =>
    placed.filter((ruin) => ruin.kind === kind).map(({ piece }) => piece);
  return { all: placed, pillars: of("pillar"), walls: of("wall"), torches };
}

/** The same seed and sliders always give the same ruins. */
export function useRuins() {
  const avenue = useAvenue();
  const clusters = useTuning((state) => state.ruinClusters);
  const seed = useTuning((state) => state.ruinSeed);
  return useMemo(
    () => layRuins(clusters, seed, scatterZones(avenue)),
    [avenue, clusters, seed],
  );
}
