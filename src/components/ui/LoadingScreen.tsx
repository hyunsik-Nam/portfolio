"use client";

import { useState, useEffect } from "react";
import styles from "@/styles/LoadingScreen.module.css";

/**
 * 3D 에셋 로딩 중 표시되는 전체 화면 스플래시
 * progress (0~100)를 받아 프로그레스 바를 표시한다
 */
interface LoadingScreenProps {
  progress: number;
}

export default function LoadingScreen({ progress }: LoadingScreenProps) {
  const [isVisible, setIsVisible] = useState(true);
  const isComplete = progress >= 100;

  useEffect(() => {
    if (isComplete) {
      const timer = setTimeout(() => setIsVisible(false), 800);
      return () => clearTimeout(timer);
    }
  }, [isComplete]);

  if (!isVisible) return null;

  return (
    <div className={`${styles.container} ${isComplete ? styles.hidden : ""}`}>
      <h1 className={styles.title}>3D Portfolio</h1>
      <div className={styles.progressWrapper}>
        <div
          className={styles.progressBar}
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
      <span className={styles.percentage}>{Math.round(progress)}%</span>
    </div>
  );
}
