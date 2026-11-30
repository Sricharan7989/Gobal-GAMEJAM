import { create } from "zustand";
import {
  SPAWN,
  type PanelKey,
  type StationId,
  type Vec3,
} from "@/lib/world-config";

interface WorldState {
  playerPosition: Vec3;
  isMoving: boolean;
  isRunning: boolean;
  hasPlayerMoved: boolean;
  activeStationId: StationId | null;
  openPanelKey: PanelKey | null;
  /** Set while something else owns the keyboard. */
  isInputLocked: boolean;
  setPlayer: (position: Vec3, isMoving: boolean, isRunning: boolean) => void;
  setActiveStationId: (id: StationId | null) => void;
  setOpenPanelKey: (key: PanelKey | null) => void;
  setInputLocked: (locked: boolean) => void;
}

export const useWorldStore = create<WorldState>()((set) => ({
  playerPosition: SPAWN,
  isMoving: false,
  isRunning: false,
  hasPlayerMoved: false,
  activeStationId: null,
  openPanelKey: null,
  isInputLocked: false,
  setPlayer: (playerPosition, isMoving, isRunning) =>
    set((state) => ({
      playerPosition,
      isMoving,
      isRunning,
      hasPlayerMoved: state.hasPlayerMoved || isMoving,
    })),
  setActiveStationId: (activeStationId) => set({ activeStationId }),
  setOpenPanelKey: (openPanelKey) => set({ openPanelKey }),
  setInputLocked: (isInputLocked) => set({ isInputLocked }),
}));
