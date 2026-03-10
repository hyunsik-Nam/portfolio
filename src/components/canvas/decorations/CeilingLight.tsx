"use client";

/** 천장 펜던트 조명 — 우드톤 쉐이드 */

interface CeilingLightProps {
  position?: [number, number, number];
}

export default function CeilingLight({ position = [0, 5.8, 0] }: CeilingLightProps) {
  return (
    <group position={position}>
      {/* 천장 마운트 */}
      <mesh>
        <cylinderGeometry args={[0.04, 0.04, 0.06, 12]} />
        <meshStandardMaterial color="#504538" metalness={0.3} roughness={0.5} />
      </mesh>

      {/* 와이어 */}
      <mesh position={[0, -0.4, 0]}>
        <cylinderGeometry args={[0.005, 0.005, 0.8, 4]} />
        <meshStandardMaterial color="#504538" metalness={0.4} />
      </mesh>

      {/* 램프 쉐이드 */}
      <mesh position={[0, -0.85, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.2, 0.18, 16, 1, true]} />
        <meshStandardMaterial
          color="#8b7355"
          roughness={0.6}
          side={2}
        />
      </mesh>

      {/* 하단 디퓨저 */}
      <mesh position={[0, -0.94, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.19, 16]} />
        <meshStandardMaterial
          color="#ffe8c8"
          emissive="#ffe0a0"
          emissiveIntensity={0.6}
          transparent
          opacity={0.9}
        />
      </mesh>
    </group>
  );
}
