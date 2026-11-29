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

export interface Station {
  id: StationId;
  label: string;
  /** y is the height of the surface the station stands on. */
  position: Vec3;
  panelKey: PanelKey;
  /** Falls back to INTERACT_RADIUS. */
  interactRadius?: number;
  /** Radians. */
  rotation?: Vec3;
  scale?: Vec3;
}

export const ISLAND_RADIUS = 20;
export const SPAWN: Vec3 = [0, 0, 4];
export const CAMERA_OFFSET: Vec3 = [0, 9, 12];
export const CAMERA_LERP = 0.08;
export const WALK_SPEED = 2.5;
export const RUN_SPEED = 5;
export const TURN_LERP = 0.15;
export const PLAYER_SCALE = 0.6;
export const INTERACT_RADIUS = 3;

export const STATIONS: Station[] = [
  {
    id: "throne",
    label: "THE THRONE",
    position: [0, 2, -14],
    panelKey: "about",
    interactRadius: 5,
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
    id: "lanternPath",
    label: "THE PATH",
    position: [-12, 0, 6],
    panelKey: "timeline",
  },
  {
    id: "prizeVault",
    label: "PRIZE VAULT",
    position: [-11, 0, -6],
    panelKey: "prizes",
  },
];

export const CAMERA_FOV = 45;
/** Where the camera looks until there is a player to follow. */
export const CAMERA_TARGET: Vec3 = [0, 1, -4];

export const FOG_NEAR = 28;
export const FOG_FAR = 72;

export const THRONE_PLATFORM = {
  radius: 3.5,
  stepCount: 3,
  stepWidth: 3,
  stepDepth: 1,
};

export const LANTERN_PATH = {
  count: 8,
  spacing: 1.1,
  /** Yaw of the line, pointing away from the island centre. */
  heading: Math.atan2(-12, 6),
};

/** Initial grid visibility in development. The grid never ships. */
export const SHOW_GRID = true;

/** The CSS design tokens, repeated because WebGL cannot read them. */
export const COLORS = {
  base: "#07070a",
  raised: "#111118",
  border: "#22222e",
  textHi: "#f2f2f5",
  textLo: "#8a8a9a",
  accent: "#00e5a0",
};

/** Light colours only. Not design tokens: never use these on UI. */
export const LIGHT_COLORS = {
  ambient: "#7d86a3",
  moon: "#a9bdf0",
  gold: "#ffbf5e",
};
