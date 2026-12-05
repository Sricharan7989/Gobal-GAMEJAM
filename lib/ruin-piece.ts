import { uniform, type Piece } from "@/lib/placement";
import {
  RUINS,
  STONE_SIZES,
  type BlockerSpec,
  type Vec3,
} from "@/lib/world-config";

export interface Ruin {
  kind: "pillar" | "wall";
  fallen: boolean;
  piece: Piece;
  /** The circle it needs on the ground. */
  area: { x: number; z: number; radius: number };
  blocker: BlockerSpec;
}

export type Between = (range: { min: number; max: number }) => number;

/**
 * A settled, leaning or toppled piece centred on a spot. Fallen pillars lie
 * along their -x; fallen walls lie face up, stretching towards -z.
 */
export function ruinPiece(
  { x, z }: { x: number; z: number },
  random: () => number,
  between: Between,
): Ruin {
  const kind = random() < RUINS.pillarShare ? "pillar" : "wall";
  const fallen = random() < RUINS.fallenShare;
  const scale = between(RUINS.scale);
  const yaw = random() * Math.PI * 2;
  const lean = () => (random() - 0.5) * 2 * RUINS.lean;
  const sink = between(RUINS.sink);
  const { pillar, wall } = STONE_SIZES;

  // Footprint, and where its centre sits relative to the model's origin.
  let width = (kind === "pillar" ? pillar.width : wall.width) * scale;
  let length = (kind === "pillar" ? pillar.width : wall.depth) * scale;
  let shift = { x: 0, z: 0 };
  let tilt: [number, number] = [lean(), lean()];
  let y = -sink;
  if (fallen && kind === "pillar") {
    width = pillar.height * scale;
    shift = { x: -width / 2, z: 0 };
    tilt = [0, Math.PI / 2 + lean() / 3];
    y = (pillar.width / 2) * scale - sink;
  } else if (fallen) {
    length = wall.height * scale;
    shift = { x: 0, z: -length / 2 };
    tilt = [-Math.PI / 2 + Math.abs(lean()) / 3, 0];
    y = (wall.depth / 2) * scale - sink / 2;
  }
  const cos = Math.cos(yaw);
  const sin = Math.sin(yaw);
  const position: Vec3 = [
    x - (shift.x * cos + shift.z * sin),
    y,
    z - (shift.z * cos - shift.x * sin),
  ];

  return {
    kind,
    fallen,
    piece: { position, yaw, tilt, scale: uniform(scale) },
    area: { x, z, radius: Math.hypot(width, length) / 2 },
    blocker: { x, z, width, depth: length, yaw },
  };
}
