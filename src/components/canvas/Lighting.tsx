"use client";

/**
 * 방 조명 시스템 — 환경광 + 천장 조명 + 창문 빛 + 모니터 반사광
 * 아이소메트릭 방 구조에 맞게 재설정
 */
export default function Lighting() {
  return (
    <>
      {/* 환경광 — 전체적인 기본 밝기 */}
      <ambientLight intensity={0.25} color="#f5e6d3" />

      {/* 천장 메인 조명 */}
      <spotLight
        position={[0, 5.5, 0]}
        angle={0.7}
        penumbra={0.6}
        intensity={0.8}
        color="#fff5e6"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      {/* 창문에서 들어오는 빛 (왼쪽 벽) */}
      <directionalLight
        position={[-6, 4, -2]}
        intensity={0.6}
        color="#aaccee"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      {/* 모니터 화면 반사광 */}
      <pointLight position={[0, 1.2, -1.5]} intensity={0.4} color="#6366f1" />

      {/* 보조 포인트 라이트 — 책꽂이 근처 */}
      <pointLight position={[-3, 1.5, -1]} intensity={0.2} color="#ffcc88" />

      {/* 보조 포인트 라이트 — 소파 근처 */}
      <pointLight position={[2.5, 1.5, 1]} intensity={0.15} color="#8888cc" />
    </>
  );
}
