"use client";

/** 벽 플로팅 선반 + 소품 — 우드톤 */

interface WallShelfProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
}

export default function WallShelf({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}: WallShelfProps) {
  return (
    <group position={position} rotation={rotation}>
      {/* 선반 판 */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.8, 0.025, 0.18]} />
        <meshStandardMaterial color="#8b7355" roughness={0.5} />
      </mesh>

      {/* 브라켓 왼쪽 */}
      <mesh position={[-0.3, -0.04, -0.07]}>
        <boxGeometry args={[0.03, 0.06, 0.03]} />
        <meshStandardMaterial color="#504538" roughness={0.5} />
      </mesh>

      {/* 브라켓 오른쪽 */}
      <mesh position={[0.3, -0.04, -0.07]}>
        <boxGeometry args={[0.03, 0.06, 0.03]} />
        <meshStandardMaterial color="#504538" roughness={0.5} />
      </mesh>

      {/* 작은 화분 */}
      <group position={[-0.2, 0.04, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.025, 0.02, 0.04, 8]} />
          <meshStandardMaterial color="#b9893b" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.035, 0]} castShadow>
          <sphereGeometry args={[0.03, 8, 6]} />
          <meshStandardMaterial color="#5a9e6f" roughness={0.8} />
        </mesh>
      </group>

      {/* 작은 액자 */}
      <group position={[0.15, 0.04, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.06, 0.08, 0.01]} />
          <meshStandardMaterial color="#504538" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.006]}>
          <planeGeometry args={[0.045, 0.06]} />
          <meshStandardMaterial color="#d4c4b0" roughness={0.5} />
        </mesh>
      </group>

      {/* 피규어 */}
      <group position={[0.32, 0.04, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshStandardMaterial color="#b9893b" roughness={0.5} />
        </mesh>
        <mesh position={[0, -0.035, 0]} castShadow>
          <cylinderGeometry args={[0.018, 0.022, 0.035, 8]} />
          <meshStandardMaterial color="#b9893b" roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
}
