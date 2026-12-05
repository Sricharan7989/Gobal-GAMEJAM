import { isCinematic } from "@/lib/arrival";
import { playClip, useEmotes } from "@/lib/emotes";
import { useWorldStore } from "@/lib/store";
import { ROLL } from "@/lib/world-config";

let rolledAt = -Infinity;
let swings = 0;

/** Moves are cosmetic, and ignored while anything else owns the screen. */
function canAct() {
  const { openPanelKey, isInputLocked } = useWorldStore.getState();
  return !openPanelKey && !isInputLocked && !isCinematic();
}

const isRolling = () => useEmotes.getState().warrior?.clip === "Roll";

export function roll() {
  const now = performance.now() / 1000;
  if (!canAct() || isRolling() || now - rolledAt < ROLL.cooldown) return;
  rolledAt = now;
  playClip("warrior", "Roll");
}

/** The two sword swings take turns. A roll is never cut short. */
export function swing() {
  if (!canAct() || isRolling()) return;
  playClip("warrior", swings++ % 2 === 0 ? "Sword_Attack" : "Sword_Attack2");
}

export function punch() {
  if (!canAct() || isRolling()) return;
  playClip("warrior", "Punch");
}
