import { useMemo } from "react";
import { brazier, type Brazier } from "@/lib/monument";
import { usePropTransform } from "@/lib/props";
import { useTuning } from "@/lib/tuning";
import {
  ALTAR_BRAZIERS,
  PROPS,
  STATIONS,
  STONE_SIZES,
} from "@/lib/world-config";

const station = STATIONS.find(({ id }) => id === "lanternPath");
const [x, , z] = station?.position ?? [0, 0, 0];
const yaw = station?.rotation?.[1] ?? 0;
const [footprint] = PROPS.altar.footprint;
const halfWidth = "width" in footprint ? footprint.width / 2 : footprint.radius;

/** One either side, moving out as the altar is scaled up. */
export function useAltarBraziers(): Brazier[] {
  const { scale } = usePropTransform("altar");
  const size = useTuning((state) => state.lanternPathScale);
  return useMemo(() => {
    const { gap, light } = ALTAR_BRAZIERS;
    const bowl = STONE_SIZES.brazier.radius * ALTAR_BRAZIERS.scale;
    const reach = halfWidth * scale * size + bowl + gap;
    return [-1, 1].map((side) => ({
      ...brazier(
        x + Math.cos(yaw) * side * reach,
        0,
        z - Math.sin(yaw) * side * reach,
        ALTAR_BRAZIERS.scale,
        true,
      ),
      light,
    }));
  }, [scale, size]);
}
