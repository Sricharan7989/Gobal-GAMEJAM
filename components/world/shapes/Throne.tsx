import { COLORS, LIGHT_COLORS, THRONE_PLATFORM } from "@/lib/world-config";
import { walkableRef } from "../ground";
import GreyBox from "./GreyBox";

const { radius, stepCount, stepWidth, stepDepth } = THRONE_PLATFORM;
// Where the corners of the top step meet the round platform. Stopping the step
// at the radius instead would leave notches of bare ground to fall into.
const stepJoin = Math.sqrt(radius ** 2 - (stepWidth / 2) ** 2);

/** The origin is the platform's top surface; `height` is how far down the ground is. */
export default function Throne({ height }: { height: number }) {
  const rise = height / (stepCount + 1);

  return (
    <>
      {/* A downward ray only ever meets the cap, never the vertical side. */}
      <mesh
        ref={walkableRef}
        position={[0, -height / 2, 0]}
        castShadow
        receiveShadow
      >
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
        const outer = radius + (stepCount - index) * stepDepth;
        const inner = index === stepCount - 1 ? stepJoin : outer - stepDepth;
        return (
          <GreyBox
            key={index}
            walkable
            size={[stepWidth, stepHeight, outer - inner]}
            position={[0, stepHeight / 2 - height, (inner + outer) / 2]}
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
