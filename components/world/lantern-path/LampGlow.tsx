import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  AdditiveBlending,
  type Group,
  type PointLight,
  type Sprite,
} from "three";
import { LAMPS } from "@/lib/lantern-path";
import { selectActiveLampId, useWorldStore } from "@/lib/store";
import { useTuning } from "@/lib/tuning";
import {
  LAMP_HALO,
  LAMP_HEAD_SIZE,
  LAMP_LIGHT,
  LIGHT_COLORS,
  STATION_FADE_LERP,
} from "@/lib/world-config";
import { smoothing } from "../movement";
import { glowTexture } from "./glowTexture";

/*
 * Two lights cross-fade between neighbouring lamps. A light per lamp would cost
 * every material in the scene, and changing the light count recompiles shaders.
 */
const SLOTS = [0, 1];

export default function LampGlow({
  lamps,
}: {
  lamps: { x: number; z: number }[];
}) {
  const height = useTuning((state) => state.lampHeight);
  const groups = useRef<(Group | null)[]>([]);
  const lights = useRef<(PointLight | null)[]>([]);
  const halos = useRef<(Sprite | null)[]>([]);
  const slots = useRef(SLOTS.map(() => ({ lamp: -1, level: 0 })));

  useFrame((_, delta) => {
    const activeId = selectActiveLampId(useWorldStore.getState());
    const active = LAMPS.findIndex(({ id }) => id === activeId);
    const [first, second] = slots.current;
    if (active >= 0 && first.lamp !== active && second.lamp !== active) {
      (first.level <= second.level ? first : second).lamp = active;
    }
    const amount = smoothing(STATION_FADE_LERP, delta);

    slots.current.forEach((slot, index) => {
      const target = active >= 0 && slot.lamp === active ? 1 : 0;
      slot.level += (target - slot.level) * amount;
      const lamp = lamps[slot.lamp];
      if (lamp) {
        groups.current[index]?.position.set(
          lamp.x,
          height - LAMP_HEAD_SIZE / 2,
          lamp.z,
        );
      }
      const light = lights.current[index];
      if (light) light.intensity = LAMP_LIGHT.intensity * slot.level;
      const halo = halos.current[index];
      if (halo) halo.material.opacity = LAMP_HALO.opacity * slot.level;
    });
  });

  return SLOTS.map((index) => (
    <group
      key={index}
      ref={(group) => {
        groups.current[index] = group;
      }}
    >
      <pointLight
        ref={(light) => {
          lights.current[index] = light;
        }}
        color={LIGHT_COLORS.gold}
        intensity={0}
        distance={LAMP_LIGHT.distance}
      />
      <sprite
        ref={(halo) => {
          halos.current[index] = halo;
        }}
        scale={LAMP_HALO.size}
        raycast={() => null}
      >
        <spriteMaterial
          map={glowTexture}
          color={LIGHT_COLORS.gold}
          opacity={0}
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
          fog={false}
        />
      </sprite>
    </group>
  ));
}
