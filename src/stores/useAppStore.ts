import { create } from "zustand";
import { AppState, RoomId, Zone, Project } from "@/types";

export const useAppStore = create<AppState>((set) => ({
  scrollProgress: 0,
  currentZone: "outer",
  activeRoom: null,
  selectedProject: null,
  isLoading: true,
  loadedRooms: new Set<RoomId>(),

  setScrollProgress: (progress: number) => {
    let zone: Zone = "outer";
    if (progress > 0.35) zone = "mind";
    else if (progress > 0.25) zone = "transition";

    set({ scrollProgress: progress, currentZone: zone });
  },

  setCurrentZone: (zone: Zone) => set({ currentZone: zone }),
  setActiveRoom: (room: RoomId | null) => set({ activeRoom: room }),
  setSelectedProject: (project: Project | null) =>
    set({ selectedProject: project }),
  setIsLoading: (loading: boolean) => set({ isLoading: loading }),
  markRoomLoaded: (room: RoomId) =>
    set((state) => ({
      loadedRooms: new Set([...state.loadedRooms, room]),
    })),
}));
