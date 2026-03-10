"use client";

/** 3D 씬 조명 — 환경광 + 모니터 방향 스포트라이트 */
export default function Lighting() {
  return (
    <>
      <ambientLight intensity={0.15} color="#6366f1" />
      <spotLight
        position={[0, 5, 5]}
        angle={0.5}
        penumbra={0.8}
        intensity={1.2}
        color="#e2e8f0"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-3, 2, -2]} intensity={0.3} color="#8b5cf6" />
      <pointLight position={[3, 2, -2]} intensity={0.3} color="#6366f1" />
    </>
  );
}
