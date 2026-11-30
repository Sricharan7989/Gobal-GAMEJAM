import { Instance, Instances } from "@react-three/drei";
import {
  COLORS,
  LANTERN_PATH,
  LIGHT_COLORS,
  lampOffset,
} from "@/lib/world-config";

const { count, height, heading } = LANTERN_PATH;
const head = 0.35;
const indices = Array.from({ length: count }, (_, index) => index);

export default function LanternPath() {
  return (
    <group rotation={[0, heading, 0]}>
      {/* Culling is off: the bounds are computed before instances register. */}
      <Instances limit={count} castShadow receiveShadow frustumCulled={false}>
        <cylinderGeometry args={[0.06, 0.08, height - head, 8]} />
        <meshStandardMaterial color={COLORS.textLo} />
        {indices.map((index) => (
          <Instance
            key={index}
            position={[0, (height - head) / 2, lampOffset(index)]}
          />
        ))}
      </Instances>
      <Instances limit={count} frustumCulled={false}>
        <boxGeometry args={[head, head, head]} />
        <meshStandardMaterial
          color={LIGHT_COLORS.gold}
          emissive={LIGHT_COLORS.gold}
          emissiveIntensity={1.2}
        />
        {indices.map((index) => (
          <Instance
            key={index}
            position={[0, height - head / 2, lampOffset(index)]}
          />
        ))}
      </Instances>

      {[0.5, 3.5, 6.5].map((index) => (
        <pointLight
          key={index}
          position={[0.6, height, lampOffset(index)]}
          color={LIGHT_COLORS.gold}
          intensity={12}
          distance={9}
        />
      ))}
    </group>
  );
}
