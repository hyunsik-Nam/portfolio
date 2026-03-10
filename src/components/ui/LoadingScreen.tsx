"use client";

import { useState, useEffect } from "react";
import styles from "@/styles/LoadingScreen.module.css";

/**
 * 3D 씬 로딩 중 표시되는 전체 화면 스플래시
 * Canvas 생성 완료 시 자동으로 사라진다
 */
interface LoadingScreenProps {
  progress?: number;
}

export default function LoadingScreen({ progress = 0 }: LoadingScreenProps) {
  const [isFading, setIsFading] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (progress >= 100) {
      setIsFading(true);
      const timer = setTimeout(() => setIsVisible(false), 600);
      return () => clearTimeout(timer);
    }
  }, [progress]);

  if (!isVisible) return null;

  return (
    <div className={`${styles.container} ${isFading ? styles.hidden : ""}`}>
      <h1 className={styles.title}>3D Portfolio</h1>
      <div className={styles.progressWrapper}>
        <div className={styles.progressBar} style={{ width: "100%" }} />
      </div>
      <span className={styles.percentage}>Loading...</span>
    </div>
  );
}
