import { useEmotes } from "@/lib/emotes";
import { ROLL } from "@/lib/world-config";

/** Fast off the mark, easing out. */
const covered = (time: number) => {
  const t = Math.min(time / ROLL.travel, 1);
  return ROLL.distance * (1 - (1 - t) ** 2);
};

/**
 * How far the current roll carries the player this frame, or null when not
 * rolling. The player's ordinary ground movement does the actual moving.
 */
export function createRollMotion() {
  let seq = 0;
  let time = 0;

  return (delta: number) => {
    const emote = useEmotes.getState().warrior;
    if (emote?.clip !== "Roll") return null;
    if (emote.seq !== seq) {
      seq = emote.seq;
      time = 0;
    }
    const before = covered(time);
    time += delta;
    return covered(time) - before;
  };
}
