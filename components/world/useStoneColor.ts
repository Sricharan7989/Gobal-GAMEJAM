import { useMemo } from "react";
import { Color } from "three";
import { useSceneColors } from "@/lib/scene-colors";

/** The scene's stone colour, lightened or darkened for one kind of surface. */
export function useStoneColor(shade: number) {
  const stone = useSceneColors((state) => state.stone);
  return useMemo(() => new Color(stone).multiplyScalar(shade), [stone, shade]);
}
