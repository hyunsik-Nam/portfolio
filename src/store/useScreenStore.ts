import { create } from "zustand";

export type ScreenType = "home" | "projectList" | "projectDetail" | "liveDemo" | "about";

interface ScreenStore {
  currentScreen: ScreenType;
  selectedProjectId: string | null;
  screenHistory: ScreenType[];
  isTransitioning: boolean;
  navigateTo: (screen: ScreenType, projectId?: string) => void;
  goBack: () => void;
  setTransitioning: (value: boolean) => void;
}

export const useScreenStore = create<ScreenStore>((set) => ({
  currentScreen: "home",
  selectedProjectId: null,
  screenHistory: [],
  isTransitioning: false,
  navigateTo: (screen, projectId) =>
    set((state) => ({
      currentScreen: screen,
      selectedProjectId: projectId ?? null,
      screenHistory: [...state.screenHistory, state.currentScreen],
      isTransitioning: true,
    })),
  goBack: () =>
    set((state) => {
      const history = [...state.screenHistory];
      const previousScreen = history.pop() ?? "home";
      return {
        currentScreen: previousScreen,
        screenHistory: history,
        isTransitioning: true,
      };
    }),
  setTransitioning: (value) => set({ isTransitioning: value }),
}));
