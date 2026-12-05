import { useEffect, useMemo } from "react";
import { Instance, Instances, useGLTF } from "@react-three/drei";
import type { Piece } from "@/lib/placement";
import { STATIC_FRAMES, STONE_MAX } from "@/lib/world-config";
import { castsShadow, stoneParts, type StoneStyle } from "./stoneParts";

/** Every copy of one stone model: one draw call per material. */
export default function InstancedStone({
  url,
  pieces,
  style,
  shadows = true,
}: {
  url: string;
  pieces: Piece[];
  /** Must be a stable object. */
  style?: StoneStyle;
  shadows?: boolean;
}) {
  const { scene } = useGLTF(url);
  const parts = useMemo(() => stoneParts(scene, style), [scene, style]);
  useEffect(
    () => () => parts.forEach(({ material }) => material.dispose()),
    [parts],
  );

  // Stone never moves, so its matrices are written for a few frames and then
  // left alone. A new layout remounts, which writes them again.
  const layout = pieces
    .map(({ position, yaw, scale }) => [position, yaw, scale].join())
    .join(";");

  // Culling is off: bounds are computed before instances register.
  return parts.map((part) => (
    <Instances
      key={`${part.geometry.uuid} ${layout}`}
      frames={STATIC_FRAMES}
      limit={Math.max(STONE_MAX, pieces.length)}
      geometry={part.geometry}
      material={part.material}
      castShadow={shadows && castsShadow(part)}
      receiveShadow
      frustumCulled={false}
    >
      {pieces.map(({ position, yaw, tilt = [0, 0], scale }, index) => (
        <group key={index} position={position} rotation={[0, yaw, 0]}>
          <Instance rotation={[tilt[0], 0, tilt[1]]} scale={scale} />
        </group>
      ))}
    </Instances>
  ));
}
