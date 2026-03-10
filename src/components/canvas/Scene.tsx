"use client";

import { Canvas } from "@react-three/fiber";

/** 3D 씬의 루트 Canvas 래퍼 — R3F 렌더링 진입점 */
export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      style={{ background: "#0a0a0f" }}
    >
      <ambientLight intensity={0.5} />
    </Canvas>
  );
}
