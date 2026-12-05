import { useShallow } from "zustand/react/shallow";
import { useSceneColors } from "@/lib/scene-colors";

/** The material colours. Stable until one of them changes. */
export const useTints = () =>
  useSceneColors(
    useShallow(({ wood, stone, foliage }) => ({ wood, stone, foliage })),
  );
