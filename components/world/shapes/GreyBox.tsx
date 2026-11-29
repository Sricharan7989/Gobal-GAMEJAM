import { COLORS, type Vec3 } from "@/lib/world-config";

interface GreyBoxProps {
  size: Vec3;
  position: Vec3;
  rotation?: Vec3;
}

export default function GreyBox({ size, position, rotation }: GreyBoxProps) {
  return (
    <mesh position={position} rotation={rotation} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={COLORS.textLo} />
    </mesh>
  );
}
