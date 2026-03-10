"use client";

import dynamic from "next/dynamic";
import styles from "./page.module.css";

const Scene = dynamic(() => import("@/components/canvas/Scene"), {
  ssr: false,
});

/** 메인 페이지 — 3D 포트폴리오 진입점 */
export default function Home() {
  return (
    <main className={styles.main}>
      <Scene />
    </main>
  );
}
