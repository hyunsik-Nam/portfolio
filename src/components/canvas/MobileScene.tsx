"use client";

import { Canvas } from "@react-three/fiber";

/**
 * 모바일 간소화 3D 씬
 * 파티클 없이 최소한의 조명 + 배경만 표시하여 성능 확보
 */
export default function MobileScene() {
  return (
    <Canvas
      camera={{ position: [0, 2, 6], fov: 50 }}
      style={{ background: "#0a0a0f" }}
      dpr={[1, 1.5]}
    >
      <ambientLight intensity={0.3} color="#f5e6d3" />
      <pointLight position={[0, 3, 3]} intensity={0.5} color="#6366f1" />
      <mesh position={[0, 0, -2]}>
        <sphereGeometry args={[1.5, 16, 16]} />
        <meshStandardMaterial
          color="#1a1a2e"
          emissive="#6366f1"
          emissiveIntensity={0.1}
          wireframe
        />
      </mesh>
    </Canvas>
  );
}
