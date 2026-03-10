"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Lighting from "./Lighting";
import Particles from "./Particles";
import IsometricRoom from "./IsometricRoom";
import CameraController from "./CameraController";
import SceneLoader from "./SceneLoader";

interface SceneProps {
  onProgress?: (progress: number) => void;
}

/** 3D 씬의 루트 Canvas 래퍼 — 아이소메트릭 카메라 + OrbitControls */
export default function Scene({ onProgress }: SceneProps) {
  return (
    <Canvas
      camera={{ position: [8, 6, 8], fov: 35 }}
      style={{ background: "#0a0a0f" }}
      shadows
    >
      {onProgress && <SceneLoader onProgress={onProgress} />}
      <Lighting />
      <Particles />
      <IsometricRoom />
      <CameraController />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 3}
        minAzimuthAngle={Math.PI / 8}
        maxAzimuthAngle={Math.PI / 3}
      />
    </Canvas>
  );
}
