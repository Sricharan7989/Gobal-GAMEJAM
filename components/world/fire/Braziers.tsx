import { useEffect, useMemo, useRef } from "react";
import {
  Instance,
  Instances,
  useGLTF,
  type PositionMesh,
} from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { MeshBasicMaterial, MeshLambertMaterial } from "three";
import { flicker } from "@/lib/flicker";
import type { Brazier } from "@/lib/monument";
import { FIRE, STONE_MODELS } from "@/lib/world-config";
import { castsShadow, stoneParts } from "../stone/stoneParts";

const BURNING = ["Ember", "Flame_Outer", "Flame_Inner"];

/** Flames are unlit, so each instance's colour alone says how bright it is. */
export default function Braziers({ braziers }: { braziers: Brazier[] }) {
  const { scene } = useGLTF(STONE_MODELS.brazier);
  const flames = useRef(new Map<string, { mesh: PositionMesh; seed: number }>());
  const parts = useMemo(
    () =>
      stoneParts(scene).map((part) => {
        const source = part.material;
        const burns = BURNING.includes(source.name);
        if (!burns || !(source instanceof MeshLambertMaterial)) {
          return { ...part, burns: false };
        }
        const material = new MeshBasicMaterial({
          name: source.name,
          color: source.color,
          toneMapped: false,
        });
        return { ...part, burns, material };
      }),
    [scene],
  );
  useEffect(
    () => () => parts.forEach(({ material }) => material.dispose()),
    [parts],
  );

  useFrame(({ clock }) => {
    flames.current.forEach(({ mesh, seed }) => {
      mesh.color.setScalar(FIRE.flameGain * flicker(seed, clock.elapsedTime));
    });
  });

  return parts.map((part) => (
    <Instances
      key={part.geometry.uuid}
      limit={braziers.length}
      geometry={part.geometry}
      material={part.material}
      castShadow={!part.burns && castsShadow(part)}
      receiveShadow={!part.burns}
      frustumCulled={false}
    >
      {braziers.map(({ position, scale }, seed) => (
        <Instance
          key={seed}
          position={position}
          scale={scale}
          ref={
            part.burns
              ? (mesh: PositionMesh | null) => {
                  const key = `${part.material.name} ${seed}`;
                  if (mesh) flames.current.set(key, { mesh, seed });
                }
              : undefined
          }
        />
      ))}
    </Instances>
  ));
}
