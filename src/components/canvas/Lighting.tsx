"use client";

/**
 * 방 조명 시스템 — 우드톤 따뜻한 분위기
 * 따뜻한 환경광 + 골든 천장 조명 + 창문 웜 라이트
 */
export default function Lighting() {
  return (
    <>
      {/* 환경광 — 따뜻한 베이지 */}
      <ambientLight intensity={0.7} color="#ffe8cc" />

      {/* 천장 메인 조명 — 골든 웜 */}
      <spotLight
        position={[0, 5.5, 0]}
        angle={0.9}
        penumbra={0.5}
        intensity={1.5}
        color="#ffe0a0"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      {/* 창문에서 들어오는 따뜻한 빛 */}
      <directionalLight
        position={[-6, 5, -1]}
        intensity={1.0}
        color="#ffe0a0"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      {/* 보조 필 라이트 */}
      <directionalLight
        position={[4, 3, 4]}
        intensity={0.5}
        color="#ffd8a0"
      />

      {/* 모니터 화면 반사광 */}
      <pointLight position={[0, 1.3, -1.5]} intensity={0.4} color="#818cf8" />

      {/* 바닥 반사 — 우드 웜 */}
      <hemisphereLight args={["#ffe0a0", "#8b7355", 0.35]} />
    </>
  );
}
