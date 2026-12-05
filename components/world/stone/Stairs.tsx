import { useEffect, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { STAIR_ORIGIN } from "@/lib/monument";
import { STAIR, STONE_MODELS } from "@/lib/world-config";
import { walkableRef } from "../ground";
import { castsShadow, stoneParts } from "./stoneParts";
import { usePlatformStyle } from "./usePlatformStyle";

const { treads, backZ, halfWidth, scale, visualHeight } = STAIR;

/**
 * The drawn stair, over plain invisible treads. Walking on the model itself
 * would let the player climb its side walls.
 */
export default function Stairs() {
  const { scene } = useGLTF(STONE_MODELS.stair);
  const style = usePlatformStyle();
  const parts = useMemo(() => stoneParts(scene, style), [scene, style]);
  useEffect(
    () => () => parts.forEach(({ material }) => material.dispose()),
    [parts],
  );

  return (
    <group position={[STAIR_ORIGIN.x, 0, STAIR_ORIGIN.z]}>
      <group scale={[scale, visualHeight, scale]}>
        {parts.map((part) => (
          <mesh
            key={part.geometry.uuid}
            geometry={part.geometry}
            material={part.material}
            castShadow={castsShadow(part)}
            receiveShadow
          />
        ))}
      </group>
      <group scale={scale}>
        {treads.map(([front, top], index) => {
          const back = treads[index + 1]?.[0] ?? backZ;
          return (
            <mesh
              key={front}
              ref={walkableRef}
              position={[0, top / 2, (front + back) / 2]}
              visible={false}
            >
              <boxGeometry args={[halfWidth * 2, top, front - back]} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}
