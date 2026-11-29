import { COLORS, LIGHT_COLORS, THRONE_PLATFORM } from "@/lib/world-config";
import GreyBox from "./GreyBox";

const { radius, stepCount, stepWidth, stepDepth } = THRONE_PLATFORM;

/** The origin is the platform's top surface; `height` is how far down the ground is. */
export default function Throne({ height }: { height: number }) {
  const rise = height / (stepCount + 1);

  return (
    <>
      <mesh position={[0, -height / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[radius, radius, height, 48]} />
        <meshStandardMaterial color={COLORS.textLo} />
      </mesh>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[radius - 0.25, radius - 0.1, 64]} />
        {/* Unfogged: the ring stays visible as a beacon from across the island. */}
        <meshBasicMaterial color={COLORS.accent} fog={false} />
      </mesh>

      {/* Steps climb from the island centre side (+z). */}
      {Array.from({ length: stepCount }, (_, index) => {
        const stepHeight = rise * (index + 1);
        const distance = radius + (stepCount - index - 0.5) * stepDepth;
        return (
          <GreyBox
            key={index}
            size={[stepWidth, stepHeight, stepDepth]}
            position={[0, stepHeight / 2 - height, distance]}
          />
        );
      })}

      {/* Seat, back, two arms. */}
      <GreyBox size={[1.8, 0.8, 1.5]} position={[0, 0.4, 0]} />
      <GreyBox size={[1.8, 3, 0.4]} position={[0, 1.5, -0.8]} />
      <GreyBox size={[0.35, 1.4, 1.5]} position={[-1.05, 0.7, 0]} />
      <GreyBox size={[0.35, 1.4, 1.5]} position={[1.05, 0.7, 0]} />

      {[-2.6, 2.6].map((x) => (
        <pointLight
          key={x}
          position={[x, 2, 1.5]}
          color={LIGHT_COLORS.gold}
          intensity={35}
          distance={14}
        />
      ))}
    </>
  );
}
