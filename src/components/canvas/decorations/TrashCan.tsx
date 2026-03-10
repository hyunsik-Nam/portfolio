"use client";

/** 책상 옆 작은 쓰레기통 */

interface TrashCanProps {
  position?: [number, number, number];
}

export default function TrashCan({ position = [0, 0, 0] }: TrashCanProps) {
  return (
    <group position={position}>
      {/* 통 */}
      <mesh position={[0, 0.12, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.08, 0.24, 12, 1, true]} />
        <meshStandardMaterial color="#e8e0d6" roughness={0.7} />
      </mesh>
      {/* 바닥 */}
      <mesh position={[0, 0.005, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.01, 12]} />
        <meshStandardMaterial color="#e0d5c8" roughness={0.7} />
      </mesh>
      {/* 테두리 링 */}
      <mesh position={[0, 0.24, 0]}>
        <torusGeometry args={[0.1, 0.008, 8, 24]} />
        <meshStandardMaterial color="#d4c5b0" roughness={0.6} />
      </mesh>
    </group>
  );
}
