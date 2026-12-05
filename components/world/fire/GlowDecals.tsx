import { useRef } from "react";
import { Instance, Instances, type PositionMesh } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, Color } from "three";
import { flicker } from "@/lib/flicker";
import { FIRE, LIGHT_COLORS, STONE_MAX, type Vec3 } from "@/lib/world-config";
import { glowTexture } from "./glowTexture";

export interface Glow {
  position: Vec3;
  radius: number;
  seed: number;
}

const gold = new Color(LIGHT_COLORS.gold);

/** What looks like firelight on the ground, in one draw call and no lights. */
export default function GlowDecals({ glows }: { glows: Glow[] }) {
  const decals = useRef<(PositionMesh | null)[]>([]);

  useFrame(({ clock }) => {
    glows.forEach(({ seed }, index) => {
      decals.current[index]?.color
        .copy(gold)
        .multiplyScalar(FIRE.decal.strength * flicker(seed, clock.elapsedTime));
    });
  });

  return (
    <Instances limit={STONE_MAX} frustumCulled={false}>
      <circleGeometry args={[1, 32]} />
      <meshBasicMaterial
        map={glowTexture}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
        toneMapped={false}
        fog={false}
      />
      {glows.map(({ position, radius }, index) => (
        <Instance
          key={index}
          ref={(instance: PositionMesh | null) => {
            decals.current[index] = instance;
          }}
          position={position}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={radius}
        />
      ))}
    </Instances>
  );
}
