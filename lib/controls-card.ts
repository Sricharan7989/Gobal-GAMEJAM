import { create } from "zustand";
import { hasSeen, markSeen } from "@/lib/session";

/** "auto" is the first-load showing, which takes itself away. */
export type CardMode = "auto" | "manual" | null;

interface ControlsCardState {
  mode: CardMode;
  /** True until the card has finished fading out. */
  onScreen: boolean;
  /** The first-load showing has been decided, one way or the other. */
  welcomed: boolean;
  welcome: () => void;
  toggle: () => void;
  close: () => void;
  gone: () => void;
}

export const useControlsCard = create<ControlsCardState>()((set) => ({
  mode: null,
  onScreen: false,
  welcomed: false,
  welcome: () =>
    set((state) => {
      if (state.welcomed) return state;
      if (hasSeen("controls")) return { welcomed: true };
      markSeen("controls");
      return { welcomed: true, mode: "auto", onScreen: true };
    }),
  toggle: () =>
    set((state) => {
      if (state.mode) return { mode: null };
      markSeen("controls");
      return { welcomed: true, mode: "manual", onScreen: true };
    }),
  close: () => set({ mode: null }),
  gone: () => set({ onScreen: false }),
}));

/** Nothing else may take the hint slot until the card has been and gone. */
export const selectCardCleared = (state: ControlsCardState) =>
  state.welcomed && !state.onScreen;
