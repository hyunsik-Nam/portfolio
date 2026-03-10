"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import styles from "./page.module.css";
import LoadingScreen from "@/components/ui/LoadingScreen";

const Scene = dynamic(() => import("@/components/canvas/Scene"), {
  ssr: false,
});

/** 메인 페이지 — 3D 포트폴리오 진입점 + 로딩 화면 */
export default function Home() {
  const [progress, setProgress] = useState(0);

  const handleProgress = useCallback((value: number) => {
    setProgress(value);
  }, []);

  return (
    <main className={styles.main}>
      <LoadingScreen progress={progress} />
      <Scene onProgress={handleProgress} />
    </main>
  );
}
