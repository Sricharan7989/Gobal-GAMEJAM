import { TUNABLES, TUNING_KEYS, type Tuning } from "@/lib/tuning";
import { CAMERA_OFFSET } from "@/lib/world-config";

const round = (value: number) => Math.round(value * 1000) / 1000;

/** Lines that can be pasted over their namesakes in world-config.ts. */
export function formatTuning(tuning: Tuning) {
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

  return [
    ...lines,
    `export const CAMERA_OFFSET: Vec3 = [${offset.join(", ")}];`,
  ].join("\n");
}
