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

export const PROP_IDS = Object.keys(config.PROPS) as config.PropId[];
const AXES = ["x", "y", "z", "rx", "ry", "rz", "s"] as const;
type PropKey = `${config.PropId}_${(typeof AXES)[number]}`;

/** The seven slider keys of one prop, in AXES order. */
export const propKeys = (id: config.PropId) =>
  AXES.map((axis): PropKey => `${id}_${axis}`);

function propSliders() {
  const sliders = {} as Record<PropKey, Tunable>;
  for (const id of PROP_IDS) {
    const { group, position, rotation, scale } = config.PROPS[id];
    const values = [...position, ...rotation, scale];
    const ranges: Tunable["range"][] = [
      [-8, 8, 0.05],
      [-3, 10, 0.05],
      [-8, 8, 0.05],
      [-3.15, 3.15, 0.01],
      [-3.15, 3.15, 0.01],
      [-3.15, 3.15, 0.01],
      [0.05, 5, 0.01],
    ];
    const labels = ["x", "y", "z", "rotate x", "rotate y", "rotate z", "scale"];
    propKeys(id).forEach((key, index) => {
      // The crown's y is its hover height.
      const label = key === "crown_y" ? "height" : labels[index];
      sliders[key] = slider(
        `prop: ${group}`,
        label,
        null,
        values[index],
        ...ranges[index],
      );
    });
  }
  return sliders;
}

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
  introStartX: slider("intro", "start x", "INTRO_START_X", config.INTRO_START_X, -40, 40, 0.5),
  introStartY: slider("intro", "start y", "INTRO_START_Y", config.INTRO_START_Y, 2, 60, 0.5),
  introStartZ: slider("intro", "start z", "INTRO_START_Z", config.INTRO_START_Z, -40, 60, 0.5),
  introDuration: slider("intro", "duration", "INTRO_DURATION", config.INTRO_DURATION, 0.5, 10, 0.1),
  summitRise: slider("throne moment", "camera rise", "SUMMIT_RISE", config.SUMMIT_RISE, 0, 40, 0.5),
  summitPull: slider("throne moment", "pull back", "SUMMIT_PULL", config.SUMMIT_PULL, 0, 40, 0.5),
  summitFov: slider("throne moment", "fov change", "SUMMIT_FOV", config.SUMMIT_FOV, -20, 30, 1),
  moteCount: slider("throne moment", "particle count", "MOTE_COUNT", config.MOTE_COUNT, 0, 600, 10),
  panelDelay: slider("throne moment", "panel delay", "THRONE_PANEL_DELAY", config.THRONE_PANEL_DELAY, 0, 4, 0.1),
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
  crownSpin: slider("prop: crown", "rotation speed", "CROWN_SPIN_SPEED", config.CROWN_SPIN_SPEED, 0, 5, 0.05),
  crownBob: slider("prop: crown", "bob amount", "CROWN_BOB", config.CROWN_BOB, 0, 1, 0.01),
  crownGlow: slider("prop: crown", "glow intensity", "CROWN_GLOW", config.CROWN_GLOW, 0, 5, 0.05),
  beamHeight: slider("beam", "height", "BEAM_HEIGHT", config.BEAM_HEIGHT, 1, 80, 0.5),
  beamOpacity: slider("beam", "opacity", "BEAM_OPACITY", config.BEAM_OPACITY, 0, 1, 0.01),
  beamPulseSpeed: slider("beam", "pulse speed", "BEAM_PULSE_SPEED", config.BEAM_PULSE_SPEED, 0, 12, 0.1),
  treeCount: slider("scatter", "tree count", "TREE_COUNT", config.TREE_COUNT, 0, config.SCATTER_MAX, 1),
  rockCount: slider("scatter", "rock count", "ROCK_COUNT", config.ROCK_COUNT, 0, config.SCATTER_MAX, 1),
  scatterFalloff: slider("scatter", "density falloff", "SCATTER_FALLOFF", config.SCATTER_FALLOFF, 0, 8, 0.25),
  scatterSeed: slider("scatter", "seed", "SCATTER_SEED", config.SCATTER_SEED, 1, 999, 1),
  ambientIntensity: slider("lighting", "ambient", "AMBIENT_INTENSITY", config.AMBIENT_INTENSITY, 0, 4, 0.05),
  moonIntensity: slider("lighting", "moon", "MOON_INTENSITY", config.MOON_INTENSITY, 0, 5, 0.05),
  lanternIntensity: slider("lighting", "lantern intensity", "LANTERN_INTENSITY", config.LANTERN_INTENSITY, 0, 60, 0.5),
  lanternRadius: slider("lighting", "lantern radius", "LANTERN_RADIUS", config.LANTERN_RADIUS, 1, 20, 0.5),
  ...propSliders(),
} satisfies Record<string, Tunable>;

export type TuningKey = keyof typeof TUNABLES;
export type Tuning = Record<TuningKey, number>;

const isTuningKey = (key: string): key is TuningKey => key in TUNABLES;
export const TUNING_KEYS = Object.keys(TUNABLES).filter(isTuningKey);

const defaults = {} as Tuning;
for (const key of TUNING_KEYS) defaults[key] = TUNABLES[key].value;

/** Live values. world-config.ts holds the defaults; only the dev panel writes. */
export const useTuning = create<Tuning>()(() => defaults);
