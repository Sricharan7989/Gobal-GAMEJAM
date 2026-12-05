import { useEffect, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { MeshBasicMaterial } from "three";
import { flicker } from "@/lib/flicker";
import { usePropTransform } from "@/lib/props";
import { ALTAR_CANDLES, PROPS } from "@/lib/world-config";
import { altarParts } from "./altarParts";
import CandleHalos from "./CandleHalos";

/** The timeline monument. Its candle flames flicker like every other fire. */
export default function TomeAltar() {
  const { scene } = useGLTF(PROPS.altar.url);
  const transform = usePropTransform("altar");
  const parts = useMemo(() => altarParts(scene), [scene]);
  useEffect(
    () => () => parts.forEach(({ material }) => material.dispose()),
    [parts],
  );

  useFrame(({ clock }) => {
    for (const { material, flame } of parts) {
      if (!flame || !(material instanceof MeshBasicMaterial)) continue;
      material.color.setScalar(
        ALTAR_CANDLES.gain * flicker(0, clock.elapsedTime),
      );
    }
  });

  return (
    <>
      <group
        position={transform.position}
        rotation={transform.rotation}
        scale={transform.scale}
      >
        {parts.map(({ geometry, material, flame }) => (
          <mesh
            key={geometry.uuid}
            geometry={geometry}
            material={material}
            castShadow={!flame}
            receiveShadow={!flame}
          />
        ))}
      </group>
      <CandleHalos transform={transform} />
    </>
  );
}
