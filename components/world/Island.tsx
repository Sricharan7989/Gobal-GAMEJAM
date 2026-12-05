import { ISLAND_RADIUS, PLAYER_RADIUS } from "@/lib/world-config";
import { walkableRef } from "./ground";
import GroundSurface from "./floor/GroundSurface";
import Walkway from "./floor/Walkway";
import Rim from "./Rim";
import Scatter from "./scatter/Scatter";
import Stations from "./stations/Stations";
import Stonework from "./stone/Stonework";

// Walkable ground stops short of the rim, so the player's body does not sink
// into it. Past it the ground ray finds nothing and the move is rejected.
const walkRadius = ISLAND_RADIUS - PLAYER_RADIUS;

export default function Island() {
  return (
    <group>
      {/* Never drawn; the raycaster still hits it. */}
      <mesh ref={walkableRef} rotation={[-Math.PI / 2, 0, 0]} visible={false}>
        <circleGeometry args={[walkRadius, 96]} />
      </mesh>
      <GroundSurface />
      <Walkway />
      <Scatter />
      <Rim />
      <Stations />
      <Stonework />
    </group>
  );
}
