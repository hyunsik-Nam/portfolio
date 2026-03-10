"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import styles from "./page.module.css";
import LoadingScreen from "@/components/ui/LoadingScreen";
import BackToRoomButton from "@/components/ui/BackToRoomButton";

const Scene = dynamic(() => import("@/components/canvas/Scene"), {
  ssr: false,
  loading: () => <LoadingScreen progress={0} />,
});

/** 메인 페이지 — 3D 포트폴리오 진입점 */
export default function Home() {
  const [isSceneReady, setIsSceneReady] = useState(false);

  const handleCreated = useCallback(() => {
    setIsSceneReady(true);
  }, []);

  return (
    <main className={styles.main}>
      {!isSceneReady && <LoadingScreen progress={0} />}
      <Scene onCreated={handleCreated} />
      <BackToRoomButton />
    </main>
  );
}
