"use client";

import { Canvas } from "@react-three/fiber";
import Lighting from "./Lighting";
import IsometricRoom from "./IsometricRoom";
import CameraController from "./CameraController";

interface SceneProps {
  onCreated?: () => void;
}

/** 3D 씬의 루트 Canvas 래퍼 */
export default function Scene({ onCreated }: SceneProps) {
  return (
    <Canvas
      camera={{ position: [8, 6, 8], fov: 35 }}
      style={{ background: "#2a2218" }}
      shadows
      onCreated={() => onCreated?.()}
    >
      <Lighting />
      <IsometricRoom />
      <CameraController />
    </Canvas>
  );
}
