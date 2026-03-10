"use client";

/**
 * 모니터 내부 화면 라우터 — currentScreen 상태에 따라
 * 적절한 화면 컴포넌트를 조건부 렌더링하고 전환 애니메이션을 적용한다.
 */
import { useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { useScreenStore } from "@/store/useScreenStore";
import type { ScreenType } from "@/store/useScreenStore";

import HomeScreen from "@/components/screens/HomeScreen";
import ProjectListScreen from "@/components/screens/ProjectListScreen";
import ProjectDetailScreen from "@/components/screens/ProjectDetailScreen";
import LiveDemoScreen from "@/components/screens/LiveDemoScreen";
import AboutScreen from "@/components/screens/AboutScreen";

import styles from "./ScreenManager.module.css";

interface ScreenManagerProps {
  overlayMode?: boolean;
}

const TRANSITION_VARIANTS = {
  forward: {
    initial: { x: "100%", opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: "-100%", opacity: 0 },
  },
  back: {
    initial: { x: "-100%", opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: "100%", opacity: 0 },
  },
};

/** currentScreen에 따라 적절한 화면 컴포넌트를 반환한다 */
function renderScreen(screen: ScreenType) {
  switch (screen) {
    case "home":
      return <HomeScreen />;
    case "projectList":
      return <ProjectListScreen />;
    case "projectDetail":
      return <ProjectDetailScreen />;
    case "liveDemo":
      return <LiveDemoScreen />;
    case "about":
      return <AboutScreen />;
  }
}

export default function ScreenManager({ overlayMode = false }: ScreenManagerProps) {
  const currentScreen = useScreenStore((s) => s.currentScreen);
  const transitionDirection = useScreenStore((s) => s.transitionDirection);
  const setTransitioning = useScreenStore((s) => s.setTransitioning);

  const variants = TRANSITION_VARIANTS[transitionDirection];

  const handleAnimationComplete = useCallback(() => {
    setTransitioning(false);
  }, [setTransitioning]);

  return (
    <div className={`${styles.container} ${overlayMode ? styles.overlayMode : ""}`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          className={styles.screenWrapper}
          initial={variants.initial}
          animate={variants.animate}
          exit={variants.exit}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          onAnimationComplete={handleAnimationComplete}
        >
          {renderScreen(currentScreen)}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
