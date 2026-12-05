import { FIRE } from "@/lib/world-config";

const hash = (n: number) => {
  const value = Math.sin(n * 127.1) * 43758.5453;
  return value - Math.floor(value);
};

/** Smooth value noise in [0, 1). */
function noise(t: number) {
  const i = Math.floor(t);
  const f = t - i;
  const ease = f * f * (3 - 2 * f);
  return hash(i) + (hash(i + 1) - hash(i)) * ease;
}

/** A flame's brightness around 1. The same seed flickers in step. */
export function flicker(seed: number, time: number) {
  const [slow, quick] = FIRE.rates;
  const mix =
    noise(time * slow + seed * 17.3) * 0.65 +
    noise(time * quick + seed * 41.7) * 0.35;
  return 1 + (mix - 0.5) * 2 * FIRE.depth;
}
