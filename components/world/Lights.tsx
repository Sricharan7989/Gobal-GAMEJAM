import { COLORS, ISLAND_RADIUS, LIGHT_COLORS } from "@/lib/world-config";

const SHADOW_EXTENT = ISLAND_RADIUS + 2;

/** Sky light only. Gold point lights live with the stations they belong to. */
export default function Lights() {
  return (
    <>
      <ambientLight color={LIGHT_COLORS.ambient} intensity={1.4} />
      {/* Violet night-sky fill, so faces turned to the camera stay readable. */}
      <directionalLight
        color={COLORS.accentAlt}
        position={[6, 8, 20]}
        intensity={0.5}
      />
      {/* Behind the island, so the throne gets a rim of moonlight. */}
      <directionalLight
        castShadow
        color={LIGHT_COLORS.moon}
        position={[-10, 24, -20]}
        intensity={2.4}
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
