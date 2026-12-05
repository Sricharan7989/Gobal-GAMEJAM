import { useMemo } from "react";
import { PLATFORM_CLIP } from "@/lib/platform";
import { useSceneColors } from "@/lib/scene-colors";
import { useTuning } from "@/lib/tuning";
import type { StoneStyle } from "./stoneParts";

/** The platform's live colour and roughness. `trimmed` is for its top tiles. */
export function usePlatformStyle(trimmed = false): StoneStyle {
  const tint = useSceneColors((state) => state.platform);
  const roughness = useTuning((state) => state.platformRoughness);
  return useMemo(
    () => ({ tint, roughness, clip: trimmed ? PLATFORM_CLIP : undefined }),
    [tint, roughness, trimmed],
  );
}
