import { Instance, Instances } from "@react-three/drei";
import { COLORS, LANTERN_PATH, LIGHT_COLORS } from "@/lib/world-config";

const { count, spacing, heading } = LANTERN_PATH;
const offset = (index: number) => (index - (count - 1) / 2) * spacing;

export default function LanternPath() {
  return (
    <group rotation={[0, heading, 0]}>
      {/* Culling is off: the bounds are computed before instances register. */}
      <Instances limit={count} castShadow receiveShadow frustumCulled={false}>
        <boxGeometry args={[0.5, 0.9, 0.5]} />
        <meshStandardMaterial color={COLORS.textLo} />
        {Array.from({ length: count }, (_, index) => (
          <Instance key={index} position={[0, 0.45, offset(index)]} />
        ))}
      </Instances>

      {[0.5, 3.5, 6.5].map((index) => (
        <pointLight
          key={index}
          position={[0.8, 1.4, offset(index)]}
          color={LIGHT_COLORS.gold}
          intensity={9}
          distance={8}
        />
      ))}
    </group>
  );
}
