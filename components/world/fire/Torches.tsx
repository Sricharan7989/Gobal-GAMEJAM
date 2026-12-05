import { useRef, type ReactNode } from "react";
import { Instance, Instances, type PositionMesh } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Color } from "three";
import { flicker } from "@/lib/flicker";
import type { Torch } from "@/lib/torches";
import {
  FIRE,
  LIGHT_COLORS,
  SCENE_COLORS,
  STONE_MAX,
  TORCH,
} from "@/lib/world-config";
import { torchFlame, torchStick } from "./torchGeometry";

const gold = new Color(LIGHT_COLORS.gold);

function Mounted({ torch, children }: { torch: Torch; children: ReactNode }) {
  return (
    <group position={torch.position} rotation={[0, torch.yaw, 0]}>
      <group rotation={[torch.tilt[0], 0, torch.tilt[1]]} scale={TORCH.scale}>
        {children}
      </group>
    </group>
  );
}

export default function Torches({
  torches,
  seed,
}: {
  torches: Torch[];
  seed: number;
}) {
  const flames = useRef<(PositionMesh | null)[]>([]);

  useFrame(({ clock }) => {
    torches.forEach((_, index) => {
      const level = flicker(seed + index, clock.elapsedTime);
      flames.current[index]?.color
        .copy(gold)
        .multiplyScalar(FIRE.flameGain * level);
    });
  });

  return (
    <>
      <Instances limit={STONE_MAX} geometry={torchStick} frustumCulled={false}>
        <meshLambertMaterial color={SCENE_COLORS.wood} />
        {torches.map((torch, index) => (
          <Mounted key={index} torch={torch}>
            <Instance />
          </Mounted>
        ))}
      </Instances>
      <Instances limit={STONE_MAX} geometry={torchFlame} frustumCulled={false}>
        <meshBasicMaterial toneMapped={false} />
        {torches.map((torch, index) => (
          <Mounted key={index} torch={torch}>
            <Instance
              ref={(instance: PositionMesh | null) => {
                flames.current[index] = instance;
              }}
            />
          </Mounted>
        ))}
      </Instances>
    </>
  );
}
