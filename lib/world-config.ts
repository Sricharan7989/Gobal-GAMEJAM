import type { PanelKey } from "./types";

export type Vec3 = [x: number, y: number, z: number];

export type StationId =
  "throne" | "noticeboard" | "banners" | "well" | "lanternPath" | "prizeVault";

/** Stations that stand at one spot. The lantern path is laid out separately. */
export type PropStationId = Exclude<StationId, "lanternPath">;

export interface Station {
  id: PropStationId;
  /** y is the height of the surface the station stands on. */
  position: Vec3;
  panelKey: PanelKey;
  /** Falls back to INTERACT_RADIUS. */
  interactRadius?: number;
  /** Radians. */
  rotation?: Vec3;
  scale?: Vec3;
}

/**
 * The design tokens from CLAUDE.md. This is the only place the values are
 * written: the root layout hands them to CSS, and 3D materials import them.
 */
export const COLORS = {
  base: "#07070f",
  raised: "#121225",
  border: "#262640",
  textHi: "#f2f2f5",
  textLo: "#8a8aa0",
  accent: "#ffb547",
  accentAlt: "#7c5cff",
};

/** Light colours only. Not design tokens: never use these on UI. */
export const LIGHT_COLORS = {
  ambient: "#7d86a3",
  moon: "#a9bdf0",
  gold: COLORS.accent,
};

export const ISLAND_RADIUS = 20;
export const SPAWN: Vec3 = [0, 0, 4];
export const CAMERA_OFFSET: Vec3 = [0, 6.5, 14.5];
export const CAMERA_LERP = 0.08;
export const WALK_SPEED = 4.5;
export const RUN_SPEED = 9;
export const TURN_LERP = 0.15;
export const PLAYER_SCALE = 0.6;
/** How close the player's centre gets to walls and the island rim. */
export const PLAYER_RADIUS = 0.4;
export const INTERACT_RADIUS = 3;

export const STATIONS: Station[] = [
  {
    id: "throne",
    position: [0, 2, -14],
    panelKey: "register",
    interactRadius: 5,
  },
  {
    id: "noticeboard",
    position: [10, 0, -6],
    panelKey: "about",
  },
  {
    id: "banners",
    position: [12, 0, 4],
    panelKey: "tracks",
  },
  { id: "well", position: [0, 0, 12], panelKey: "faq" },
  {
    id: "prizeVault",
    position: [-11, 0, -6],
    panelKey: "prizes",
  },
];

/** Every station in STATIONS, plus the lantern path. */
export const STATION_COUNT = STATIONS.length + 1;

/** Multipliers on each station's props. The throne's scales the chair only. */
export const THRONE_SCALE = 1;
export const NOTICEBOARD_SCALE = 1;
export const BANNERS_SCALE = 1;
export const WELL_SCALE = 1;
export const PRIZE_VAULT_SCALE = 1;

export const THRONE_PLATFORM = {
  radius: 3.5,
  stepCount: 3,
  stepWidth: 3,
  stepDepth: 1,
};

/** Wider than the grey banners: each model's crossbar is 2.3 across. */
export const BANNER_ROW = { count: 4, spacing: 2.25 };

/** An invisible footprint the player cannot enter, in station space. */
export type BlockerSpec =
  | { x: number; z: number; radius: number }
  | { x: number; z: number; width: number; depth: number; yaw?: number };

export type PropId =
  | "throne"
  | "wizard"
  | "crown"
  | "noticeboard"
  | "banners"
  | "well"
  | "lantern"
  | "chest";

export interface PropConfig {
  url: string;
  /** Leva folder. */
  group: string;
  /** Relative to the station; for lanterns, to each lamp's spot on the path. */
  position: Vec3;
  /** Radians. */
  rotation: Vec3;
  scale: number;
  /** Model units to raise by, so the model's base sits at `position`. */
  lift: number;
  /** Ground the model occupies at player height, in model units. */
  footprint: BlockerSpec[];
  /** How much of its own colour a model glows with, so night does not hide it. */
  selfLight: number;
}

export const PROPS: Record<PropId, PropConfig> = {
  throne: {
    url: "/models/The Stabby Throne by Josiah Brooks - 8IWp8M_bJW7.glb",
    group: "throne",
    position: [0, 0, 0],
    // The model faces +X; this turns it to the steps.
    rotation: [0, -1.57, 0],
    scale: 0.47,
    // Not the lowest vertex: a few sword tips poke far below the rest.
    lift: 2.05,
    footprint: [{ x: 0.13, z: 0, width: 2.4, depth: 3.9 }],
    selfLight: 0,
  },
  wizard: {
    url: "/models/wizard.glb",
    group: "wizard",
    position: [1.9, 0, 0.5],
    rotation: [0, -0.3, 0],
    scale: 0.6,
    lift: 0,
    footprint: [{ x: 0, z: 0, radius: 0.55 }],
    selfLight: 0,
  },
  crown: {
    url: "/models/Crown by Poly by Google - 0seQ0mn72s5.glb",
    group: "crown",
    // y is the hover height. The seat is at 0.6 and the sword tips at 2.7;
    // any lower and the crown is lost among the blades.
    position: [0, 3.9, 0.2],
    rotation: [0, 0, 0],
    scale: 0.45,
    lift: 0,
    footprint: [],
    selfLight: 0,
  },
  noticeboard: {
    url: "/models/Park Info Board by J-Toastie - KUjDbhPG3K.glb",
    group: "noticeboard",
    position: [0, 0, 0],
    rotation: [0, -0.35, 0],
    scale: 1.5,
    lift: 0,
    footprint: [{ x: 0, z: 0, width: 1, depth: 0.1 }],
    selfLight: 0.25,
  },
  banners: {
    url: "/models/Banner by Quaternius - svYG8KZxjq.glb",
    group: "banners",
    position: [0, 0, 0],
    rotation: [0, 0, 0],
    scale: 0.97,
    lift: 0,
    footprint: [{ x: 0, z: 0, width: 0.56, depth: 0.22 }],
    selfLight: 0.45,
  },
  well: {
    url: "/models/Well by Quaternius - QlqncKYxXb.glb",
    group: "well",
    position: [0, 0, 0],
    rotation: [0, -1.57, 0],
    // About 2.4 units tall, roof included.
    scale: 1.9,
    lift: 0.25,
    // The stone ring, then the roof frame standing off one side.
    footprint: [
      { x: 0, z: 0, radius: 0.35 },
      { x: 0, z: 0.51, width: 0.63, depth: 0.26 },
    ],
    selfLight: 0.3,
  },
  // Its height comes from LAMP_HEIGHT; this scale multiplies that.
  lantern: {
    url: "/models/Post Lantern by Kay Lousberg - ZSQ65S4lEu.glb",
    group: "lantern",
    position: [0, 0, 0],
    rotation: [0, 0, 0],
    scale: 1,
    lift: 0,
    // The post, then the lantern hanging at head height.
    footprint: [
      { x: 0, z: 0, width: 0.3, depth: 0.3 },
      { x: 0, z: 1, radius: 0.3 },
    ],
    selfLight: 0.12,
  },
  chest: {
    url: "/models/Chest Gold by Quaternius - 4jqKCGHpUO.glb",
    group: "chest",
    position: [0, 0, 0],
    rotation: [0, 0, 0],
    // About 1.2 units tall.
    scale: 0.93,
    lift: 0.02,
    footprint: [{ x: 0.02, z: -0.14, width: 1.82, depth: 1.59 }],
    selfLight: 0.55,
  },
};

export const LANTERN_MODEL = {
  height: 3.3,
  /** Name of the mesh that lights up. */
  glassMesh: "post_lantern_lantern",
  /** Middle of the glass, in model units. */
  light: [0, 2.05, 1] satisfies Vec3,
};
/** The glass is unlit; its texture is multiplied by base + level * gain. */
export const LAMP_GLASS = { base: 0.55, gain: 0.7 };

export const CROWN_SPIN_SPEED = 0.7;
export const CROWN_BOB = 0.12;
/** Radians per second through the sine wave. */
export const CROWN_BOB_SPEED = 1.6;
export const CROWN_GLOW = 1;
export const CROWN_LIGHT = { intensity: 8, distance: 8, halo: 2 };
/** Warm fill either side of the throne. */

interface StationParts {
  ringRadius: number;
  labelHeight: number;
}

export const STATION_PARTS: Record<PropStationId, StationParts> = {
  throne: { ringRadius: 4.3, labelHeight: 3.3 },
  noticeboard: { ringRadius: 1.8, labelHeight: 3.2 },
  banners: { ringRadius: 3.2, labelHeight: 4.7 },
  well: { ringRadius: 1.8, labelHeight: 3.2 },
  prizeVault: { ringRadius: 2.4, labelHeight: 2.4 },
};

export const STATION_ACTIVE_SCALE = 1.06;
/** Per-frame lerp, at 60fps, for a station lighting up and dimming. */
export const STATION_FADE_LERP = 0.12;
/** Frames between each station's distance check. */
export const PROXIMITY_INTERVAL = 3;
/** Radians per second. */
export const RING_SPIN_SPEED = 0.6;

export const BEAM_HEIGHT = 18;
export const BEAM_OPACITY = 0.22;
export const BEAM_PULSE_SPEED = 1.5;
export const BEAM_RADIUS = 1.4;
export const BEAM_SPIN_SPEED = 0.25;
/* The one light on the throne, and the brightest on the island. */
export const BEAM_LIGHT_INTENSITY = 55;
export const BEAM_LIGHT_POSITION: Vec3 = [0, 3.4, 2.8];
export const BEAM_LIGHT_DISTANCE = 15;

/*
 * The lantern path: one lamp per timeline entry in content.ts, laid along a
 * curve from START towards END. BEND bows it sideways.
 */
export const PATH_START_X = -3;
export const PATH_START_Z = 2;
export const PATH_END_X = -12;
export const PATH_END_Z = 13;
export const PATH_BEND = 9;
/** Gap between lamps. Shrinks when the entries would not fit the curve. */
export const LAMP_SPACING = 2.5;
export const LAMP_HEIGHT = 2.8;
/** How far inside ISLAND_RADIUS the curve is kept. */
export const PATH_MARGIN = 1.5;
export const LAMP_INTERACT_RADIUS = 2.5;
/** Brightness of a lamp never reached, already passed, and being read. */
export const LAMP_LEVELS = { untouched: 0.14, visited: 0.55, active: 1.35 };
export const LAMP_POOL = { radius: 1.3, strength: 0.3 };
export const LAMP_HALO = { size: 2.4, opacity: 0.7 };

export const AMBIENT_INTENSITY = 0.75;
export const MOON_INTENSITY = 1.1;
/** Violet night-sky fill, so faces turned to the camera stay readable. */
export const FILL_INTENSITY = 0.3;
export const LANTERN_INTENSITY = 10;
export const LANTERN_RADIUS = 3.5;
/** A lantern's light is multiplied by base + level * gain. */
export const LANTERN_LEVEL = { base: 0.7, gain: 0.6 };
/**
 * Real point lights for lanterns. With the throne and crown that makes ten;
 * lanterns past this count only glow.
 */
export const MAX_LANTERN_LIGHTS = 8;
/** Seconds for the timeline card to fade out or in. */
export const LAMP_CARD_FADE = 0.2;
/** Gap between the lamp's top and its card. */
export const LAMP_CARD_LIFT = 0.5;

/** Seconds. A load stuck at 100% for longer than `stall` fades out anyway. */
export const LOADING = { fade: 0.6, bar: 0.3, stall: 1 };

/** The overlay panel. Times are seconds, offsets are pixels. */
export const PANEL_MOTION = {
  open: 0.35,
  close: 0.2,
  reducedFade: 0.15,
  fromScale: 0.95,
  fromY: 20,
};

export const RIM = { height: 0.4, width: 0.5, glowOpacity: 0.55 };

/**
 * Most canvas pixels per CSS pixel. Ten lights are paid for on every pixel, so
 * this is what holds the frame rate on high-density laptop screens.
 */
export const MAX_PIXEL_RATIO = 1.25;

export const CAMERA_FOV = 55;
/** Height above the player's feet that the camera looks at. */
export const CAMERA_LOOK_HEIGHT = 1;
/** Radians either side of straight ahead, for Z and C. */
export const CAMERA_YAW_LIMIT = Math.PI / 4;
/** Radians per second. */
export const CAMERA_YAW_SPEED = 1.5;
/** Tallest rise the player can walk up; anything higher is a wall. */
export const MAX_STEP_HEIGHT = 0.8;
/** How quickly the player's height settles onto a new surface. */
export const GROUND_LERP = 0.35;
/** How far above the current surface the ground ray starts. */
export const GROUND_RAY_HEIGHT = 3;
/** Longer moves are split, so speed cannot carry the player through a wall. */
export const MAX_STRIDE = 0.3;
/** Seconds to crossfade between player animations. */
export const ANIMATION_FADE = 0.2;

export const FOG_NEAR = 22;
export const FOG_FAR = 54;

/** Initial grid visibility inside dev mode. The grid never ships. */
export const SHOW_GRID = true;

/** Vertex colouring of the island floor. Distances are world units. */
export const GROUND = {
  rings: 48,
  segments: 128,
  /** How far the base colour is lifted towards textLo, so light shows on it. */
  lift: 0.22,
  noiseSize: 3.5,
  noiseStrength: 0.7,
  /** Darkening starts at this fraction of the radius. */
  rimStart: 0.45,
  rimStrength: 0.75,
  warmRadius: 4.5,
  warmStrength: 0.12,
};

/** Stone path from spawn to the foot of the throne steps. */
export const WALKWAY = {
  /** How far the curve's handles swing sideways. */
  sway: 4,
  width: 1.5,
  spacing: 0.62,
  stoneRadius: 0.36,
  /** Height of the stones' top face; low enough not to matter underfoot. */
  top: 0.025,
  thickness: 0.08,
  seed: 11,
};

export const TREE_COUNT = 50;
export const ROCK_COUNT = 35;
/** Density grows with distance from the centre, to this power. */
export const SCATTER_FALLOFF = 3;
export const SCATTER_SEED = 7;
/** Most instances of one kind. */
export const SCATTER_MAX = 150;
export const SCATTER_SCALE_RANGE = { min: 0.8, max: 1.3 };

/** Nothing is scattered closer than this to each of these. */
export const SCATTER_CLEARANCE = {
  station: 4,
  path: 3,
  spawn: 5,
  rim: 1,
};

export const SCATTER_MODELS = {
  tree: {
    url: "/models/Pine Trees by Quaternius - oYtDty0fR6.glb",
    /** The file holds ten pines; this circle cuts out one. */
    cut: { x: -0.504, z: -0.073, radius: 0.25 },
    scale: 4.4,
    /** Both in model units. */
    radius: 0.2,
    blockerRadius: 0.07,
  },
  rock: {
    url: "/models/Rock by Poly by Google - dmRuyy1VXEv.glb",
    scale: 0.6,
    radius: 0.72,
  },
};

/* The opening camera sweep. It starts here and settles into the follow view. */
export const INTRO_START_X = 16;
export const INTRO_START_Y = 22;
export const INTRO_START_Z = 24;
export const INTRO_DURATION = 3.5;
export const INTRO_LOOK: Vec3 = [0, 3, -9];

/* The view from the throne platform, added on top of the follow camera. */
export const SUMMIT_RISE = 20;
export const SUMMIT_PULL = 26;
export const SUMMIT_FOV = 8;
export const SUMMIT_DURATION = 1.2;
/** How far the camera's aim moves from the player towards the island centre. */
export const SUMMIT_LOOK_BIAS = 0.7;
export const THRONE_PANEL_DELAY = 1;
/** Platform edges, in world units. The slack stops flickering at the lip. */
export const SUMMIT_ZONE = { enterDrop: 0.15, leaveDrop: 0.35, leaveSlack: 0.3 };

/** Fog for the wide shots; the everyday fog would swallow the island. */
export const CINEMA_FOG = { near: 48, far: 115 };

/** The crown's answer to an arrival. spin multiplies its usual speed. */
export const CROWN_ARRIVAL = {
  rise: 0.45,
  settle: 2.2,
  peak: { spin: 7, glow: 1.4, lift: 0.8 },
  rest: { spin: 0.55, glow: 0.3, lift: 0.3 },
};
/** The "over here" pulse for an idle visitor. */
export const CROWN_PULSE = { seconds: 0.6, beats: 2, scale: 0.18, glow: 1 };

export const MOTE_COUNT = 160;
export const MOTES = {
  seed: 23,
  size: 0.28,
  radius: 3.3,
  /** Sideways wander, in units per second. */
  sway: 0.18,
  /** How quickly a burst slows to a drift. */
  drag: 1.1,
  burst: { speed: [2.5, 7], life: [1.8, 3.2], brightness: 1 },
  drift: { speed: [0.25, 0.7], life: [4, 7], brightness: 0.6 },
} as const;

/** Seconds. */
export const HINTS = {
  fade: 0.4,
  moveFor: 8,
  pathDelay: 2,
  pathFor: 9,
  interactFor: 7,
  idle: 12,
};
/** Stones ahead of the nearest one that the path arrow aims at. */
export const PATH_ARROW_LOOKAHEAD = 8;

export const DISCOVERY_CELEBRATION = {
  scale: 1.3,
  grow: 0.35,
  settle: 0.9,
  /** Glow left on the badge afterwards. */
  rest: 0.4,
};
