import { STONE_SHADE, type Vec3 } from "@/lib/world-config";
import { walkableRef } from "../ground";
import { useStoneColor } from "../useStoneColor";

interface GreyBoxProps {
  size: Vec3;
  position: Vec3;
  rotation?: Vec3;
  walkable?: boolean;
}

export default function GreyBox({
  size,
  position,
  rotation,
  walkable,
}: GreyBoxProps) {
  const stone = useStoneColor(STONE_SHADE.platform);

  return (
    <mesh
      ref={walkable ? walkableRef : undefined}
      position={position}
      rotation={rotation}
      castShadow
      receiveShadow
    >
      <boxGeometry args={size} />
      <meshStandardMaterial color={stone} />
    </mesh>
  );
}
