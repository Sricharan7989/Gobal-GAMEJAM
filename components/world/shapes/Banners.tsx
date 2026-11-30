import { Instance, Instances } from "@react-three/drei";
import { BANNERS, COLORS } from "@/lib/world-config";

const { count, height, width, spacing } = BANNERS;
const xs = Array.from(
  { length: count },
  (_, index) => (index - (count - 1) / 2) * spacing,
);
const cloth = height * 0.7;

export default function Banners() {
  return (
    <>
      {/* Poles. Culling is off: bounds are computed before instances register. */}
      <Instances limit={count} castShadow receiveShadow frustumCulled={false}>
        <cylinderGeometry args={[0.06, 0.06, height, 8]} />
        <meshStandardMaterial color={COLORS.textLo} />
        {xs.map((x) => (
          <Instance key={x} position={[x, height / 2, 0]} />
        ))}
      </Instances>
      <Instances limit={count} castShadow receiveShadow frustumCulled={false}>
        <boxGeometry args={[width, cloth, 0.06]} />
        <meshStandardMaterial color={COLORS.textLo} />
        {xs.map((x) => (
          <Instance key={x} position={[x, height - cloth / 2 - 0.1, 0.07]} />
        ))}
      </Instances>
    </>
  );
}
