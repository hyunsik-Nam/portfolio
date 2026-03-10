import { create } from "zustand";

export type ScreenType = "home" | "projectList" | "projectDetail" | "liveDemo" | "about";
export type ViewMode = "room" | "monitor";

type TransitionDirection = "forward" | "back";

/** 모니터 화면 전환에 해당하는 스크린 목록 */
const MONITOR_SCREENS: ScreenType[] = ["projectList", "projectDetail", "liveDemo", "about"];

interface ScreenStore {
  currentScreen: ScreenType;
  previousScreen: ScreenType | null;
  selectedProjectId: string | null;
  screenHistory: ScreenType[];
  isTransitioning: boolean;
  transitionDirection: TransitionDirection;
  viewMode: ViewMode;
  navigateTo: (screen: ScreenType, projectId?: string) => void;
  goBack: () => void;
  setTransitioning: (value: boolean) => void;
  setViewMode: (mode: ViewMode) => void;
  toggleViewMode: () => void;
}

export const useScreenStore = create<ScreenStore>((set) => ({
  currentScreen: "home",
  previousScreen: null,
  selectedProjectId: null,
  screenHistory: [],
  isTransitioning: false,
  transitionDirection: "forward",
  viewMode: "room",
  navigateTo: (screen, projectId) =>
    set((state) => {
      const nextViewMode = MONITOR_SCREENS.includes(screen) ? "monitor" : "room";
      const isCameraMoving = nextViewMode !== state.viewMode;
      return {
        previousScreen: state.currentScreen,
        currentScreen: screen,
        selectedProjectId: projectId ?? null,
        screenHistory: [...state.screenHistory, state.currentScreen],
        isTransitioning: isCameraMoving,
        transitionDirection: "forward",
        viewMode: nextViewMode,
      };
    }),
  goBack: () =>
    set((state) => {
      const history = [...state.screenHistory];
      const previousScreen = history.pop() ?? "home";
      return {
        previousScreen: state.currentScreen,
        currentScreen: previousScreen,
        screenHistory: history,
        isTransitioning: false,
        transitionDirection: "back",
        // viewMode 유지 — 방 복귀는 BackToRoomButton에서만 처리
      };
    }),
  setTransitioning: (value) => set({ isTransitioning: value }),
  setViewMode: (mode) => set({ viewMode: mode }),
  toggleViewMode: () =>
    set((state) => ({
      viewMode: state.viewMode === "room" ? "monitor" : "room",
    })),
}));
