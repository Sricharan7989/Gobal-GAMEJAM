import { Color, Float32BufferAttribute, MathUtils, RingGeometry } from "three";
import { COLORS, GROUND, ISLAND_RADIUS } from "@/lib/world-config";

export interface Warmth {
  x: number;
  z: number;
}

const base = new Color(COLORS.border).lerp(
  new Color(COLORS.textLo),
  GROUND.lift,
);
const patch = new Color(COLORS.raised);
const edge = new Color(COLORS.base);
const warm = new Color(COLORS.accent);

const hash = (x: number, z: number) => {
  const value = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return value - Math.floor(value);
};

/** Smooth value noise in [0, 1). */
function noise(x: number, z: number) {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = MathUtils.smoothstep(x - ix, 0, 1);
  const fz = MathUtils.smoothstep(z - iz, 0, 1);
  return MathUtils.lerp(
    MathUtils.lerp(hash(ix, iz), hash(ix + 1, iz), fx),
    MathUtils.lerp(hash(ix, iz + 1), hash(ix + 1, iz + 1), fx),
    fz,
  );
}

/** A flat disc whose colour varies, darkens to the rim and warms near light. */
export function groundGeometry(sources: Warmth[]) {
  const geometry = new RingGeometry(
    0,
    ISLAND_RADIUS,
    GROUND.segments,
    GROUND.rings,
  ).rotateX(-Math.PI / 2);
  const { position } = geometry.attributes;
  const color = new Color();
  const colors = new Float32Array(position.count * 3);

  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i);
    const z = position.getZ(i);
    const nx = x / GROUND.noiseSize;
    const nz = z / GROUND.noiseSize;
    const mottle = (noise(nx, nz) * 2 + noise(nx * 3, nz * 3)) / 3;
    const rim = MathUtils.smoothstep(
      Math.hypot(x, z),
      ISLAND_RADIUS * GROUND.rimStart,
      ISLAND_RADIUS,
    );
    const glow = sources.reduce((sum, source) => {
      const near =
        1 - Math.hypot(source.x - x, source.z - z) / GROUND.warmRadius;
      return sum + Math.max(near, 0) ** 2;
    }, 0);
    color
      .copy(base)
      .lerp(patch, mottle * GROUND.noiseStrength)
      .lerp(edge, rim * GROUND.rimStrength)
      .lerp(warm, Math.min(glow, 1) * GROUND.warmStrength)
      .toArray(colors, i * 3);
  }

  geometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
  return geometry;
}
