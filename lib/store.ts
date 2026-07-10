import { create } from "zustand";

type ExperienceState = {
  /** Camera has zoomed into the monitor screen; UI becomes interactive. */
  entered: boolean;
  /** 3D assets + fonts finished loading. */
  loaded: boolean;
  /** Audio muted. Defaults to false so click sounds are enabled. */
  muted: boolean;
  enter: () => void;
  exit: () => void;
  setLoaded: (v: boolean) => void;
  toggleMuted: () => void;
};

export const useExperience = create<ExperienceState>((set) => ({
  entered: false,
  loaded: false,
  muted: false,
  enter: () => set({ entered: true }),
  exit: () => set({ entered: false }),
  setLoaded: (v) => set({ loaded: v }),
  toggleMuted: () => set((s) => ({ muted: !s.muted })),
}));
