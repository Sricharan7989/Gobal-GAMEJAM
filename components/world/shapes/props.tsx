import { COLORS, NOTICEBOARD, PRIZE_VAULT, WELL } from "@/lib/world-config";
import GreyBox from "./GreyBox";
import GreyCylinder from "./GreyCylinder";

/** A board on two posts, tilted slightly. */
export function Noticeboard() {
  const { width, height, yaw } = NOTICEBOARD;
  const board = height * 0.55;
  const postX = width / 2 - 0.15;

  return (
    <group rotation={[0, yaw, 0]}>
      <GreyBox size={[0.14, height, 0.14]} position={[-postX, height / 2, 0]} />
      <GreyBox size={[0.14, height, 0.14]} position={[postX, height / 2, 0]} />
      <GreyBox
        size={[width, board, 0.12]}
        position={[0, height - board / 2 - 0.1, 0.1]}
        rotation={[-0.06, 0, 0.02]}
      />
    </group>
  );
}

export function Well() {
  const { radius, height } = WELL;
  const lip = 0.1;

  return (
    <>
      <GreyCylinder
        open
        radius={radius - lip}
        height={height - lip}
        position={[0, (height - lip) / 2, 0]}
      />
      <mesh position={[0, height - lip, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius - lip, lip, 8, 32]} />
        <meshStandardMaterial color={COLORS.textLo} />
      </mesh>
      {/* The water. */}
      <mesh position={[0, height * 0.6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[radius - lip, 32]} />
        <meshStandardMaterial color={COLORS.base} roughness={0.2} />
      </mesh>
    </>
  );
}

/** Three pedestals and a chest in front of them. */
export function PrizeVault() {
  const { pedestalHeights, pedestalWidth, pedestalSpacing, chest } =
    PRIZE_VAULT;
  const body = chest.height * 0.65;

  return (
    <>
      {pedestalHeights.map((height, index) => (
        <GreyBox
          key={index}
          size={[pedestalWidth, height, pedestalWidth]}
          position={[(index - 1) * pedestalSpacing, height / 2, 0]}
        />
      ))}
      <GreyBox
        size={[chest.width, body, chest.depth]}
        position={[0, body / 2, chest.z]}
      />
      <mesh position={[0, body, chest.z]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry
          args={[chest.depth / 2, chest.depth / 2, chest.width, 16]}
        />
        <meshStandardMaterial color={COLORS.textLo} />
      </mesh>
      <mesh position={[0, body, chest.z]}>
        <boxGeometry args={[0.12, 0.2, chest.depth + 0.04]} />
        <meshStandardMaterial
          color={COLORS.accent}
          emissive={COLORS.accent}
          emissiveIntensity={0.6}
        />
      </mesh>
    </>
  );
}
