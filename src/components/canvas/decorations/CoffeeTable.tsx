"use client";

/** 소파 앞 사이드 테이블 + 머그 — 우드톤 */

interface CoffeeTableProps {
  position?: [number, number, number];
}

export default function CoffeeTable({ position = [0, 0, 0] }: CoffeeTableProps) {
  return (
    <group position={position}>
      {/* 테이블 상판 (원형) */}
      <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.03, 16]} />
        <meshStandardMaterial color="#8b7355" roughness={0.5} />
      </mesh>

      {/* 테이블 다리 */}
      <mesh position={[0, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.025, 0.04, 0.4, 8]} />
        <meshStandardMaterial color="#504538" metalness={0.3} roughness={0.5} />
      </mesh>

      {/* 베이스 */}
      <mesh position={[0, 0.01, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.02, 12]} />
        <meshStandardMaterial color="#504538" metalness={0.3} roughness={0.5} />
      </mesh>

      {/* 머그컵 */}
      <group position={[0.08, 0.42, -0.05]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.03, 0.025, 0.06, 12]} />
          <meshStandardMaterial color="#e8ddd0" roughness={0.6} />
        </mesh>
        <mesh position={[0.035, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.015, 0.005, 6, 12, Math.PI]} />
          <meshStandardMaterial color="#e8ddd0" roughness={0.6} />
        </mesh>
      </group>
    </group>
  );
}
