import type { Tuning } from "@/lib/tuning";
import { CAMERA_OFFSET } from "@/lib/world-config";

const round = (value: number) => Math.round(value * 1000) / 1000;
const line = (name: string, value: number) =>
  `export const ${name} = ${round(value)};`;

/** Lines that can be pasted over their namesakes in world-config.ts. */
export function formatTuning(tuning: Tuning) {
  const offset = [
    CAMERA_OFFSET[0],
    tuning.cameraOffsetY,
    tuning.cameraOffsetZ,
  ].map(round);

  return [
    line("PLAYER_SCALE", tuning.playerScale),
    line("WALK_SPEED", tuning.walkSpeed),
    line("RUN_SPEED", tuning.runSpeed),
    line("TURN_LERP", tuning.turnLerp),
    line("CAMERA_FOV", tuning.fov),
    `export const CAMERA_OFFSET: Vec3 = [${offset.join(", ")}];`,
    line("CAMERA_LERP", tuning.cameraLerp),
    line("MAX_STEP_HEIGHT", tuning.maxStepHeight),
    line("GROUND_LERP", tuning.groundLerp),
  ].join("\n");
}
