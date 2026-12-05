import { DataTexture, LinearFilter, SRGBColorSpace } from "three";

const SIZE = 64;
/** Soft craters: centre x, centre y, radius, in half-widths of the disc. */
const CRATERS = [
  [-0.3, 0.25, 0.26],
  [0.28, -0.1, 0.2],
  [-0.05, -0.42, 0.14],
];

/** A round moon with a clean edge, generated so no image is downloaded. */
function createDiscTexture() {
  const data = new Uint8Array(SIZE * SIZE * 4);
  const middle = (SIZE - 1) / 2;
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const u = (x - middle) / middle;
      const v = (y - middle) / middle;
      const shaded = CRATERS.some(([cx, cy, r]) => Math.hypot(u - cx, v - cy) < r);
      const edge = Math.min(Math.max((1 - Math.hypot(u, v)) * middle, 0), 1);
      const tone = shaded ? 226 : 255;
      data.set([tone, tone, tone, Math.round(edge * 255)], (y * SIZE + x) * 4);
    }
  }
  const texture = new DataTexture(data, SIZE, SIZE);
  texture.colorSpace = SRGBColorSpace;
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

export const discTexture = createDiscTexture();
