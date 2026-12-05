import { COLORS, PLATFORM_STONE, THRONE_PLATFORM } from "@/lib/world-config";
import { walkableRef } from "../ground";
import { useStoneColor } from "../useStoneColor";

const { radius } = THRONE_PLATFORM;
const { core } = PLATFORM_STONE;

/** The origin is the platform's top surface; `height` is the drop to ground. */
export default function ThronePlatform({ height }: { height: number }) {
  const color = useStoneColor(core.shade);

  return (
    <>
      {/*
        Never drawn: what the player walks on. A downward ray only ever meets
        its cap, never the vertical side.
      */}
      <mesh ref={walkableRef} position={[0, -height / 2, 0]} visible={false}>
        <cylinderGeometry args={[radius, radius, height, 48]} />
      </mesh>
      {/* PlatformStone covers this, so only its gaps show. */}
      <mesh position={[0, -height / 2, 0]} receiveShadow>
        <cylinderGeometry
          args={[core.radius, core.radius, height - 0.02, 48]}
        />
        <meshLambertMaterial color={color} />
      </mesh>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[radius - 0.25, radius - 0.1, 64]} />
        {/* Unfogged: the ring stays visible as a beacon from across the island. */}
        <meshBasicMaterial color={COLORS.accent} fog={false} />
      </mesh>
    </>
  );
}
