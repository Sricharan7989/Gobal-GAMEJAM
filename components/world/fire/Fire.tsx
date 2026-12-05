import { useMemo } from "react";
import { useAltarBraziers } from "@/lib/altar";
import { useAvenue } from "@/lib/avenue";
import { PLATFORM_BRAZIERS, SITE_BRAZIERS_PLACED } from "@/lib/monument";
import type { Torch } from "@/lib/torches";
import { FIRE, type Vec3 } from "@/lib/world-config";
import Braziers from "./Braziers";
import FireLights from "./FireLights";
import GlowDecals, { type Glow } from "./GlowDecals";
import Torches from "./Torches";

const { decal } = FIRE;
const ground = (x: number, y: number, z: number): Vec3 => [x, y + decal.lift, z];

export default function Fire({ ruinTorches }: { ruinTorches: Torch[] }) {
  const avenue = useAvenue();
  const altar = useAltarBraziers();
  const braziers = useMemo(
    () => [
      ...avenue.braziers,
      ...PLATFORM_BRAZIERS,
      ...SITE_BRAZIERS_PLACED,
      ...altar,
    ],
    [avenue, altar],
  );
  const torches = useMemo(
    () => [...avenue.torches, ...ruinTorches],
    [avenue, ruinTorches],
  );
  // A real light already pools on the ground; platform braziers keep a little.
  const glows = useMemo(
    (): Glow[] => [
      ...braziers.flatMap(
        ({ position: [x, y, z], real, onPlatform, glow }, seed) => {
          if (real && !onPlatform) return [];
          const usual = onPlatform ? decal.platformRadius : decal.radius;
          const position = ground(x, y, z);
          return [{ position, radius: glow ?? usual, seed }];
        },
      ),
      ...torches.flatMap(({ flame: [x, , z], real, glow }, index) => {
        if (real) return [];
        const seed = braziers.length + index;
        const radius = glow ?? decal.torchRadius;
        return [{ position: ground(x, 0, z), radius, seed }];
      }),
    ],
    [braziers, torches],
  );

  return (
    <>
      <Braziers braziers={braziers} />
      <Torches torches={torches} seed={braziers.length} />
      <FireLights braziers={braziers} torches={torches} />
      <GlowDecals glows={glows} />
    </>
  );
}
