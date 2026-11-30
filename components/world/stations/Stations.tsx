import type { ReactNode } from "react";
import { STATIONS, type StationId } from "@/lib/world-config";
import Banners from "../shapes/Banners";
import LanternPath from "../shapes/LanternPath";
import { Noticeboard, PrizeVault, Well } from "../shapes/props";
import ThroneChair from "../shapes/ThroneChair";
import ThronePlatform from "../shapes/ThronePlatform";
import Station from "./Station";
import ThroneBeam from "./ThroneBeam";

const PROPS: Record<StationId, ReactNode> = {
  throne: <ThroneChair />,
  noticeboard: <Noticeboard />,
  banners: <Banners />,
  well: <Well />,
  lanternPath: <LanternPath />,
  prizeVault: <PrizeVault />,
};

export default function Stations() {
  return STATIONS.map((station) => (
    <Station
      key={station.id}
      {...station}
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
  ));
}
