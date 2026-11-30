export type Vec3 = [x: number, y: number, z: number];

/** Which content a station's overlay panel will show. */
export type PanelKey =
  | "about"
  | "tracks"
  | "timeline"
  | "prizes"
  | "sponsors"
  | "faq";

export type StationId =
  | "throne"
  | "noticeboard"
  | "banners"
  | "well"
  | "lanternPath"
  | "prizeVault";

/** Stations that stand at one spot. The lantern path is laid out separately. */
export type PropStationId = Exclude<StationId, "lanternPath">;

export interface Station {
  id: PropStationId;
  label: string;
  /** y is the height of the surface the station stands on. */
  position: Vec3;
  panelKey: PanelKey;
  /** Falls back to INTERACT_RADIUS. */
  interactRadius?: number;
  /** Opens its panel on approach, once, without a key press. */
  autoOpen?: boolean;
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
export const CAMERA_OFFSET: Vec3 = [0, 11, 15];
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
    label: "THE THRONE",
    position: [0, 2, -14],
    panelKey: "about",
    interactRadius: 5,
    autoOpen: true,
  },
  {
    id: "noticeboard",
    label: "NOTICEBOARD",
    position: [10, 0, -6],
    panelKey: "sponsors",
  },
  {
    id: "banners",
    label: "THE TRACKS",
    position: [12, 0, 4],
    panelKey: "tracks",
  },
  { id: "well", label: "THE WELL", position: [0, 0, 12], panelKey: "faq" },
  {
    id: "prizeVault",
    label: "PRIZE VAULT",
    position: [-11, 0, -6],
    panelKey: "prizes",
  },
];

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

export const THRONE_CHAIR = { width: 1.8, depth: 1.4, height: 2.5 };
export const NOTICEBOARD = { width: 2, height: 2.5, yaw: -0.35 };
export const BANNERS = { count: 4, height: 4, width: 0.8, spacing: 1.5 };
export const WELL = { radius: 1, height: 1.2 };
export const PRIZE_VAULT = {
  pedestalHeights: [1, 1.6, 0.8],
  pedestalWidth: 0.7,
  pedestalSpacing: 1.1,
  chest: { width: 1, height: 0.55, depth: 0.65, z: 1.1 },
};

/** An invisible footprint the player cannot enter, in station space. */
export type BlockerSpec =
  | { x: number; z: number; radius: number }
  | { x: number; z: number; width: number; depth: number; yaw?: number };

interface StationParts {
  ringRadius: number;
  labelHeight: number;
  blockers: BlockerSpec[];
}

const { chest } = PRIZE_VAULT;

export const STATION_PARTS: Record<PropStationId, StationParts> = {
  throne: {
    ringRadius: 4.3,
    labelHeight: 3.3,
    blockers: [
      { x: 0, z: 0, width: THRONE_CHAIR.width, depth: THRONE_CHAIR.depth },
    ],
  },
  noticeboard: {
    ringRadius: 1.8,
    labelHeight: 3.2,
    blockers: [
      {
        x: 0,
        z: 0,
        width: NOTICEBOARD.width + 0.1,
        depth: 0.3,
        yaw: NOTICEBOARD.yaw,
      },
    ],
  },
  banners: {
    ringRadius: 3.2,
    labelHeight: 4.7,
    blockers: [{ x: 0, z: 0, width: 5.3, depth: 0.3 }],
  },
  well: {
    ringRadius: 1.8,
    labelHeight: 2.1,
    blockers: [{ x: 0, z: 0, radius: WELL.radius }],
  },
  prizeVault: {
    ringRadius: 2.4,
    labelHeight: 2.4,
    blockers: [
      { x: 0, z: 0, width: 3, depth: PRIZE_VAULT.pedestalWidth },
      { x: 0, z: chest.z, width: chest.width, depth: chest.depth },
    ],
  },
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
export const BEAM_LIGHT_INTENSITY = 30;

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
export const LAMP_HEIGHT = 2.5;
/** How far inside ISLAND_RADIUS the curve is kept. */
export const PATH_MARGIN = 1.5;
export const LAMP_INTERACT_RADIUS = 2.5;
export const LAMP_HEAD_SIZE = 0.35;
export const LAMP_BLOCKER_RADIUS = 0.15;
/** Brightness of a lamp never reached, already passed, and being read. */
export const LAMP_LEVELS = { untouched: 0.14, visited: 0.55, active: 1.35 };
export const LAMP_POOL = { radius: 1.3, strength: 0.4 };
export const LAMP_HALO = { size: 2.4, opacity: 0.7 };
export const LAMP_LIGHT = { intensity: 16, distance: 9 };
/** Seconds for the timeline card to fade out or in. */
export const LAMP_CARD_FADE = 0.2;
/** Gap between the lamp's top and its card. */
export const LAMP_CARD_LIFT = 0.5;

export const RIM = { height: 0.4, width: 0.5, glowOpacity: 0.55 };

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

export const FOG_NEAR = 28;
export const FOG_FAR = 72;

/** Initial grid visibility in development. The grid never ships. */
export const SHOW_GRID = true;
