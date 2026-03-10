"use client";

/** 책상 위 미니멀 LED 데스크 램프 — 우드톤 */

interface DeskLampProps {
  position?: [number, number, number];
}

export default function DeskLamp({ position = [0, 0, 0] }: DeskLampProps) {
  return (
    <group position={position}>
      {/* 베이스 */}
      <mesh position={[0, 0.02, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.1, 0.04, 16]} />
        <meshStandardMaterial color="#504538" metalness={0.3} roughness={0.5} />
      </mesh>

      {/* 기둥 */}
      <mesh position={[0, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.012, 0.012, 0.36, 8]} />
        <meshStandardMaterial color="#504538" metalness={0.4} roughness={0.4} />
      </mesh>

      {/* 꺾이는 팔 */}
      <mesh position={[0.08, 0.38, 0]} rotation={[0, 0, -0.4]} castShadow>
        <cylinderGeometry args={[0.01, 0.01, 0.2, 8]} />
        <meshStandardMaterial color="#504538" metalness={0.4} roughness={0.4} />
      </mesh>

      {/* 갓 (쉐이드) */}
      <mesh position={[0.15, 0.42, 0]} rotation={[0, 0, -0.3]} castShadow>
        <coneGeometry args={[0.06, 0.08, 16, 1, true]} />
        <meshStandardMaterial color="#d4c4b0" roughness={0.6} side={2} />
      </mesh>

      {/* 전구 빛 */}
      <pointLight
        position={[0.15, 0.39, 0]}
        intensity={0.3}
        color="#ffe0a0"
        distance={2}
      />
    </group>
  );
}
