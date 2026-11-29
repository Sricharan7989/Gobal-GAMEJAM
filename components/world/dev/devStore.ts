import { create } from "zustand";
import { SHOW_GRID, type StationId } from "@/lib/world-config";

export type GizmoMode = "translate" | "rotate" | "scale";

interface DevState {
  enabled: boolean;
  selectedId: StationId | null;
  mode: GizmoMode;
  showGrid: boolean;
  /** The selected object's transform, ready to paste into world-config. */
  line: string;
  toggle: () => void;
  toggleGrid: () => void;
  select: (id: StationId | null) => void;
  setMode: (mode: GizmoMode) => void;
  setLine: (line: string) => void;
}

export const useDevStore = create<DevState>()((set) => ({
  enabled: false,
  selectedId: null,
  mode: "translate",
  showGrid: SHOW_GRID,
  line: "",
  toggle: () =>
    set((state) => ({ enabled: !state.enabled, selectedId: null, line: "" })),
  toggleGrid: () => set((state) => ({ showGrid: !state.showGrid })),
  select: (selectedId) => set({ selectedId, line: "" }),
  setMode: (mode) => set({ mode }),
  setLine: (line) => set({ line }),
}));
