import { useTuning } from "@/lib/tuning";
import {
  COLORS,
  FILL_INTENSITY,
  ISLAND_RADIUS,
  LIGHT_COLORS,
} from "@/lib/world-config";

const SHADOW_EXTENT = ISLAND_RADIUS + 2;

/** Sky light only; the moon alone casts shadows. Gold lights live with props. */
export default function Lights() {
  const ambient = useTuning((state) => state.ambientIntensity);
  const moon = useTuning((state) => state.moonIntensity);

  return (
    <>
      <ambientLight color={LIGHT_COLORS.ambient} intensity={ambient} />
      <directionalLight
        color={COLORS.accentAlt}
        position={[6, 8, 20]}
        intensity={FILL_INTENSITY}
      />
      {/* Behind the island, so the throne gets a rim of moonlight. */}
      <directionalLight
        castShadow
        color={LIGHT_COLORS.moon}
        position={[-10, 24, -20]}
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
