import { team } from "@/lib/content";
import { STATION_IDS } from "@/lib/world-config";
import CrestBanner from "./CrestBanner";
import StationPlaque from "./StationPlaque";
import ThroneArrow from "./ThroneArrow";

/**
 * Every floating label in one layer of plain HTML, above the canvas and below
 * the panels. It adds nothing to the draw calls.
 */
export default function LabelLayer() {
  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      <div className="absolute inset-0 isolate">
        {STATION_IDS.map((id) => (
          <StationPlaque key={id} id={id} />
        ))}
      </div>
      {team.map((member) => (
        <CrestBanner key={member.id} member={member} />
      ))}
      <ThroneArrow />
    </div>
  );
}
