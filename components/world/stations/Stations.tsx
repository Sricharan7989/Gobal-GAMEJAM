import type { ReactNode } from "react";
import { STATIONS, type PropStationId } from "@/lib/world-config";
import ThroneMotes from "../arrival/ThroneMotes";
import TomeAltar from "../altar/TomeAltar";
import Banners from "../props/Banners";
import Avenue from "../avenue/Avenue";
import TeamDirectoryBoard from "../props/TeamDirectoryBoard";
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
  noticeboard: <TeamDirectoryBoard />,
  banners: <Banners />,
  well: <Well />,
  prizeVault: <PrizeVault />,
  lanternPath: <TomeAltar />,
};

export default function Stations() {
  return (
    <>
      {STATIONS.map((station) => (
        <Station
          key={station.id}
          {...station}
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
      <Avenue />
    </>
  );
}
