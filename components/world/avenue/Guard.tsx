import { useEffect, useMemo, useRef, type RefObject } from "react";
import {
  Instance,
  Instances,
  useGLTF,
  type PositionMesh,
} from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { ARMOUR } from "@/lib/monument";
import { uniform, type Piece } from "@/lib/placement";
import type { Placement } from "@/lib/props";
import { ARMOUR_SHADE, STONE_MAX, STONE_MODELS } from "@/lib/world-config";
import { castsShadow, stoneParts } from "../stone/stoneParts";
import type { GuardLevel } from "./useGuardLevels";

const style = { shade: ARMOUR_SHADE, flat: true };

interface GuardProps {
  soldiers: Placement[];
  scale: number;
  levels: RefObject<GuardLevel[]>;
}

/** Every suit on the island, on the road and beside the throne, as one set. */
export default function Guard({ soldiers, scale, levels }: GuardProps) {
  const { scene } = useGLTF(STONE_MODELS.armour);
  const parts = useMemo(() => stoneParts(scene, style), [scene]);
  const copies = useRef(new Map<string, PositionMesh>());
  useEffect(
    () => () => parts.forEach(({ material }) => material.dispose()),
    [parts],
  );
  // The soldiers come first, so an index is also a place in the team.
  const suits: Piece[] = [
    ...soldiers.map(
      ({ x, z, yaw }): Piece => ({
        position: [x, 0, z],
        yaw,
        scale: uniform(scale),
      }),
    ),
    ...ARMOUR,
  ];

  useFrame(() => {
    parts.forEach((_, part) => {
      levels.current.forEach(({ light }, soldier) => {
        copies.current.get(`${part} ${soldier}`)?.color.setScalar(light);
      });
    });
  });

  return parts.map((piece, part) => (
    <Instances
      key={piece.geometry.uuid}
      limit={Math.max(STONE_MAX, suits.length)}
      geometry={piece.geometry}
      material={piece.material}
      castShadow={castsShadow(piece)}
      receiveShadow
      frustumCulled={false}
    >
      {suits.map((suit, index) => (
        <Instance
          key={index}
          ref={(copy: PositionMesh | null) => {
            if (copy) copies.current.set(`${part} ${index}`, copy);
          }}
          position={suit.position}
          rotation={[0, suit.yaw, 0]}
          scale={suit.scale}
        />
      ))}
    </Instances>
  ));
}
