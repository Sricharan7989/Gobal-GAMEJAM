import type { PanelKey } from "./types";

/**
 * Search engine indexing, for both the robots meta tag and /robots.txt.
 * Flip to true ONLY once every "TODO: confirm" placeholder (prize pool,
 * college, contact email, sponsors, organizers) is replaced with real content.
 */
export const SITE_IS_PUBLIC: boolean = false;

export type Vec3 = [x: number, y: number, z: number];

export type StationId =
  | "throne"
  | "noticeboard"
  | "banners"
  | "well"
  | "lanternPath"
  | "prizeVault"
  | "avenue";

/** Stations at one spot. The avenue is laid out apart. */
export type PropStationId = Exclude<StationId, "avenue">;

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
export const LIGHT_COLORS = { gold: COLORS.accent };

/**
 * The night-time scene palette, tunable live in dev mode. Not design tokens:
 * never use these on UI.
 */
export const SCENE_COLORS = {
  ground: "#2e5540",
  groundPatch: "#264a41",
  stone: "#6b7fa8",
  wood: "#8a6246",
  foliage: "#2f7d6b",
  /** The ambient light: it alone colours whatever the moon cannot reach. */
  shadow: "#b0c0d4",
  moonlight: "#e4ecf4",
  rimLight: "#b3aef0",
  skyZenith: "#141a38",
  skyHorizon: "#34477a",
  moon: "#e8eeff",
  /** Multiplies the throne platform and stairs; white leaves them as the walls. */
  platform: "#ffffff",
};

export const ISLAND_RADIUS = 20;
export const SPAWN: Vec3 = [0, 0, 4];
export const CAMERA_OFFSET: Vec3 = [0, 5.5, 9];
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
  // The tome altar. Its id and label come from content.ts.
  {
    id: "lanternPath",
    position: [-9, 0, 6],
    rotation: [0, 1.2, 0],
    panelKey: "timeline",
    interactRadius: 3.8,
  },
];

/** Every station, including the avenue, which is not in STATIONS. */
export const STATION_IDS: StationId[] = [
  ...STATIONS.map(({ id }) => id),
  "avenue",
];
export const STATION_COUNT = STATION_IDS.length;

/** Multipliers on each station's props. The throne's scales the chair only. */
export const THRONE_SCALE = 1;
export const NOTICEBOARD_SCALE = 1;
export const BANNERS_SCALE = 1;
export const WELL_SCALE = 1;
export const PRIZE_VAULT_SCALE = 1;
/** On top of PROPS.altar.scale. */
export const LANTERN_PATH_SCALE = 1;

export const THRONE_PLATFORM = { radius: 3.5 };

/** Wider than the grey banners: each model's crossbar is 2.3 across. */
export const BANNER_ROW = { count: 1, spacing: 2.25 };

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
  | "altar"
  | "chest";

export interface PropConfig {
  url: string;
  /** Leva folder. */
  group: string;
  /** Relative to the station. */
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
    url: "/models/dwarven-throne.glb",
    group: "throne",
    position: [0, 0, 0],
    rotation: [0, 0, 0],
    // About 3 units tall.
    scale: 0.88,
    lift: 0,
    footprint: [{ x: 0, z: -0.01, width: 3.2, depth: 2.82 }],
    selfLight: 0.15,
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
    url: "/models/crown-by-poly-by-google-0seq0mn72s5.glb",
    group: "crown",
    // y is the hover height. The top of the throne's back is at about 3.
    position: [0, 3.9, 0.2],
    rotation: [0, 0, 0],
    scale: 0.45,
    lift: 0,
    footprint: [],
    selfLight: 0,
  },
  noticeboard: {
    url: "/models/park-info-board-by-j-toastie-kujdbhpg3k.glb",
    group: "noticeboard",
    position: [0, 0, 0],
    rotation: [0, -0.35, 0],
    scale: 1.5,
    lift: 0,
    footprint: [{ x: 0, z: 0, width: 1, depth: 0.1 }],
    selfLight: 0.05,
  },
  banners: {
    url: "/models/banner-by-quaternius-svyg8kzxjq.glb",
    group: "banners",
    position: [0, 0, 0],
    rotation: [0, 0, 0],
    scale: 0.97,
    lift: 0,
    footprint: [{ x: 0, z: 0, width: 0.56, depth: 0.22 }],
    selfLight: 0.1,
  },
  well: {
    url: "/models/well-by-quaternius-qlqnckyxxb.glb",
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
    selfLight: 0.05,
  },
  altar: {
    url: "/models/tome-altar.glb",
    group: "altar",
    position: [0, 0, 0],
    rotation: [0, 0, 0],
    // About 2.2 units tall: a monument, not a side table.
    scale: 1.6,
    lift: 0,
    footprint: [{ x: 0, z: 0, width: 1.12, depth: 0.84 }],
    selfLight: 0.12,
  },
  chest: {
    url: "/models/chest-gold-by-quaternius-4jqkcghpuo.glb",
    group: "chest",
    position: [0, 0, 0],
    rotation: [0, 0, 0],
    // About 1.2 units tall.
    scale: 0.93,
    lift: 0.02,
    footprint: [{ x: 0.02, z: -0.14, width: 1.82, depth: 1.59 }],
    selfLight: 0.2,
  },
};

/** In the model's own units. */
export const ALTAR_MODEL = {
  height: 1.39,
  stoneMaterial: "Stone_Grey",
  flameMaterials: ["Flame", "Flame_Core"],
  /** The middle of each flame. */
  candles: [
    [-0.455, 1.31, -0.25],
    [0.455, 1.31, -0.25],
  ] satisfies Vec3[],
};
/** Candle flames and their halos; the halo size is per unit of altar scale. */
export const ALTAR_CANDLES = { gain: 1.15, haloSize: 0.8, haloStrength: 0.7 };
/** The pair of braziers flanking the altar. gap is from the altar's side. */
export const ALTAR_BRAZIERS = {
  gap: 0.35,
  scale: 0.75,
  light: { intensity: 14, distance: 9 },
};

/**
 * Free-standing braziers for general light. Only those marked real cast it;
 * the rest glow on the ground.
 */
export const BRAZIER_SITES: { x: number; z: number; real?: boolean }[] = [
  { x: -6.3, z: 4.4 },
  { x: 6.1, z: 3.8 },
  { x: 12.4, z: -4.2 },
  { x: 11, z: 7.2 },
  { x: -3, z: 11.4 },
  { x: -9.8, z: -2.8, real: true },
  { x: 8, z: 12.5 },
  { x: 14.5, z: -11 },
  { x: -9, z: -13.5 },
  { x: 6.5, z: 8.5 },
];
export const SITE_BRAZIERS = { scale: 0.75, glow: 3 };
/** Torches on the outer face of the avenue walls, one to a section. */
export const FLANK_TORCHES = { height: 1.9, glow: 2.4 };

export const CROWN_SPIN_SPEED = 0.7;
export const CROWN_BOB = 0.12;
/** Radians per second through the sine wave. */
export const CROWN_BOB_SPEED = 1.6;
export const CROWN_GLOW = 1;
/** How much of the crown's colour answers to light, on top of its own glow. */
export const CROWN_ALBEDO = 0.2;
export const CROWN_HALO = 2;
/** Warm fill either side of the throne. */

interface StationParts {
  ringRadius: number;
  labelHeight: number;
}

export const STATION_PARTS: Record<PropStationId, StationParts> = {
  throne: { ringRadius: 4.3, labelHeight: 3.3 },
  noticeboard: { ringRadius: 1.8, labelHeight: 3.2 },
  banners: { ringRadius: 1.8, labelHeight: 4.7 },
  // labelHeight here is the clearance above the altar, whatever its scale.
  lanternPath: { ringRadius: 2.8, labelHeight: 1.1 },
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

export const AMBIENT_INTENSITY = 1.5;
export const MOON_INTENSITY = 5.1;
/** Where the moonlight comes from. The moon disc takes the same bearing. */
export const MOON_LIGHT_POSITION: Vec3 = [-10, 24, -20];
/** A faint, low light from the far side, so edges lift off the background. */
export const FILL_INTENSITY = 1.1;
export const FILL_LIGHT_POSITION: Vec3 = [18, 8, 16];
/*
 * Real point lights, ten in all, every one a flame: four braziers on the
 * avenue, two on the platform, two by the altar, one by the prize vault and
 * the wisp. Everything else only glows.
 */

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

export const CAMERA_FOV = 50;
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

export const FOG_NEAR = 24;
export const FOG_FAR = 70;

/*
 * Sky heights are the y of a view direction: 0 is level. The follow camera
 * looks down, so the lightest band sits a little below level, behind the rim.
 */
export const SKY = {
  radius: 400,
  band: -0.07,
  top: 0.55,
  bottom: -0.6,
  /** How far the sky below the band deepens towards the zenith colour. */
  depth: 0.7,
};
export const STAR_COUNT = 2500;
export const STAR_BRIGHTNESS = 0.9;
export const STARS = { radius: 100, depth: 40, factor: 3.4, saturation: 0 };
export const MOON_SIZE = 4;
/**
 * Degrees above level. The moonlight itself falls from about 47, which is far
 * out of frame for a camera that looks down; this keeps the disc in view.
 */
export const MOON_ELEVATION = -5;
export const MOON_DISC = { distance: 90, haloScale: 4.5, haloOpacity: 0.4 };

/** Initial grid visibility inside dev mode. The grid never ships. */
export const SHOW_GRID = true;

/** Vertex colouring of the island floor. Distances are world units. */
export const GROUND = {
  rings: 48,
  segments: 128,
  noiseSize: 3.5,
  noiseStrength: 0.85,
  /** Darkening starts at this fraction of the radius. */
  rimStart: 0.7,
  /** Brightness multiplier at the very edge. */
  rimShade: 0.7,
  warmRadius: 4.5,
  warmStrength: 0.1,
};

/** Model materials, by name, that take a scene colour instead of their own. */
export const MATERIAL_TINTS: Record<
  string,
  { color: "wood" | "stone" | "foliage"; shade: number }
> = {
  Wood: { color: "wood", shade: 1 },
  wood_shade1: { color: "wood", shade: 1.25 },
  wood_shade2: { color: "wood", shade: 1 },
  Green: { color: "foliage", shade: 1 },
  Stone_Light: { color: "stone", shade: 1 },
  Stone_Dark: { color: "stone", shade: 0.7 },
};
/** Brightness of each stone surface relative to the stone colour. */
export const STONE_SHADE = { path: 0.95, platform: 0.95, rim: 0.85, rock: 0.8 };

/**
 * The processional avenue from the gate to the throne stairs. Every field has a
 * dev slider. The walls run from start to end, with a brazier just beyond each
 * end of each wall.
 */
export const AVENUE = {
  startX: 0,
  // Behind the gate: any nearer and the first lantern stands on the road.
  startZ: 1.2,
  endX: 0,
  // Any farther and the exit braziers run into the guardian statues.
  endZ: -5.4,
  /** Between the inner faces of the walls. */
  roadWidth: 8,
  wallHeight: 3,
  /** Between one wall section and the next. */
  wallGap: 0.12,
  tileSize: 2,
  /** Height of the tiles' top face. They are never walked on. */
  tileTop: 0.012,
  torchSpacing: 1.65,
  torchHeight: 1.9,
  brazierScale: 0.75,
  soldierScale: 1.05,
  /** From the wall's inner face to the middle of a soldier. */
  soldierInset: 0.45,
  /** How far the two rows are offset along the road. */
  soldierStagger: 0.3,
  /** Height of the station label over the gate end. */
  labelHeight: 3,
};
export const AVENUE_TILE_THICKNESS = 0.1;
/** Every nth torch casts real light; 0 for none. */
export const AVENUE_TORCH_LIGHT_EVERY = 0;

export const GUARD = {
  blockerRadius: 0.36,
  /** Reaches a soldier from the middle of the road. */
  activeRadius: 3.8,
  /** Brightness of a soldier never reached, already read, and being read. */
  levels: { untouched: 0.85, visited: 1.35, active: 2.4 },
  glow: { radius: 0.85, visited: 0.12, active: 0.5 },
  crestHeight: 2.4,
  /** Quicker than the station labels: soldiers pass by close together. */
  crestFade: 0.25,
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
    url: "/models/pine-trees-by-quaternius-oytdty0fr6.glb",
    /** The file holds ten pines; this circle cuts out one. */
    cut: { x: -0.504, z: -0.073, radius: 0.25 },
    scale: 4.4,
    /** Both in model units. */
    radius: 0.2,
    blockerRadius: 0.07,
  },
  rock: {
    url: "/models/rock-by-poly-by-google-dmruyy1vxev.glb",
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
/** Long enough for the wizard's 1.46s cast to land before the panel. */
export const THRONE_PANEL_DELAY = 1.6;
/** Platform edges, in world units. The slack stops flickering at the lip. */
export const SUMMIT_ZONE = { enterDrop: 0.15, leaveDrop: 0.35, leaveSlack: 0.3 };

/** Fog for the wide shots; the everyday fog would swallow the island. */
export const CINEMA_FOG = { near: 55, far: 140 };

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
  /* The throne is about three seconds' walk, so this has to come quickly. */
  pathDelay: 0.5,
  /** Shown for at least this long, even if the throne is found sooner. */
  pathMin: 3,
  pathFor: 9,
  interactFor: 7,
  idle: 12,
};

export const DISCOVERY_CELEBRATION = {
  scale: 1.3,
  grow: 0.35,
  settle: 0.9,
  /** Glow left on the badge afterwards. */
  rest: 0.4,
};

/* The Dwarven kit. */
export const STONE_MODELS = {
  gate: "/models/crypt-iron-gate.glb",
  brazier: "/models/dwarven-brazier.glb",
  tile: "/models/dwarven-floor-tile.glb",
  statue: "/models/dwarven-guardian-statue.glb",
  pillar: "/models/dwarven-pillar.glb",
  stair: "/models/dwarven-stair.glb",
  wall: "/models/dwarven-wall-section.glb",
  armour: "/models/suit-of-armour.glb",
};

/** In the files' own units. */
export const STONE_SIZES = {
  tile: { width: 4, height: 0.2 },
  pillar: { width: 1.5, height: 5.15 },
  /** back is how far the flat rear face sits behind the origin. */
  wall: { width: 4, height: 4.55, depth: 0.85, back: 0.385 },
  statue: { width: 1.5 },
  armour: { width: 0.7, depth: 0.6 },
  brazier: { radius: 0.53, flameHeight: 1.5 },
  gate: {
    half: 1.72,
    height: 3.8,
    pierCentre: 1.4,
    front: 0.47,
    back: -0.42,
    /** The clear half runs from the open leaf's inner edge to the closed one. */
    open: { from: -0.81, to: 0 },
    /** The swung leaf: the box that holds its iron, and its hinge. */
    leaf: { minX: -0.86, maxX: -0.3, minZ: 0.1, maxY: 3.2, hinge: [-0.83, 0.12], reach: 0.95 },
  },
};

/** Most instances of one stone model. */
export const STONE_MAX = 64;
export const STONE_SELF_LIGHT = 0.12;
/** Frames spent placing instances that never move. */
export const STATIC_FRAMES = 10;
/** The suit of armour is smooth and pale; this makes it match the stone. */
export const ARMOUR_SHADE = 0.4;

export const GATE_SCALE = 1.6;
export const GATE = {
  z: 2.4,
  /** The open leaf is swung this much further than modelled, in radians. */
  leafSwing: 0.61,
  /** The gate turns see-through when it would hide the player. */
  fade: { distance: 2, clearance: 0.4, opacity: 0.12, rate: 8 },
  /** Multiplied over the gate's stone: wall texture mean over gate texture mean. */
  stoneMatch: {
    Stone_B: [0.85, 0.77, 0.75],
    Stone_Ashlar: [0.86, 0.83, 0.84],
  } satisfies Record<string, Vec3>,
  /** How far a wall section runs into the gate's end, so no seam shows. */
  overlap: 0.06,
  torchHeight: 2.1,
};

export const STAIR = {
  /** Distance from the platform's centre to the stair model's origin. */
  offset: 4.94,
  scale: 1.25,
  /** The drawn stair sits this much lower, so its landing cannot flicker. */
  visualHeight: 1.246,
  /** Model units. Each tread's front edge and top, bottom step first. */
  treads: [
    [1.55, 0.2], [1.17, 0.4], [0.79, 0.6], [0.41, 0.8],
    [0.03, 1.0], [-0.35, 1.2], [-0.73, 1.4], [-1.11, 1.6],
  ],
  backZ: -2.11,
  halfWidth: 1.47,
  /** The side walls and the posts at their feet. */
  parapet: { inner: 1.47, outer: 2.1, frontZ: 2.1 },
};

/** Where the bottom tread of the throne stairs begins. */
export const STAIR_FOOT_Z =
  STATIONS[0].position[2] + STAIR.offset + STAIR.treads[0][0] * STAIR.scale;

export const MONUMENT = {
  /** Height of the floor tiles' top face above the platform. */
  tile: { top: 0.015 },
  /** Angles are degrees round the platform from the stair side. */
  pillars: { count: 7, from: 60, to: 300, radius: 4.7, scale: 0.8 },
  braziers: {
    angles: [62, 135, 225, 298],
    /** These two light the throne; the others only glow. */
    lit: [62, 298],
    radius: 3,
    scale: 0.7,
  },
  armour: { x: 2.15, z: -0.6, turn: 0.35, scale: 0.9 },
  statues: { x: 3.5, z: 7.1, turn: 0.3, scale: 0.85 },
};

/** The tiled, wall-faced skin over the plain platform cylinder. */
export const PLATFORM_STONE = {
  /** Wall sections round the side, and the corners of the tiled top. */
  sides: 14,
  /** From the platform's edge out to the carved face. */
  proud: 0.04,
  /** Sections left out where the stairs cover the side, counted from them. */
  hidden: [0, 1, 13],
  tiles: 4,
  /** The plain core behind the sections: clear of their recessed panels. */
  core: { radius: 3.15, shade: 0.35 },
  /** The most shine, and the tightest highlight, at roughness 0. */
  sheen: { strength: 0.35, shininess: [4, 64] },
};
/** 1 is as matte as the walls. */
export const PLATFORM_ROUGHNESS = 1;

export const RUIN_CLUSTERS = 6;
export const RUIN_SEED = 31;
export const RUINS = {
  pieces: { min: 2, max: 4 },
  spread: 3.2,
  clusterGap: 6,
  pillarShare: 0.35,
  fallenShare: 0.4,
  scale: { min: 0.55, max: 0.75 },
  /** How far into the ground a piece settles. */
  sink: { min: 0.15, max: 0.5 },
  /** Radians of lean either way. */
  lean: 0.28,
  /** Share of standing walls that carry a torch. */
  torchShare: 0.6,
  attempts: 60,
};

export const TORCH = { scale: 1, flameHeight: 0.42, reach: 0.22 };

export const FIRE = {
  /** Noise steps per second: the slow body and the quick crackle. */
  rates: [6, 17],
  /** Brightness swings this far either side of 1. */
  depth: 0.28,
  flameGain: 1.15,
  /** height is above the brazier's foot, in model units: just over the flame. */
  light: { intensity: 11, distance: 8, height: 2.1 },
  torchLight: { intensity: 7, distance: 7 },
  platformLight: { intensity: 22, distance: 14 },
  /** Fake light on the ground under fires that have no real one. */
  decal: {
    radius: 1.9,
    platformRadius: 0.8,
    torchRadius: 1.8,
    strength: 0.34,
    /** Above the path tiles, below anyone's ankles. */
    lift: 0.03,
  },
};

/* The wisp that leads to the throne, until it has been reached. */
/** Across, in world units. */
export const WISP_SIZE = 0.25;
/** How far in front of the player it floats. */
export const WISP_AHEAD = 2.5;
/** How quickly it closes on its spot, per second, at rest. */
export const WISP_SPEED = 3;
export const WISP_BOB = 0.15;
export const WISP_GLOW = 1;
export const WISP_TRAIL = 8;
export const WISP = {
  /** Its flicker, out of step with the braziers. */
  seed: 97,
  /** Above the ground the player stands on. */
  height: 1.5,
  /** Sideways and forward drift, in units. */
  wander: { side: 0.35, ahead: 0.25 },
  /** Radians per second through bob, sideways and forward drift. */
  rates: { bob: 2.3, side: 1.1, ahead: 0.7 },
  /** While the player moves, it flies this much faster and busier. */
  hurry: { speed: 3, rate: 1 },
  /** How quickly it works up and settles down, per second. */
  settle: 3,
  /** Motes swirl this far out, at this many radians per second. */
  trail: { max: 16, follow: 14, size: 0.55, taper: 0.8, swirl: 0.22, spin: 2.6 },
  halo: { size: 5.5, opacity: 0.7 },
  light: { intensity: 4, distance: 5 },
};
/** Seconds for either throne indicator to fade in or out. */
export const THRONE_GUIDE_FADE = 0.8;

export const LABELS = {
  /** Player distances at which the name, then the detail, give way. */
  mid: 18,
  near: 6,
  /** Per-frame lerp, at 60fps, for every crossfade. */
  fade: 0.1,
  visitedOpacity: 0.6,
  /** Pixels kept clear of the screen's top and sides. */
  margin: { top: 12, side: 8 },
  /**
   * Pixel sizes of a plaque's parts, matching StationPlaque, used to keep
   * labels from covering each other.
   */
  box: { rune: 40, slide: 56, detail: 24, gap: 4 },
  /** Corners the fixed HUD owns: map and counter at left, skip link at right. */
  keepOut: { left: { width: 180, height: 270 }, right: { width: 190, height: 66 } },
};

export const THRONE_ARROW = {
  /** Pixels in from the screen edge. */
  inset: 28,
  /** Heights above the platform that count as the throne being in view. */
  heights: [0, 1.6],
};

export const WARRIOR_CLIPS = [
  "Death", "Idle", "Idle_Attacking", "Idle_Weapon", "PickUp", "Punch",
  "RecieveHit", "Roll", "Run", "Run_Weapon", "Sword_Attack",
  "Sword_Attack2", "Walk",
] as const;
export const WIZARD_CLIPS = [
  "Death", "Idle", "Idle_Attacking", "Idle_Weapon", "PickUp", "Punch",
  "RecieveHit", "RecieveHit_2", "Roll", "Run", "Run_Weapon", "Spell1",
  "Spell2", "Staff_Attack", "Walk",
] as const;
export type ClipName =
  (typeof WARRIOR_CLIPS)[number] | (typeof WIZARD_CLIPS)[number];

/** Playback rate; clips not listed play as authored. */
export const CLIP_SPEED: Partial<Record<ClipName, number>> = { Roll: 1.25 };
/** Seconds, except distance. travel is how long the roll carries him. */
export const ROLL = { cooldown: 1.2, distance: 3.2, travel: 0.65 };
/** Seconds of standing still before the warrior fidgets. */
export const IDLE_VARIATION: { min: number; max: number; clips: ClipName[] } = {
  min: 8,
  max: 15,
  clips: ["Idle_Weapon", "Idle_Attacking"],
};
/* The wizard has no wave or bow, so both reactions are spells. */
export const WIZARD_REACTIONS: Record<"gate" | "throne", ClipName> = {
  gate: "Spell1",
  throne: "Spell2",
};
/**
 * halfWidth is either side of the road's middle that counts as the opening;
 * clear is how far from it the player must get before it can fire again.
 */
export const GATE_TRIGGER = { halfWidth: 2, clear: 4 };
/** Least seconds between two firings of the gate or throne reaction. */
export const REACTION_COOLDOWN = 3;
/** The controls card. fade must stay shorter than HINTS.pathDelay. */
export const CONTROLS_CARD = { seconds: 8, fade: 0.35, slide: 16 };
