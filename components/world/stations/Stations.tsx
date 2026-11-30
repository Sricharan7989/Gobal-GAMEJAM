import type { ReactNode } from "react";
import { stationLabels } from "@/lib/content";
import { STATIONS, type PropStationId } from "@/lib/world-config";
import LanternPath from "../lantern-path/LanternPath";
import Banners from "../shapes/Banners";
import { Noticeboard, PrizeVault, Well } from "../shapes/props";
import ThroneChair from "../shapes/ThroneChair";
import ThronePlatform from "../shapes/ThronePlatform";
import Station from "./Station";
import ThroneBeam from "./ThroneBeam";

const PROPS: Record<PropStationId, ReactNode> = {
  throne: <ThroneChair />,
  noticeboard: <Noticeboard />,
  banners: <Banners />,
  well: <Well />,
  prizeVault: <PrizeVault />,
};

export default function Stations() {
  return (
    <>
      {STATIONS.map((station) => (
        <Station
          key={station.id}
          {...station}
          label={stationLabels[station.id]}
          base={
            station.id === "throne" && (
              <>
                <ThronePlatform height={station.position[1]} />
                <ThroneBeam />
              </>
            )
          }
        >
          {PROPS[station.id]}
        </Station>
      ))}
      <LanternPath />
    </>
  );
}
