import type { SceneColors } from "@/lib/scene-colors";
import {
  AVENUE_KEYS,
  PROP_IDS,
  propKeys,
  TUNABLES,
  TUNING_KEYS,
  type Tuning,
} from "@/lib/tuning";
import { AVENUE, CAMERA_OFFSET } from "@/lib/world-config";

const round = (value: number) => Math.round(value * 1000) / 1000;

/** Lines that can be pasted over their namesakes in world-config.ts. */
export function formatTuning(tuning: Tuning, colors: SceneColors) {
  const lines = TUNING_KEYS.flatMap((key) => {
    const { constant } = TUNABLES[key];
    return constant
      ? [`export const ${constant} = ${round(tuning[key])};`]
      : [];
  });
  // The two offset sliders are parts of one tuple in the config.
  const offset = [
    CAMERA_OFFSET[0],
    tuning.cameraOffsetY,
    tuning.cameraOffsetZ,
  ].map(round);

  // Paste these over the matching fields of PROPS.
  const props = PROP_IDS.map((id) => {
    const [x, y, z, rx, ry, rz, s] = propKeys(id).map((k) => round(tuning[k]));
    return `// PROPS.${id}: position: [${x}, ${y}, ${z}], rotation: [${rx}, ${ry}, ${rz}], scale: ${s},`;
  });

  const avenue = Object.keys(AVENUE).map(
    (name, index) => `  ${name}: ${round(tuning[AVENUE_KEYS[index]])},`,
  );

  return [
    ...lines,
    "export const AVENUE = {",
    ...avenue,
    "};",
    `export const CAMERA_OFFSET: Vec3 = [${offset.join(", ")}];`,
    ...props,
    "export const SCENE_COLORS = {",
    ...Object.entries(colors).map(([name, hex]) => `  ${name}: "${hex}",`),
    "};",
  ].join("\n");
}
