"use client";

/** 책상 위 연필꽂이 + 연필/펜 */

interface PencilHolderProps {
  position?: [number, number, number];
}

export default function PencilHolder({ position = [0, 0, 0] }: PencilHolderProps) {
  return (
    <group position={position}>
      {/* 홀더 컵 */}
      <mesh castShadow>
        <cylinderGeometry args={[0.035, 0.03, 0.09, 12, 1, true]} />
        <meshStandardMaterial color="#7a8fb5" roughness={0.5} metalness={0.2} />
      </mesh>
      {/* 홀더 바닥 */}
      <mesh position={[0, -0.044, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.003, 12]} />
        <meshStandardMaterial color="#7a8fb5" roughness={0.5} />
      </mesh>
      {/* 연필 1 */}
      <mesh position={[0.008, 0.07, 0.005]} rotation={[0.05, 0, 0.03]}>
        <cylinderGeometry args={[0.004, 0.004, 0.11, 6]} />
        <meshStandardMaterial color="#e8c44a" roughness={0.6} />
      </mesh>
      {/* 연필 2 */}
      <mesh position={[-0.01, 0.065, -0.005]} rotation={[-0.03, 0, -0.05]}>
        <cylinderGeometry args={[0.004, 0.004, 0.1, 6]} />
        <meshStandardMaterial color="#d45b5b" roughness={0.6} />
      </mesh>
      {/* 펜 */}
      <mesh position={[0.003, 0.075, -0.01]} rotation={[0.02, 0, 0.08]}>
        <cylinderGeometry args={[0.003, 0.003, 0.12, 6]} />
        <meshStandardMaterial color="#1a1a2e" roughness={0.4} metalness={0.3} />
      </mesh>
      {/* 자 */}
      <mesh position={[-0.005, 0.08, 0.01]} rotation={[-0.04, 0, -0.1]}>
        <boxGeometry args={[0.006, 0.13, 0.002]} />
        <meshStandardMaterial color="#c4956a" roughness={0.7} />
      </mesh>
    </group>
  );
}
