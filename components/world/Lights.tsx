import { useShallow } from "zustand/react/shallow";
import { useSceneColors } from "@/lib/scene-colors";
import { useTuning } from "@/lib/tuning";
import {
  FILL_LIGHT_POSITION,
  ISLAND_RADIUS,
  MOON_LIGHT_POSITION,
} from "@/lib/world-config";

const SHADOW_EXTENT = ISLAND_RADIUS + 2;

/** Sky light only; the moon alone casts shadows. Gold lights live with props. */
export default function Lights() {
  const ambient = useTuning((state) => state.ambientIntensity);
  const moon = useTuning((state) => state.moonIntensity);
  const fill = useTuning((state) => state.fillIntensity);
  const colors = useSceneColors(
    useShallow(({ shadow, moonlight, rimLight }) => ({
      shadow,
      moonlight,
      rimLight,
    })),
  );

  return (
    <>
      <ambientLight color={colors.shadow} intensity={ambient} />
      <directionalLight
        color={colors.rimLight}
        position={FILL_LIGHT_POSITION}
        intensity={fill}
      />
      {/* Behind the island, so the throne gets a rim of moonlight. */}
      <directionalLight
        castShadow
        color={colors.moonlight}
        position={MOON_LIGHT_POSITION}
        intensity={moon}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-SHADOW_EXTENT}
        shadow-camera-right={SHADOW_EXTENT}
        shadow-camera-top={SHADOW_EXTENT}
        shadow-camera-bottom={-SHADOW_EXTENT}
        shadow-camera-far={80}
        shadow-normalBias={0.05}
      />
    </>
  );
}
