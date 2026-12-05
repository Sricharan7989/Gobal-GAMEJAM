import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { useAltarBraziers } from "@/lib/altar";
import { useAvenue } from "@/lib/avenue";
import { brazierBlocker, MONUMENT_PILLARS, STATUES } from "@/lib/monument";
import { useRuins } from "@/lib/ruins";
import { MONUMENT_BLOCKERS } from "@/lib/stone-blockers";
import { STONE_MODELS } from "@/lib/world-config";
import Fire from "../fire/Fire";
import Blockers from "../stations/Blockers";
import Gate from "./Gate";
import InstancedStone from "./InstancedStone";
import PlatformStone from "./PlatformStone";
import Stairs from "./Stairs";

/** The gate, the avenue walls, the throne monument and the ruins. */
export default function Stonework() {
  const ruins = useRuins();
  const altar = useAltarBraziers();
  const altarBlockers = useMemo(() => altar.map(brazierBlocker), [altar]);
  const avenue = useAvenue();
  const walls = useMemo(
    () => [...avenue.walls, ...ruins.walls],
    [avenue, ruins],
  );
  const pillars = useMemo(
    () => [...MONUMENT_PILLARS, ...ruins.pillars],
    [ruins],
  );
  const ruinBlockers = useMemo(
    () => ruins.all.map(({ blocker }) => blocker),
    [ruins],
  );

  return (
    <>
      <Gate />
      <Stairs />
      <PlatformStone />
      <InstancedStone url={STONE_MODELS.pillar} pieces={pillars} />
      <InstancedStone url={STONE_MODELS.wall} pieces={walls} />
      <InstancedStone url={STONE_MODELS.statue} pieces={STATUES} />
      <Fire ruinTorches={ruins.torches} />
      <Blockers specs={MONUMENT_BLOCKERS} />
      <Blockers specs={ruinBlockers} />
      <Blockers specs={altarBlockers} />
    </>
  );
}

for (const url of Object.values(STONE_MODELS)) useGLTF.preload(url);
