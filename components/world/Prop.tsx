import { useEffect, useMemo } from "react";
import { Instance, Instances, useGLTF } from "@react-three/drei";
import type { Placement } from "@/lib/props";
import { PROPS, type Vec3 } from "@/lib/world-config";
import { cloneModel, isSkinned, modelParts, nightParts } from "./modelParts";
import { useTints } from "./useTints";

interface PropProps {
  url: string;
  position?: Vec3;
  rotation?: Vec3;
  scale?: number;
  /** Model units to raise by, inside the scale. */
  lift?: number;
  selfLight?: number;
  /** Draws one instanced copy per placement. Static models only. */
  instances?: Placement[];
}

export default function Prop({
  url,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  lift = 0,
  selfLight = 0,
  instances,
}: PropProps) {
  const { scene } = useGLTF(url);
  const skinned = useMemo(() => isSkinned(scene), [scene]);
  const copy = useMemo(
    () => (skinned ? cloneModel(scene) : null),
    [scene, skinned],
  );
  const tints = useTints();
  const parts = useMemo(
    () => (skinned ? [] : nightParts(modelParts(scene), selfLight, tints)),
    [scene, skinned, selfLight, tints],
  );
  useEffect(
    () => () => parts.forEach(({ material }) => material.dispose()),
    [parts],
  );

  if (instances) {
    // Culling is off: bounds are computed before instances register.
    return parts.map((part) => (
      <Instances
        key={part.geometry.uuid}
        limit={instances.length}
        geometry={part.geometry}
        material={part.material}
        castShadow
        receiveShadow
        frustumCulled={false}
      >
        {instances.map(({ x, z, yaw }, index) => (
          <group key={index} position={[x, 0, z]} rotation={[0, yaw, 0]}>
            <group position={position} rotation={rotation} scale={scale}>
              <Instance position={[0, lift, 0]} />
            </group>
          </group>
        ))}
      </Instances>
    ));
  }

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <group position={[0, lift, 0]}>
        {copy ? (
          <primitive object={copy} />
        ) : (
          parts.map((part) => (
            <mesh
              key={part.geometry.uuid}
              geometry={part.geometry}
              material={part.material}
              castShadow
              receiveShadow
            />
          ))
        )}
      </group>
    </group>
  );
}

// Fetched up front, so nothing pops in late.
for (const { url } of Object.values(PROPS)) useGLTF.preload(url);
