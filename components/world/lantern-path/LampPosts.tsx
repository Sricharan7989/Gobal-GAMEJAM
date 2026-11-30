import { useMemo, useRef, type RefObject } from "react";
import {
  Instance,
  Instances,
  useGLTF,
  type PositionMesh,
} from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { MeshBasicMaterial, MeshStandardMaterial } from "three";
import type { Placement, Transform } from "@/lib/props";
import {
  LAMP_GLASS,
  LANTERN_MODEL,
  PROPS,
  STATION_FADE_LERP,
} from "@/lib/world-config";
import { modelParts, nightParts } from "../modelParts";
import { smoothing } from "../movement";
import { stepLevels } from "./lampLevels";
import LampPools from "./LampPools";

/** The lantern model, instanced: one draw call for posts, one for glass. */
export default function LampPosts({
  lamps,
  transform,
  levels,
}: {
  lamps: Placement[];
  transform: Transform;
  levels: RefObject<number[]>;
}) {
  const { scene } = useGLTF(PROPS.lantern.url);
  const glass = useRef<(PositionMesh | null)[]>([]);

  // The glass is unlit, so its instance colour alone says how bright it burns.
  const parts = useMemo(
    () =>
      nightParts(modelParts(scene), PROPS.lantern.selfLight).map((part) => {
        const { name, geometry, material } = part;
        const lit = name === LANTERN_MODEL.glassMesh;
        return {
          geometry,
          lit,
          material:
            lit && material instanceof MeshStandardMaterial
              ? new MeshBasicMaterial({ map: material.map, toneMapped: false })
              : material,
        };
      }),
    [scene],
  );

  useFrame((_, delta) => {
    stepLevels(levels.current, smoothing(STATION_FADE_LERP, delta));
    levels.current.forEach((level, index) => {
      glass.current[index]?.color.setScalar(
        LAMP_GLASS.base + level * LAMP_GLASS.gain,
      );
    });
  });

  // Culling is off: the bounds are computed before instances register.
  return (
    <>
      {parts.map(({ geometry, material, lit }) => (
        <Instances
          key={geometry.uuid}
          limit={lamps.length}
          geometry={geometry}
          material={material}
          castShadow
          receiveShadow
          frustumCulled={false}
        >
          {lamps.map(({ x, z, yaw }, index) => (
            <group key={index} position={[x, 0, z]} rotation={[0, yaw, 0]}>
              <group
                position={transform.position}
                rotation={transform.rotation}
                scale={transform.scale}
              >
                <Instance
                  ref={
                    lit
                      ? (instance: PositionMesh | null) => {
                          glass.current[index] = instance;
                        }
                      : undefined
                  }
                />
              </group>
            </group>
          ))}
        </Instances>
      ))}
      <LampPools lamps={lamps} transform={transform} levels={levels} />
    </>
  );
}
