import { create } from "zustand";
import { SHOW_GRID, type StationId } from "@/lib/world-config";

export type GizmoMode = "translate" | "rotate" | "scale";

interface DevState {
  enabled: boolean;
  selectedId: StationId | null;
  mode: GizmoMode;
  showGrid: boolean;
  /** Draws every invisible blocker as a red wireframe. */
  showBlockers: boolean;
  toggleBlockers: () => void;
  /** Orbit controls when true, otherwise the game's follow camera. */
  orbit: boolean;
  /** The selected object's transform, ready to paste into world-config. */
  line: string;
  toggle: () => void;
  toggleGrid: () => void;
  setOrbit: (orbit: boolean) => void;
  select: (id: StationId | null) => void;
  setMode: (mode: GizmoMode) => void;
  setLine: (line: string) => void;
}

export const useDevStore = create<DevState>()((set) => ({
  enabled: false,
  selectedId: null,
  mode: "translate",
  showGrid: SHOW_GRID,
  showBlockers: false,
  toggleBlockers: () => set((state) => ({ showBlockers: !state.showBlockers })),
  orbit: true,
  line: "",
  toggle: () =>
    set((state) => ({
      enabled: !state.enabled,
      orbit: true,
      selectedId: null,
      line: "",
    })),
  toggleGrid: () => set((state) => ({ showGrid: !state.showGrid })),
  setOrbit: (orbit) => set({ orbit }),
  select: (selectedId) => set({ selectedId, line: "" }),
  setMode: (mode) => set({ mode }),
  setLine: (line) => set({ line }),
}));
