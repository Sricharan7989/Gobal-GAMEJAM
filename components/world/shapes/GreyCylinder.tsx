import { DoubleSide, FrontSide } from "three";
import { COLORS, type Vec3 } from "@/lib/world-config";

interface GreyCylinderProps {
  radius: number;
  height: number;
  position: Vec3;
  open?: boolean;
}

export default function GreyCylinder({
  radius,
  height,
  position,
  open = false,
}: GreyCylinderProps) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <cylinderGeometry args={[radius, radius, height, 24, 1, open]} />
      <meshStandardMaterial
        color={COLORS.textLo}
        // An open tube is seen from inside as well.
        side={open ? DoubleSide : FrontSide}
      />
    </mesh>
  );
}
