"use client";

/**
 * 모니터 내 Home 화면 -- 메인 네비게이션 메뉴
 * Projects, About 등 주요 섹션으로의 진입점을 제공한다
 */

import { useCallback } from "react";
import { useScreenStore, type ScreenType } from "@/store/useScreenStore";
import styles from "@/styles/HomeScreen.module.css";

interface MenuItem {
  label: string;
  description: string;
  icon: string;
  screen: ScreenType;
}

const MENU_ITEMS: MenuItem[] = [
  {
    label: "Projects",
    description: "작업물 둘러보기",
    icon: "\u{1F4C2}",
    screen: "projectList",
  },
  {
    label: "About",
    description: "소개 및 기술 스택",
    icon: "\u{1F464}",
    screen: "about",
  },
];

export default function HomeScreen() {
  const navigateTo = useScreenStore((s) => s.navigateTo);
  const isTransitioning = useScreenStore((s) => s.isTransitioning);

  const handleNavigate = useCallback(
    (screen: ScreenType) => {
      if (isTransitioning) return;
      navigateTo(screen);
    },
    [navigateTo, isTransitioning]
  );

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>
          3D <span className={styles.titleAccent}>Portfolio</span>
        </h1>
        <p className={styles.subtitle}>INTERACTIVE SHOWCASE</p>
      </header>

      <nav className={styles.nav}>
        {MENU_ITEMS.map((item) => (
          <button
            key={item.screen}
            className={styles.menuItem}
            onClick={() => handleNavigate(item.screen)}
            type="button"
          >
            <span className={styles.menuIcon}>{item.icon}</span>
            <div className={styles.menuContent}>
              <span className={styles.menuLabel}>{item.label}</span>
              <span className={styles.menuDescription}>
                {item.description}
              </span>
            </div>
          </button>
        ))}
      </nav>

      <span className={styles.footer}>v1.0.0</span>
    </div>
  );
}
