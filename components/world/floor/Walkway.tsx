import { Instance, Instances } from "@react-three/drei";
import { Color } from "three";
import { STONES } from "@/lib/walkway";
import { COLORS, WALKWAY } from "@/lib/world-config";

const stone = new Color(COLORS.textLo).lerp(new Color(COLORS.border), 0.3);
const y = WALKWAY.top - WALKWAY.thickness / 2;

/** Scenery only: not walkable and not blocking, so it cannot trip the player. */
export default function Walkway() {
  return (
    <Instances limit={STONES.length} receiveShadow frustumCulled={false}>
      <cylinderGeometry args={[1, 1, 1, 7]} />
      <meshLambertMaterial color={stone} />
      {STONES.map(({ x, z, yaw, radius, squash, shade }, index) => (
        <Instance
          key={index}
          position={[x, y, z]}
          rotation={[0, yaw, 0]}
          scale={[radius, WALKWAY.thickness, radius * squash]}
          color={[shade, shade, shade]}
        />
      ))}
    </Instances>
  );
}
