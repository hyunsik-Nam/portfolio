import { create } from "zustand";

export type ScreenType = "home" | "projectList" | "projectDetail" | "liveDemo" | "about";

type TransitionDirection = "forward" | "back";

interface ScreenStore {
  currentScreen: ScreenType;
  previousScreen: ScreenType | null;
  selectedProjectId: string | null;
  screenHistory: ScreenType[];
  isTransitioning: boolean;
  transitionDirection: TransitionDirection;
  navigateTo: (screen: ScreenType, projectId?: string) => void;
  goBack: () => void;
  setTransitioning: (value: boolean) => void;
}

export const useScreenStore = create<ScreenStore>((set) => ({
  currentScreen: "home",
  previousScreen: null,
  selectedProjectId: null,
  screenHistory: [],
  isTransitioning: false,
  transitionDirection: "forward",
  navigateTo: (screen, projectId) =>
    set((state) => ({
      previousScreen: state.currentScreen,
      currentScreen: screen,
      selectedProjectId: projectId ?? null,
      screenHistory: [...state.screenHistory, state.currentScreen],
      isTransitioning: true,
      transitionDirection: "forward",
    })),
  goBack: () =>
    set((state) => {
      const history = [...state.screenHistory];
      const previousScreen = history.pop() ?? "home";
      return {
        previousScreen: state.currentScreen,
        currentScreen: previousScreen,
        screenHistory: history,
        isTransitioning: true,
        transitionDirection: "back",
      };
    }),
  setTransitioning: (value) => set({ isTransitioning: value }),
}));
