import { useMemo } from "react";
import { useLampLayout } from "@/lib/lantern-path";
import { selectActiveLampId, useWorldStore } from "@/lib/store";
import { LAMP_BLOCKER_RADIUS } from "@/lib/world-config";
import Blockers from "../stations/Blockers";
import { useInteract } from "../stations/useInteract";
import LampCard from "./LampCard";
import LampGlow from "./LampGlow";
import LampPosts from "./LampPosts";
import { useLampProximity } from "./useLampProximity";

export default function LanternPath() {
  const lamps = useLampLayout();
  const isActive = useWorldStore((state) => selectActiveLampId(state) !== null);
  const blockers = useMemo(
    () => lamps.map(({ x, z }) => ({ x, z, radius: LAMP_BLOCKER_RADIUS })),
    [lamps],
  );

  useLampProximity(lamps);
  useInteract("lanternPath", "timeline", isActive, false);

  return (
    <group name="lanternPath">
      <LampPosts lamps={lamps} />
      <LampGlow lamps={lamps} />
      <Blockers specs={blockers} />
      <LampCard lamps={lamps} />
    </group>
  );
}
