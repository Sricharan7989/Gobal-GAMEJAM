import { useControls } from "leva";
import {
  SCENE_COLOR_LABELS,
  useSceneColors,
  type SceneColorKey,
} from "@/lib/scene-colors";
import { SCENE_COLORS } from "@/lib/world-config";

const KEYS = Object.keys(SCENE_COLORS) as SceneColorKey[];

function picker(key: SceneColorKey) {
  return {
    value: SCENE_COLORS[key],
    label: SCENE_COLOR_LABELS[key],
    onChange: (hex: string) => useSceneColors.setState({ [key]: hex }),
  };
}

export default function ColorFolder() {
  useControls("colours", Object.fromEntries(KEYS.map((k) => [k, picker(k)])));
  return null;
}
