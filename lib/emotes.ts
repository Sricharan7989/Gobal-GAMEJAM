import { create } from "zustand";
import type { ClipName } from "@/lib/world-config";

export type Actor = "warrior" | "wizard";

/** A clip played once over whatever the character was doing. */
export interface Emote {
  clip: ClipName;
  /** Tells two plays of the same clip apart. */
  seq: number;
  /** Dropped the moment the character walks off. */
  idleOnly: boolean;
}

export const useEmotes = create<Record<Actor, Emote | null>>()(() => ({
  warrior: null,
  wizard: null,
}));

let count = 0;

export function playClip(actor: Actor, clip: ClipName, idleOnly = false) {
  useEmotes.setState({ [actor]: { clip, seq: ++count, idleOnly } });
}

/** Ignored if another clip has replaced this one. */
export function endClip(actor: Actor, seq: number) {
  if (useEmotes.getState()[actor]?.seq === seq) {
    useEmotes.setState({ [actor]: null });
  }
}
