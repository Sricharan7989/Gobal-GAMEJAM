import { COLORS, type Vec3 } from "@/lib/world-config";
import { walkableRef } from "../ground";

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
  return (
    <mesh
      ref={walkable ? walkableRef : undefined}
      position={position}
      rotation={rotation}
      castShadow
      receiveShadow
    >
      <boxGeometry args={size} />
      <meshStandardMaterial color={COLORS.textLo} />
    </mesh>
  );
}
