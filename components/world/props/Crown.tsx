import { useMemo, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import {
  AdditiveBlending,
  Mesh,
  MeshStandardMaterial,
  type Group,
  type PointLight,
  type Sprite,
} from "three";
import { crownMood } from "@/lib/arrival";
import { usePropTransform } from "@/lib/props";
import { useTuning } from "@/lib/tuning";
import {
  CROWN_BOB_SPEED,
  CROWN_LIGHT,
  CROWN_PULSE,
  LIGHT_COLORS,
  PROPS,
} from "@/lib/world-config";
import { glowTexture } from "../lantern-path/glowTexture";
import { modelParts } from "../modelParts";

/** The beacon over the throne: spins, bobs and glows. */
export default function Crown() {
  const { scene } = useGLTF(PROPS.crown.url);
  const { position, rotation, scale } = usePropTransform("crown");
  const float = useRef<Group>(null);
  const spin = useRef<Group>(null);
  const light = useRef<PointLight>(null);
  const halo = useRef<Sprite>(null);

  // Own materials, glowing in the model's colours: gold stays gold, gems red.
  const parts = useMemo(
    () =>
      modelParts(scene).map(({ geometry, material }) => {
        const color =
          material instanceof MeshStandardMaterial
            ? material.color.clone()
            : undefined;
        return {
          geometry,
          // The model has no normals, so it has to be shaded flat.
          material: new MeshStandardMaterial({
            color,
            emissive: color,
            flatShading: true,
          }),
        };
      }),
    [scene],
  );

  useFrame(({ clock }, delta) => {
    const tuning = useTuning.getState();
    const { pulse, lift } = crownMood;
    const crownGlow =
      tuning.crownGlow * (1 + crownMood.glow + pulse * CROWN_PULSE.glow);
    if (float.current) {
      const bob = Math.sin(clock.elapsedTime * CROWN_BOB_SPEED);
      float.current.position.y = bob * tuning.crownBob + lift;
      float.current.scale.setScalar(1 + pulse * CROWN_PULSE.scale);
    }
    if (spin.current) {
      spin.current.rotation.y += tuning.crownSpin * crownMood.spin * delta;
    }
    spin.current?.traverse((object) => {
      if (object instanceof Mesh) object.material.emissiveIntensity = crownGlow;
    });
    if (light.current) {
      light.current.intensity = CROWN_LIGHT.intensity * crownGlow;
    }
    if (halo.current) {
      halo.current.material.opacity = Math.min(0.35 * crownGlow, 1);
    }
  });

  return (
    <group position={position}>
      <group ref={float}>
        <group rotation={rotation} scale={scale}>
          <group ref={spin}>
            {parts.map(({ geometry, material }) => (
              <mesh
                key={geometry.uuid}
                geometry={geometry}
                material={material}
              />
            ))}
          </group>
        </group>
        <pointLight
          ref={light}
          color={LIGHT_COLORS.gold}
          distance={CROWN_LIGHT.distance}
        />
        <sprite ref={halo} scale={CROWN_LIGHT.halo} raycast={() => null}>
          <spriteMaterial
            map={glowTexture}
            color={LIGHT_COLORS.gold}
            transparent
            depthWrite={false}
            blending={AdditiveBlending}
            fog={false}
          />
        </sprite>
      </group>
    </group>
  );
}
