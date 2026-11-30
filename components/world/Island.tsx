import { COLORS, ISLAND_RADIUS, PLAYER_RADIUS } from "@/lib/world-config";
import { walkableRef } from "./ground";
import Rim from "./Rim";
import Stations from "./stations/Stations";

// Walkable ground stops short of the rim, so the player's body does not sink
// into it. Past it the ground ray finds nothing and the move is rejected.
const walkRadius = ISLAND_RADIUS - PLAYER_RADIUS;

export default function Island() {
  return (
    <group>
      <mesh ref={walkableRef} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[walkRadius, 96]} />
        <meshStandardMaterial color={COLORS.border} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <ringGeometry args={[walkRadius, ISLAND_RADIUS, 96]} />
        <meshStandardMaterial color={COLORS.border} />
      </mesh>
      <Rim />
      <Stations />
    </group>
  );
}
