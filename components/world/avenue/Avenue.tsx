import { useAvenue } from "@/lib/avenue";
import { useWorldStore } from "@/lib/store";
import Blockers from "../stations/Blockers";
import { useInteract } from "../stations/useInteract";
import Guard from "./Guard";
import GuardGlows from "./GuardGlows";
import { useAvenueProximity } from "./useAvenueProximity";
import { useGuardLevels } from "./useGuardLevels";

/**
 * The seventh station: the road itself, with its honour guard. The walls,
 * tiles and fires are drawn with the rest of the stone, from the same layout.
 */
export default function Avenue() {
  const avenue = useAvenue();
  const levels = useGuardLevels();
  const isActive = useWorldStore((state) => state.activeStationId === "avenue");
  useAvenueProximity(avenue);
  useInteract("team", isActive);

  return (
    <group name="avenue">
      <Guard
        soldiers={avenue.soldiers}
        scale={avenue.settings.soldierScale}
        levels={levels}
      />
      <GuardGlows soldiers={avenue.soldiers} levels={levels} />
      <Blockers specs={avenue.blockers} />
    </group>
  );
}
