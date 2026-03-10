"use client";

/** 모니터 위 고양이 피규어 */

interface CatFigureProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
}

export default function CatFigure({ position = [0, 0, 0], rotation = [0, 0, 0] }: CatFigureProps) {
  return (
    <group position={position} rotation={rotation} scale={0.6}>
      {/* 몸통 */}
      <mesh position={[0, 0.06, 0]} castShadow>
        <capsuleGeometry args={[0.035, 0.04, 8, 12]} />
        <meshStandardMaterial color="#f5e6d3" roughness={0.8} />
      </mesh>
      {/* 머리 */}
      <mesh position={[0, 0.12, 0.02]} castShadow>
        <sphereGeometry args={[0.032, 12, 12]} />
        <meshStandardMaterial color="#f5e6d3" roughness={0.8} />
      </mesh>
      {/* 왼쪽 귀 */}
      <mesh position={[-0.018, 0.155, 0.02]} rotation={[0, 0, -0.2]}>
        <coneGeometry args={[0.01, 0.025, 4]} />
        <meshStandardMaterial color="#f5e6d3" roughness={0.8} />
      </mesh>
      {/* 오른쪽 귀 */}
      <mesh position={[0.018, 0.155, 0.02]} rotation={[0, 0, 0.2]}>
        <coneGeometry args={[0.01, 0.025, 4]} />
        <meshStandardMaterial color="#f5e6d3" roughness={0.8} />
      </mesh>
      {/* 꼬리 */}
      <mesh position={[0, 0.06, -0.05]} rotation={[0.8, 0, 0]}>
        <capsuleGeometry args={[0.006, 0.05, 4, 8]} />
        <meshStandardMaterial color="#e8d5c0" roughness={0.8} />
      </mesh>
      {/* 왼쪽 눈 */}
      <mesh position={[-0.012, 0.125, 0.048]}>
        <sphereGeometry args={[0.005, 8, 8]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      {/* 오른쪽 눈 */}
      <mesh position={[0.012, 0.125, 0.048]}>
        <sphereGeometry args={[0.005, 8, 8]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
    </group>
  );
}
