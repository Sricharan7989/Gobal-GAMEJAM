import { useMemo, useRef } from "react";
import { useLampLayout } from "@/lib/lantern-path";
import { placeFootprint } from "@/lib/props";
import { selectActiveLampId, useWorldStore } from "@/lib/store";
import Blockers from "../stations/Blockers";
import { useInteract } from "../stations/useInteract";
import LampCard from "./LampCard";
import LampGlow from "./LampGlow";
import LampLights from "./LampLights";
import LampPosts from "./LampPosts";
import { useLampProximity } from "./useLampProximity";
import { useLanternTransform } from "./useLanternTransform";

export default function LanternPath() {
  const lamps = useLampLayout();
  const transform = useLanternTransform();
  const levels = useRef<number[]>([]);
  const isActive = useWorldStore((state) => selectActiveLampId(state) !== null);
  const blockers = useMemo(
    () => placeFootprint("lantern", transform, lamps),
    [lamps, transform],
  );

  useLampProximity(lamps);
  useInteract("lanternPath", "timeline", isActive, false);

  return (
    <group name="lanternPath">
      <LampPosts lamps={lamps} transform={transform} levels={levels} />
      <LampGlow lamps={lamps} transform={transform} />
      <LampLights lamps={lamps} transform={transform} levels={levels} />
      <Blockers specs={blockers} />
      <LampCard lamps={lamps} />
    </group>
  );
}
