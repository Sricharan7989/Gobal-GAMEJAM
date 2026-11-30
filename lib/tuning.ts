import { create } from "zustand";
import * as config from "@/lib/world-config";

export interface Tunable {
  folder: string;
  label: string;
  /** The world-config.ts export this overrides, for the log button. */
  constant: string | null;
  value: number;
  range: [min: number, max: number, step: number];
}

function slider(
  folder: string,
  label: string,
  constant: string | null,
  value: number,
  ...range: Tunable["range"]
): Tunable {
  return { folder, label, constant, value, range };
}

const [, offsetY, offsetZ] = config.CAMERA_OFFSET;

// One line here adds a slider: the panel and the log button read this table.
// prettier-ignore
export const TUNABLES = {
  playerScale: slider("player", "scale", "PLAYER_SCALE", config.PLAYER_SCALE, 0.1, 3, 0.05),
  walkSpeed: slider("player", "walk speed", "WALK_SPEED", config.WALK_SPEED, 0.5, 25, 0.5),
  runSpeed: slider("player", "run speed", "RUN_SPEED", config.RUN_SPEED, 1, 40, 0.5),
  turnLerp: slider("player", "turn lerp", "TURN_LERP", config.TURN_LERP, 0.01, 1, 0.01),
  fov: slider("camera", "fov", "CAMERA_FOV", config.CAMERA_FOV, 20, 110, 1),
  cameraOffsetY: slider("camera", "offset Y", null, offsetY, 0, 60, 0.5),
  cameraOffsetZ: slider("camera", "offset Z", null, offsetZ, 0, 60, 0.5),
  cameraLerp: slider("camera", "lerp", "CAMERA_LERP", config.CAMERA_LERP, 0.01, 1, 0.01),
  maxStepHeight: slider("world", "max step", "MAX_STEP_HEIGHT", config.MAX_STEP_HEIGHT, 0, 6, 0.05),
  groundLerp: slider("world", "ground lerp", "GROUND_LERP", config.GROUND_LERP, 0.01, 1, 0.01),
  throneScale: slider("stations", "throne chair", "THRONE_SCALE", config.THRONE_SCALE, 0.1, 3, 0.05),
  noticeboardScale: slider("stations", "noticeboard", "NOTICEBOARD_SCALE", config.NOTICEBOARD_SCALE, 0.1, 3, 0.05),
  bannersScale: slider("stations", "banners", "BANNERS_SCALE", config.BANNERS_SCALE, 0.1, 3, 0.05),
  wellScale: slider("stations", "well", "WELL_SCALE", config.WELL_SCALE, 0.1, 3, 0.05),
  prizeVaultScale: slider("stations", "prize vault", "PRIZE_VAULT_SCALE", config.PRIZE_VAULT_SCALE, 0.1, 3, 0.05),
  pathStartX: slider("path", "start x", "PATH_START_X", config.PATH_START_X, -20, 20, 0.5),
  pathStartZ: slider("path", "start z", "PATH_START_Z", config.PATH_START_Z, -20, 20, 0.5),
  pathEndX: slider("path", "end x", "PATH_END_X", config.PATH_END_X, -20, 20, 0.5),
  pathEndZ: slider("path", "end z", "PATH_END_Z", config.PATH_END_Z, -20, 20, 0.5),
  pathBend: slider("path", "bend", "PATH_BEND", config.PATH_BEND, -20, 20, 0.5),
  lampSpacing: slider("path", "lamp spacing", "LAMP_SPACING", config.LAMP_SPACING, 0.5, 6, 0.1),
  lampHeight: slider("path", "lamp height", "LAMP_HEIGHT", config.LAMP_HEIGHT, 0.5, 8, 0.1),
  beamHeight: slider("beam", "height", "BEAM_HEIGHT", config.BEAM_HEIGHT, 1, 80, 0.5),
  beamOpacity: slider("beam", "opacity", "BEAM_OPACITY", config.BEAM_OPACITY, 0, 1, 0.01),
  beamPulseSpeed: slider("beam", "pulse speed", "BEAM_PULSE_SPEED", config.BEAM_PULSE_SPEED, 0, 12, 0.1),
} satisfies Record<string, Tunable>;

export type TuningKey = keyof typeof TUNABLES;
export type Tuning = Record<TuningKey, number>;

const isTuningKey = (key: string): key is TuningKey => key in TUNABLES;
export const TUNING_KEYS = Object.keys(TUNABLES).filter(isTuningKey);

const defaults = {} as Tuning;
for (const key of TUNING_KEYS) defaults[key] = TUNABLES[key].value;

/** Live values. world-config.ts holds the defaults; only the dev panel writes. */
export const useTuning = create<Tuning>()(() => defaults);
