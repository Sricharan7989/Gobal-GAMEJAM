import type { ReactNode } from "react";
import { stationLabels } from "@/lib/content";
import { STATIONS, type PropStationId } from "@/lib/world-config";
import ThroneMotes from "../arrival/ThroneMotes";
import LanternPath from "../lantern-path/LanternPath";
import Banners from "../props/Banners";
import Noticeboard from "../props/Noticeboard";
import PrizeVault from "../props/PrizeVault";
import Throne from "../props/Throne";
import Well from "../props/Well";
import Crown from "../props/Crown";
import Wizard from "../props/Wizard";
import ThronePlatform from "../shapes/ThronePlatform";
import Station from "./Station";
import ThroneBeam from "./ThroneBeam";

const PROPS: Record<PropStationId, ReactNode> = {
  throne: <Throne />,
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
              // In the base, so none of these grow with the station.
              <>
                <ThronePlatform height={station.position[1]} />
                <ThroneBeam />
                <Crown />
                <Wizard />
                <ThroneMotes />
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
