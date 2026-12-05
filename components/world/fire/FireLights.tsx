import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { PointLight } from "three";
import { flicker } from "@/lib/flicker";
import type { Brazier } from "@/lib/monument";
import type { Torch } from "@/lib/torches";
import { FIRE, LIGHT_COLORS, type Vec3 } from "@/lib/world-config";

interface Lit {
  position: Vec3;
  /** Matches the flame's own seed, so the light flickers with it. */
  seed: number;
  intensity: number;
  distance: number;
}

function lightsFor(braziers: Brazier[], torches: Torch[]): Lit[] {
  const fromBraziers = braziers.flatMap(
    ({ position: [x, y, z], scale, real, light }, seed): Lit[] => {
      if (!real) return [];
      const height = y + FIRE.light.height * scale[1];
      return [{ ...(light ?? FIRE.light), seed, position: [x, height, z] }];
    },
  );
  const fromTorches = torches.flatMap(({ flame, real }, index): Lit[] =>
    real
      ? [{ ...FIRE.torchLight, seed: braziers.length + index, position: flame }]
      : [],
  );
  return [...fromBraziers, ...fromTorches];
}

/** The few fires that cast real light. None casts shadows. */
export default function FireLights({
  braziers,
  torches,
}: {
  braziers: Brazier[];
  torches: Torch[];
}) {
  const lights = useRef<(PointLight | null)[]>([]);
  const lit = lightsFor(braziers, torches);

  useFrame(({ clock }) => {
    lit.forEach(({ seed, intensity }, index) => {
      const light = lights.current[index];
      if (light) light.intensity = intensity * flicker(seed, clock.elapsedTime);
    });
  });

  return lit.map(({ position, seed, distance }, index) => (
    <pointLight
      key={seed}
      ref={(light) => {
        lights.current[index] = light;
      }}
      position={position}
      color={LIGHT_COLORS.gold}
      distance={distance}
    />
  ));
}
