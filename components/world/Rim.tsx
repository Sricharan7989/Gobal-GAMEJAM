import { AdditiveBlending, DoubleSide, Vector2 } from "three";
import { COLORS, ISLAND_RADIUS, RIM } from "@/lib/world-config";

const SEGMENTS = 96;
const outer = ISLAND_RADIUS + RIM.width;

// Cross-section of a low wall, swept round the island.
const profile = [
  new Vector2(ISLAND_RADIUS, 0),
  new Vector2(ISLAND_RADIUS, RIM.height),
  new Vector2(outer, RIM.height),
  new Vector2(outer, 0),
];

/** A line on top of the wall, and a wider, fainter one for the glow. */
const GLOW = [
  { from: 0.05, to: 0.13, strength: 1 },
  { from: -0.1, to: 0.3, strength: 0.3 },
];

export default function Rim() {
  return (
    <group>
      <mesh castShadow receiveShadow>
        <latheGeometry args={[profile, SEGMENTS]} />
        <meshStandardMaterial
          color={COLORS.textLo}
          side={DoubleSide}
          flatShading
        />
      </mesh>
      {GLOW.map(({ from, to, strength }) => (
        <mesh
          key={from}
          position={[0, RIM.height + 0.01, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry
            args={[ISLAND_RADIUS + from, ISLAND_RADIUS + to, SEGMENTS]}
          />
          {/* Unfogged, so the edge reads from across the island. */}
          <meshBasicMaterial
            color={COLORS.accent}
            transparent
            opacity={RIM.glowOpacity * strength}
            blending={AdditiveBlending}
            depthWrite={false}
            fog={false}
          />
        </mesh>
      ))}
    </group>
  );
}
