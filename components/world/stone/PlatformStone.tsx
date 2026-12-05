import { PLATFORM_TILES, PLATFORM_WALLS } from "@/lib/platform";
import { STONE_MODELS } from "@/lib/world-config";
import InstancedStone from "./InstancedStone";
import { usePlatformStyle } from "./usePlatformStyle";

/** The throne platform's floor and sides, from the same pieces as the avenue. */
export default function PlatformStone() {
  const top = usePlatformStyle(true);
  const side = usePlatformStyle();

  return (
    <>
      <InstancedStone
        url={STONE_MODELS.tile}
        pieces={PLATFORM_TILES}
        style={top}
        shadows={false}
      />
      <InstancedStone
        url={STONE_MODELS.wall}
        pieces={PLATFORM_WALLS}
        style={side}
      />
    </>
  );
}
