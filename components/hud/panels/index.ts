import type { ComponentType } from "react";
import type { PanelKey } from "@/lib/types";
import AboutPanel from "./AboutPanel";
import FaqPanel from "./FaqPanel";
import PrizesPanel from "./PrizesPanel";
import RegisterPanel from "./RegisterPanel";
import TeamPanel from "./TeamPanel";
import TeamsPanel from "./TeamsPanel";
import TimelinePanel from "./TimelinePanel";
import TracksPanel from "./TracksPanel";

export const PANELS: Record<PanelKey, ComponentType> = {
  register: RegisterPanel,
  about: AboutPanel,
  tracks: TracksPanel,
  timeline: TimelinePanel,
  prizes: PrizesPanel,
  faq: FaqPanel,
  team: TeamPanel,
  teams: TeamsPanel,
};
