import { useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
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
import { useInteract } from "./useInteract";
import { useProximity } from "./useProximity";

type StationProps = StationConfig & {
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
  autoOpen = false,
  rotation = [0, 0, 0],
  scale = [1, 1, 1],
  base,
  children,
}: StationProps) {
  const root = useRef<Group>(null);
  const pop = useRef<Group>(null);
  const isActive = useWorldStore((state) => state.activeStationId === id);
  const size = useTuning((state) => state[`${id}Scale`]);
  const { ringRadius, labelHeight, blockers } = STATION_PARTS[id];

  useProximity(id, root, interactRadius);
  useInteract(id, panelKey, isActive, autoOpen);

  useFrame((_, delta) => {
    if (!pop.current) return;
    const target = isActive ? STATION_ACTIVE_SCALE : 1;
    const { y } = pop.current.scale;
    const next = y + (target - y) * smoothing(STATION_FADE_LERP, delta);
    // The long lantern path only grows upward; growing sideways would slide
    // its end lamps off their blockers.
    const side = id === "lanternPath" ? 1 : next;
    pop.current.scale.set(side, next, side);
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
        active={isActive}
      />
    </group>
  );
}
