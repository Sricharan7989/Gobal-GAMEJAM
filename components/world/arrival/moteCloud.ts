import { Color } from "three";
import type { MoteStart } from "@/lib/arrival";
import { seededRandom } from "@/lib/random";
import { COLORS, MOTES } from "@/lib/world-config";

const gold = new Color(COLORS.accent);
const cruise = (MOTES.drift.speed[0] + MOTES.drift.speed[1]) / 2;

interface Mote {
  kind: MoteStart;
  speed: number;
  /** Negative while waiting to appear. */
  age: number;
  life: number;
  phase: number;
}

/** The buffers of one points cloud, and the motion that rewrites them. */
export function createMoteCloud(count: number, start: MoteStart) {
  const random = seededRandom(MOTES.seed);
  const between = ([min, max]: readonly [number, number]) =>
    min + random() * (max - min);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  function spawn(index: number, kind: MoteStart): Mote {
    const angle = random() * Math.PI * 2;
    const reach = Math.sqrt(random()) * MOTES.radius;
    positions.set(
      [Math.cos(angle) * reach, random() * 0.2, Math.sin(angle) * reach],
      index * 3,
    );
    const life = between(MOTES[kind].life);
    return {
      kind,
      speed: between(MOTES[kind].speed),
      // Drifting motes arrive staggered, so they never pulse in unison.
      age: kind === "burst" ? 0 : -random() * life,
      life,
      phase: random() * Math.PI * 2,
    };
  }

  const motes = Array.from({ length: count }, (_, i) => spawn(i, start));

  function step(delta: number) {
    for (let i = 0; i < count; i++) {
      if (motes[i].age >= motes[i].life) motes[i] = spawn(i, "drift");
      const mote = motes[i];
      mote.age += delta;
      if (mote.age < 0 || mote.age >= mote.life) {
        colors.fill(0, i * 3, i * 3 + 3);
        continue;
      }
      if (mote.kind === "burst") {
        const slowing = Math.exp(-MOTES.drag * delta);
        mote.speed = cruise + (mote.speed - cruise) * slowing;
      }
      positions[i * 3] += Math.sin(mote.age + mote.phase) * MOTES.sway * delta;
      positions[i * 3 + 1] += mote.speed * delta;
      // Blending is additive, so darkening a mote fades it out.
      const light =
        Math.sin((Math.PI * mote.age) / mote.life) *
        MOTES[mote.kind].brightness;
      colors.set([gold.r * light, gold.g * light, gold.b * light], i * 3);
    }
  }

  return { positions, colors, step };
}
