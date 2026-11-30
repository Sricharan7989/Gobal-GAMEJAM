import { COLORS, ISLAND_RADIUS, STATIONS } from "@/lib/world-config";
import { walkableRef } from "./ground";
import StationPlaceholder from "./StationPlaceholder";

export default function Island() {
  return (
    <group>
      <mesh ref={walkableRef} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[ISLAND_RADIUS, 96]} />
        <meshStandardMaterial color={COLORS.border} />
      </mesh>

      {STATIONS.map((station) => (
        <StationPlaceholder key={station.id} station={station} />
      ))}
    </group>
  );
}
