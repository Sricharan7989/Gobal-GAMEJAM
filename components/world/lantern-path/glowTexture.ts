import { DataTexture, LinearFilter } from "three";

const SIZE = 64;

/** A soft round falloff, generated so no image has to be downloaded. */
function createGlowTexture() {
  const data = new Uint8Array(SIZE * SIZE * 4).fill(255);
  const middle = (SIZE - 1) / 2;
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const distance = Math.hypot(x - middle, y - middle) / middle;
      const alpha = Math.max(0, 1 - distance) ** 2;
      data[(y * SIZE + x) * 4 + 3] = Math.round(alpha * 255);
    }
  }
  const texture = new DataTexture(data, SIZE, SIZE);
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

export const glowTexture = createGlowTexture();
