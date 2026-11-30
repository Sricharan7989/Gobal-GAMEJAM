import { useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import type { PointLight } from "three";
import type { Placement, Transform } from "@/lib/props";
import { useTuning } from "@/lib/tuning";
import {
  LANTERN_LEVEL,
  LIGHT_COLORS,
  MAX_LANTERN_LIGHTS,
} from "@/lib/world-config";
import { lanternPoint } from "./lanternPoint";

/**
 * A warm pool under each lantern, brighter once visited. The count is fixed by
 * the timeline, so no shaders recompile while playing. None casts shadows.
 */
export default function LampLights({
  lamps,
  transform,
  levels,
}: {
  lamps: Placement[];
  transform: Transform;
  levels: RefObject<number[]>;
}) {
  const lights = useRef<(PointLight | null)[]>([]);
  const radius = useTuning((state) => state.lanternRadius);

  useFrame(() => {
    const { lanternIntensity } = useTuning.getState();
    lights.current.forEach((light, index) => {
      if (!light) return;
      const level = levels.current[index] ?? 0;
      light.intensity =
        lanternIntensity * (LANTERN_LEVEL.base + level * LANTERN_LEVEL.gain);
    });
  });

  return lamps.slice(0, MAX_LANTERN_LIGHTS).map((lamp, index) => (
    <pointLight
      key={index}
      ref={(light) => {
        lights.current[index] = light;
      }}
      position={lanternPoint(lamp, transform)}
      color={LIGHT_COLORS.gold}
      distance={radius}
    />
  ));
}
