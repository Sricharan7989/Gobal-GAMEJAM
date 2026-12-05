import { useRef, type RefObject } from "react";
import { Instance, Instances, type PositionMesh } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, Color } from "three";
import type { Placement } from "@/lib/props";
import { FIRE, GUARD, LIGHT_COLORS } from "@/lib/world-config";
import { glowTexture } from "../fire/glowTexture";
import type { GuardLevel } from "./useGuardLevels";

const gold = new Color(LIGHT_COLORS.gold);

/** Light at the feet of soldiers who are, or have been, read. */
export default function GuardGlows({
  soldiers,
  levels,
}: {
  soldiers: Placement[];
  levels: RefObject<GuardLevel[]>;
}) {
  const pools = useRef<(PositionMesh | null)[]>([]);

  useFrame(() => {
    levels.current.forEach(({ glow }, index) => {
      pools.current[index]?.color.copy(gold).multiplyScalar(glow);
    });
  });

  return (
    <Instances limit={soldiers.length} frustumCulled={false}>
      <circleGeometry args={[GUARD.glow.radius, 32]} />
      <meshBasicMaterial
        map={glowTexture}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
        toneMapped={false}
        fog={false}
      />
      {soldiers.map(({ x, z }, index) => (
        <Instance
          key={index}
          ref={(pool: PositionMesh | null) => {
            pools.current[index] = pool;
          }}
          position={[x, FIRE.decal.lift, z]}
          rotation={[-Math.PI / 2, 0, 0]}
        />
      ))}
    </Instances>
  );
}
