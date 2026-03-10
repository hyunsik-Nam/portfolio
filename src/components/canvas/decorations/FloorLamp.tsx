"use client";

/** 코너 스탠딩 플로어 램프 — 우드톤 */

interface FloorLampProps {
  position?: [number, number, number];
}

export default function FloorLamp({ position = [0, 0, 0] }: FloorLampProps) {
  return (
    <group position={position}>
      {/* 베이스 */}
      <mesh position={[0, 0.015, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.18, 0.03, 16]} />
        <meshStandardMaterial color="#8b7355" metalness={0.2} roughness={0.6} />
      </mesh>
      {/* 기둥 */}
      <mesh position={[0, 0.8, 0]} castShadow>
        <cylinderGeometry args={[0.015, 0.02, 1.56, 8]} />
        <meshStandardMaterial color="#504538" metalness={0.3} roughness={0.5} />
      </mesh>
      {/* 갓 */}
      <mesh position={[0, 1.65, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.18, 0.3, 16, 1, true]} />
        <meshStandardMaterial color="#d4c4b0" roughness={0.8} side={2} />
      </mesh>
      {/* 갓 상단 */}
      <mesh position={[0, 1.8, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 0.01, 16]} />
        <meshStandardMaterial color="#d4c4b0" roughness={0.8} />
      </mesh>
      {/* 빛 */}
      <pointLight
        position={[0, 1.55, 0]}
        intensity={0.5}
        color="#ffe0a0"
        distance={4}
        castShadow
      />
    </group>
  );
}
