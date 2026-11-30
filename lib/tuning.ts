import { create } from "zustand";
import {
  CAMERA_FOV,
  CAMERA_LERP,
  CAMERA_OFFSET,
  GROUND_LERP,
  MAX_STEP_HEIGHT,
  PLAYER_SCALE,
  RUN_SPEED,
  TURN_LERP,
  WALK_SPEED,
} from "@/lib/world-config";

/**
 * Live copies of the tunable config values. world-config.ts holds the defaults;
 * only the dev panel ever writes here.
 */
export const useTuning = create(() => ({
  playerScale: PLAYER_SCALE,
  walkSpeed: WALK_SPEED,
  runSpeed: RUN_SPEED,
  turnLerp: TURN_LERP,
  fov: CAMERA_FOV,
  cameraOffsetY: CAMERA_OFFSET[1],
  cameraOffsetZ: CAMERA_OFFSET[2],
  cameraLerp: CAMERA_LERP,
  maxStepHeight: MAX_STEP_HEIGHT,
  groundLerp: GROUND_LERP,
}));

export type Tuning = ReturnType<typeof useTuning.getState>;
