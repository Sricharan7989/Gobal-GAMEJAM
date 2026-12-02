import { useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { useArrival } from "@/lib/arrival";
import { useWorldStore } from "@/lib/store";
import { useTuning } from "@/lib/tuning";
import {
  INTERACT_RADIUS,
  STATION_ACTIVE_SCALE,
  STATION_FADE_LERP,
  STATION_PARTS,
  type Station as StationConfig,
} from "@/lib/world-config";
import { smoothing } from "../movement";
import Blockers from "./Blockers";
import StationLabel from "./StationLabel";
import StationRing from "./StationRing";
import { useStationBlockers } from "./useStationBlockers";
import { useInteract } from "./useInteract";
import { useProximity } from "./useProximity";

type StationProps = StationConfig & {
  label: string;
  /** Scenery that must not grow or be rescaled, such as walkable surfaces. */
  base?: ReactNode;
  children: ReactNode;
};

export default function Station({
  id,
  label,
  position,
  interactRadius = INTERACT_RADIUS,
  panelKey,
  rotation = [0, 0, 0],
  scale = [1, 1, 1],
  base,
  children,
}: StationProps) {
  const root = useRef<Group>(null);
  const pop = useRef<Group>(null);
  const isActive = useWorldStore((state) => state.activeStationId === id);
  // From the throne view, its own label would sit right over the crown.
  const isLabelHidden = useArrival(
    (state) => id === "throne" && state.isSummitView,
  );
  const size = useTuning((state) => state[`${id}Scale`]);
  const { ringRadius, labelHeight } = STATION_PARTS[id];
  const blockers = useStationBlockers(id);

  useProximity(id, root, interactRadius);
  useInteract(panelKey, isActive);

  useFrame((_, delta) => {
    if (!pop.current) return;
    const target = isActive ? STATION_ACTIVE_SCALE : 1;
    const { x } = pop.current.scale;
    pop.current.scale.setScalar(
      x + (target - x) * smoothing(STATION_FADE_LERP, delta),
    );
  });

  return (
    // Dev placement mode finds this group by its name.
    <group
      ref={root}
      name={id}
      position={position}
      rotation={rotation}
      scale={scale}
    >
      {base}
      <group scale={size}>
        <group ref={pop}>{children}</group>
        <Blockers specs={blockers} />
      </group>
      <StationRing
        active={isActive}
        radius={ringRadius}
        y={0.03 - position[1]}
      />
      <StationLabel
        position={[0, labelHeight * size, 0]}
        text={label}
        active={isActive && !isLabelHidden}
      />
    </group>
  );
}
