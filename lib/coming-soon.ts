import { create } from "zustand";

interface ComingSoonState {
  open: boolean;
  show: () => void;
  hide: () => void;
}

export const useComingSoon = create<ComingSoonState>()((set) => ({
  open: false,
  show: () => set({ open: true }),
  hide: () => set({ open: false }),
}));
