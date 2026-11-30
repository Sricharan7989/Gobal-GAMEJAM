import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Instance, Instances, type PositionMesh } from "@react-three/drei";
import { AdditiveBlending, Color } from "three";
import { useTuning } from "@/lib/tuning";
import {
  COLORS,
  LAMP_HEAD_SIZE,
  LAMP_POOL,
  LIGHT_COLORS,
  STATION_FADE_LERP,
} from "@/lib/world-config";
import { smoothing } from "../movement";
import { glowTexture } from "./glowTexture";
import { stepLevels } from "./lampLevels";

const gold = new Color(LIGHT_COLORS.gold);

/** Posts, glowing heads and light pools: one draw call each. */
export default function LampPosts({
  lamps,
}: {
  lamps: { x: number; z: number }[];
}) {
  const height = useTuning((state) => state.lampHeight);
  const heads = useRef<(PositionMesh | null)[]>([]);
  const pools = useRef<(PositionMesh | null)[]>([]);
  const levels = useRef<number[]>([]);
  const post = Math.max(height - LAMP_HEAD_SIZE, 0.05);

  useFrame((_, delta) => {
    stepLevels(levels.current, smoothing(STATION_FADE_LERP, delta));
    levels.current.forEach((level, index) => {
      heads.current[index]?.color.copy(gold).multiplyScalar(level);
      // Additive, so darker is fainter. Squared to keep untouched lamps dark.
      pools.current[index]?.color
        .copy(gold)
        .multiplyScalar(level * level * LAMP_POOL.strength);
    });
  });

  // Culling is off: the bounds are computed before instances register.
  return (
    <>
      <Instances
        limit={lamps.length}
        castShadow
        receiveShadow
        frustumCulled={false}
      >
        <cylinderGeometry args={[0.06, 0.08, 1, 8]} />
        <meshStandardMaterial color={COLORS.textLo} />
        {lamps.map(({ x, z }, index) => (
          <Instance
            key={index}
            position={[x, post / 2, z]}
            scale={[1, post, 1]}
          />
        ))}
      </Instances>
      <Instances limit={lamps.length} frustumCulled={false}>
        <boxGeometry args={[LAMP_HEAD_SIZE, LAMP_HEAD_SIZE, LAMP_HEAD_SIZE]} />
        <meshBasicMaterial toneMapped={false} />
        {lamps.map(({ x, z }, index) => (
          <Instance
            key={index}
            ref={(instance: PositionMesh | null) => {
              heads.current[index] = instance;
            }}
            position={[x, height - LAMP_HEAD_SIZE / 2, z]}
          />
        ))}
      </Instances>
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
        {lamps.map(({ x, z }, index) => (
          <Instance
            key={index}
            ref={(instance: PositionMesh | null) => {
              pools.current[index] = instance;
            }}
            position={[x, 0.02, z]}
            rotation={[-Math.PI / 2, 0, 0]}
          />
        ))}
      </Instances>
    </>
  );
}
