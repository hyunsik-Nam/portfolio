"use client";

import { useProgress } from "@react-three/drei";
import { useEffect } from "react";

/** Canvas 내부에서 로딩 진행률을 외부로 전달하는 브릿지 컴포넌트 */
interface SceneLoaderProps {
  onProgress: (progress: number) => void;
}

export default function SceneLoader({ onProgress }: SceneLoaderProps) {
  const { progress } = useProgress();

  useEffect(() => {
    onProgress(progress);
  }, [progress, onProgress]);

  return null;
}
