import { useMemo } from "react";
import { usePropTransform, type Transform } from "@/lib/props";
import { useTuning } from "@/lib/tuning";
import { LANTERN_MODEL } from "@/lib/world-config";

/** The lantern's sliders, with its scale set by the path's lamp height. */
export function useLanternTransform(): Transform {
  const transform = usePropTransform("lantern");
  const height = useTuning((state) => state.lampHeight);

  return useMemo(
    () => ({
      ...transform,
      scale: (transform.scale * height) / LANTERN_MODEL.height,
    }),
    [transform, height],
  );
}
