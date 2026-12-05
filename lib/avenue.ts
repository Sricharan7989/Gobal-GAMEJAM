import { useMemo } from "react";
import { useShallow } from "zustand/react/shallow";
import {
  avenueFrame,
  buildWalls,
  pave,
  SIDES,
  type AvenueFrame,
  type AvenueSettings,
} from "@/lib/avenue-frame";
import { team } from "@/lib/content";
import { flankTorches } from "@/lib/flank-torches";
import { layoutGate } from "@/lib/gate";
import { brazier, brazierBlocker } from "@/lib/monument";
import { uniform } from "@/lib/placement";
import type { Placement } from "@/lib/props";
import { mountTorch, type Torch } from "@/lib/torches";
import { AVENUE_KEYS, useTuning } from "@/lib/tuning";
import {
  AVENUE,
  AVENUE_TORCH_LIGHT_EVERY,
  GATE,
  GUARD,
  STAIR,
  STAIR_FOOT_Z,
  STONE_SIZES,
  type BlockerSpec,
} from "@/lib/world-config";

/**
 * One soldier per organizer, alternating sides with the first nearest the
 * throne, so an odd one out stands on the left.
 */
function postGuard(frame: AvenueFrame, settings: AvenueSettings): Placement[] {
  const { roadWidth, soldierInset, soldierStagger } = settings;
  return team.map((_, index) => {
    const side = SIDES[index % 2];
    const onSide = Math.floor((team.length + (side === 1 ? 1 : 0)) / 2);
    const slot = frame.length / onSide;
    const along =
      frame.length -
      (Math.floor(index / 2) + 0.5) * slot +
      (side * soldierStagger) / 2;
    const spot = frame.at(along, side * (roadWidth / 2 - soldierInset));
    return { ...spot, yaw: frame.inward(side) };
  });
}

/** Just beyond the throne end; the gate end is framed by the gate's own. */
function endBraziers(
  frame: AvenueFrame,
  { brazierScale }: AvenueSettings,
  offset: number,
) {
  const clear = STONE_SIZES.brazier.radius * brazierScale + 0.05;
  return SIDES.map((side) => {
    const { x, z } = frame.at(frame.length + clear, side * offset);
    return brazier(x, 0, z, brazierScale, true);
  });
}

/** Spaced evenly between the ends, swapping sides so the light staggers. */
function hangTorches(frame: AvenueFrame, settings: AvenueSettings): Torch[] {
  const { roadWidth, torchSpacing, torchHeight } = settings;
  const count = Math.max(0, Math.round(frame.length / torchSpacing) - 1);
  return Array.from({ length: count }, (_, index) => {
    const side = SIDES[index % 2];
    const along = (frame.length * (index + 1)) / (count + 1);
    const { x, z } = frame.at(along, side * (roadWidth / 2));
    const wall = { position: [x, 0, z], yaw: frame.inward(side) } as const;
    return {
      ...mountTorch(
        { ...wall, position: [...wall.position], scale: uniform(1) },
        [0, torchHeight, 0],
      ),
      real: (index + 1) % AVENUE_TORCH_LIGHT_EVERY === 0,
    };
  });
}

export function layoutAvenue(settings: AvenueSettings, gateScale: number) {
  const frame = avenueFrame(settings);
  const walls = buildWalls(frame, settings);
  const soldiers = postGuard(frame, settings);
  const gate = layoutGate(frame, settings, walls.offset, gateScale);
  const braziers = [
    ...gate.braziers,
    ...endBraziers(frame, settings, walls.offset),
  ];
  // The road runs back to the gate, and a narrower apron up to the stairs.
  const front = frame.local(0, GATE.z).along;
  const stairs = frame.local(0, STAIR_FOOT_Z).along;
  const tiles = [
    ...pave(frame, settings, 0, frame.length, settings.roadWidth),
    ...pave(frame, settings, front, 0, settings.roadWidth),
    ...pave(frame, settings, frame.length, stairs, STAIR.halfWidth * 2.5),
  ];
  const blockers: BlockerSpec[] = [
    ...walls.blockers,
    ...gate.blockers,
    ...braziers.map(brazierBlocker),
    ...soldiers.map(({ x, z }) => ({ x, z, radius: GUARD.blockerRadius })),
  ];

  return {
    ...frame,
    settings,
    tiles,
    walls: [...walls.pieces, ...gate.walls],
    soldiers,
    braziers,
    torches: [
      ...gate.torches,
      ...hangTorches(frame, settings),
      ...flankTorches(frame, walls.pieces, walls.offset),
    ],
    blockers,
    start: frame.at(0, 0),
    middle: frame.at(frame.length / 2, 0),
  };
}

export type Avenue = ReturnType<typeof layoutAvenue>;

const NAMES = Object.keys(AVENUE) as (keyof AvenueSettings)[];

/** The avenue as the dev sliders currently describe it. */
export function useAvenue() {
  const values = useTuning(
    useShallow((state) => AVENUE_KEYS.map((key) => state[key])),
  );
  const gateScale = useTuning((state) => state.gateScale);
  return useMemo(() => {
    const settings = { ...AVENUE };
    NAMES.forEach((name, index) => {
      settings[name] = values[index];
    });
    return layoutAvenue(settings, gateScale);
  }, [values, gateScale]);
}
