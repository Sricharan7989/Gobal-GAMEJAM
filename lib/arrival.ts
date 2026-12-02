import { create } from "zustand";

export type IntroPhase = "waiting" | "playing" | "done";
export type MoteStart = "burst" | "drift";

interface ArrivalState {
  intro: IntroPhase;
  /** How the throne motes began, or null while there are none. */
  motes: MoteStart | null;
  /** True while the camera is up in the throne view. */
  isSummitView: boolean;
}

export const useArrival = create<ArrivalState>()(() => ({
  intro: "waiting",
  motes: null,
  isSummitView: false,
}));

/** True until the opening shot is over and the player may act. */
export const isCinematic = () => useArrival.getState().intro !== "done";

/*
 * Tweened by GSAP and read every frame, so deliberately outside React state.
 * intro runs 0 (opening shot) to 1 (follow view); summit 0 to 1 on the throne.
 */
export const cameraRig = { intro: 1, summit: 0, yaw: 0 };

export const crownMood = { spin: 1, glow: 0, lift: 0, pulse: 0 };
