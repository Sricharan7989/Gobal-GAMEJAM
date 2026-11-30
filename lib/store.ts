import { create } from "zustand";
import type { PanelKey } from "@/lib/types";
import { SPAWN, type StationId, type Vec3 } from "@/lib/world-config";

interface WorldState {
  playerPosition: Vec3;
  isMoving: boolean;
  isRunning: boolean;
  hasPlayerMoved: boolean;
  activeStationId: StationId | null;
  openPanelKey: PanelKey | null;
  /** Set while something else owns the keyboard. */
  isInputLocked: boolean;
  /** Panels that have already opened themselves on approach. */
  autoOpened: StationId[];
  /** Nearest timeline lamp in reach, even if another station is closer. */
  nearLampId: string | null;
  visitedLampIds: string[];
  setNearLampId: (id: string | null) => void;
  visitLamp: (id: string) => void;
  setPlayer: (position: Vec3, isMoving: boolean, isRunning: boolean) => void;
  autoOpenPanel: (id: StationId, key: PanelKey) => void;
  setActiveStationId: (id: StationId | null) => void;
  setOpenPanelKey: (key: PanelKey | null) => void;
  setInputLocked: (locked: boolean) => void;
}

/** The one lamp being read: none while another station is nearer. */
export const selectActiveLampId = (state: WorldState) =>
  state.activeStationId === "lanternPath" ? state.nearLampId : null;

export const useWorldStore = create<WorldState>()((set) => ({
  playerPosition: SPAWN,
  isMoving: false,
  isRunning: false,
  hasPlayerMoved: false,
  activeStationId: null,
  openPanelKey: null,
  isInputLocked: false,
  autoOpened: [],
  nearLampId: null,
  visitedLampIds: [],
  setNearLampId: (nearLampId) => set({ nearLampId }),
  visitLamp: (id) =>
    set((state) =>
      state.visitedLampIds.includes(id)
        ? state
        : { visitedLampIds: [...state.visitedLampIds, id] },
    ),
  autoOpenPanel: (id, key) =>
    set((state) =>
      state.autoOpened.includes(id)
        ? state
        : { autoOpened: [...state.autoOpened, id], openPanelKey: key },
    ),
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
