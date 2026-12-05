import { create } from "zustand";
import { forgetSeen, hasSeen, markSeen } from "@/lib/session";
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
  /** Stations the player has been in reach of. */
  visitedStationIds: StationId[];
  /** Nearest soldier of the honour guard in reach. */
  nearMemberId: string | null;
  visitedMemberIds: string[];
  /** Set the first time the platform is stood on, and kept for the session. */
  hasReachedThrone: boolean;
  reachThrone: () => void;
  /** Reads the flag back after a reload. */
  recallThrone: () => void;
  forgetThrone: () => void;
  setNearMemberId: (id: string | null) => void;
  visitMember: (id: string) => void;
  setPlayer: (position: Vec3, isMoving: boolean, isRunning: boolean) => void;
  setActiveStationId: (id: StationId | null) => void;
  setOpenPanelKey: (key: PanelKey | null) => void;
  setInputLocked: (locked: boolean) => void;
}

/** The one soldier being read: none away from the avenue. */
export const selectActiveMemberId = (state: WorldState) =>
  state.activeStationId === "avenue" ? state.nearMemberId : null;

export const useWorldStore = create<WorldState>()((set) => ({
  playerPosition: SPAWN,
  isMoving: false,
  isRunning: false,
  hasPlayerMoved: false,
  activeStationId: null,
  openPanelKey: null,
  isInputLocked: false,
  visitedStationIds: [],
  nearMemberId: null,
  visitedMemberIds: [],
  hasReachedThrone: false,
  reachThrone: () => {
    markSeen("throne");
    set({ hasReachedThrone: true });
  },
  recallThrone: () => set({ hasReachedThrone: hasSeen("throne") }),
  forgetThrone: () => {
    forgetSeen("throne");
    set({ hasReachedThrone: false });
  },
  setNearMemberId: (nearMemberId) => set({ nearMemberId }),
  visitMember: (id) =>
    set((state) =>
      state.visitedMemberIds.includes(id)
        ? state
        : { visitedMemberIds: [...state.visitedMemberIds, id] },
    ),
  setPlayer: (playerPosition, isMoving, isRunning) =>
    set((state) => ({
      playerPosition,
      isMoving,
      isRunning,
      hasPlayerMoved: state.hasPlayerMoved || isMoving,
    })),
  setActiveStationId: (activeStationId) =>
    set((state) => ({
      activeStationId,
      visitedStationIds:
        activeStationId && !state.visitedStationIds.includes(activeStationId)
          ? [...state.visitedStationIds, activeStationId]
          : state.visitedStationIds,
    })),
  setOpenPanelKey: (openPanelKey) => set({ openPanelKey }),
  setInputLocked: (isInputLocked) => set({ isInputLocked }),
}));
