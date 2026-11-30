import { useRef, type RefObject } from "react";
import { Instance, Instances, type PositionMesh } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, Color } from "three";
import type { Placement, Transform } from "@/lib/props";
import { LAMP_POOL, LIGHT_COLORS } from "@/lib/world-config";
import { lanternPoint } from "./lanternPoint";
import { glowTexture } from "./glowTexture";

const gold = new Color(LIGHT_COLORS.gold);

/** Light on the ground under each lantern. */
export default function LampPools({
  lamps,
  transform,
  levels,
}: {
  lamps: Placement[];
  transform: Transform;
  levels: RefObject<number[]>;
}) {
  const pools = useRef<(PositionMesh | null)[]>([]);

  useFrame(() => {
    levels.current.forEach((level, index) => {
      // Additive, so darker is fainter. Squared to keep untouched lamps dark.
      pools.current[index]?.color
        .copy(gold)
        .multiplyScalar(level * level * LAMP_POOL.strength);
    });
  });

  return (
    <Instances limit={lamps.length} frustumCulled={false}>
      <circleGeometry args={[LAMP_POOL.radius, 32]} />
      <meshBasicMaterial
        map={glowTexture}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
        toneMapped={false}
        fog={false}
      />
      {lamps.map((lamp, index) => {
        const [x, , z] = lanternPoint(lamp, transform);
        return (
          <Instance
            key={index}
            ref={(instance: PositionMesh | null) => {
              pools.current[index] = instance;
            }}
            position={[x, 0.02, z]}
            rotation={[-Math.PI / 2, 0, 0]}
          />
        );
      })}
    </Instances>
  );
}
