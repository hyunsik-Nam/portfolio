"use client";

import { Canvas } from "@react-three/fiber";
import Lighting from "./Lighting";
import Particles from "./Particles";
import Monitor from "./Monitor";
import CameraController from "./CameraController";
import SceneLoader from "./SceneLoader";

interface SceneProps {
  onProgress?: (progress: number) => void;
}

/** 3D 씬의 루트 Canvas 래퍼 — R3F 렌더링 진입점 */
export default function Scene({ onProgress }: SceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 2, 8], fov: 45 }}
      style={{ background: "#0a0a0f" }}
      shadows
    >
      {onProgress && <SceneLoader onProgress={onProgress} />}
      <Lighting />
      <Particles />
      <Monitor />
      <CameraController />
    </Canvas>
  );
}
