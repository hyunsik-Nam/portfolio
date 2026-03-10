"use client";

/** 미니 화분 — 책상이나 선반 위에 배치 */

interface PlantProps {
  position?: [number, number, number];
  scale?: number;
}

export default function Plant({ position = [0, 0, 0], scale = 1 }: PlantProps) {
  return (
    <group position={position} scale={scale}>
      {/* 화분 */}
      <mesh position={[0, 0.06, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.05, 0.12, 12]} />
        <meshStandardMaterial color="#d4956a" roughness={0.8} />
      </mesh>

      {/* 흙 */}
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.055, 0.055, 0.01, 12]} />
        <meshStandardMaterial color="#5c3d2e" roughness={1} />
      </mesh>

      {/* 줄기 */}
      <mesh position={[0, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.008, 0.008, 0.16, 6]} />
        <meshStandardMaterial color="#4a7c59" roughness={0.7} />
      </mesh>

      {/* 잎 1 */}
      <mesh position={[0.04, 0.26, 0]} rotation={[0.2, 0, 0.6]} castShadow>
        <sphereGeometry args={[0.04, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#5a9e6f" roughness={0.7} />
      </mesh>

      {/* 잎 2 */}
      <mesh position={[-0.03, 0.28, 0.02]} rotation={[-0.3, 0.5, -0.5]} castShadow>
        <sphereGeometry args={[0.035, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#68b07a" roughness={0.7} />
      </mesh>

      {/* 잎 3 */}
      <mesh position={[0.01, 0.3, -0.03]} rotation={[0.4, -0.3, 0.2]} castShadow>
        <sphereGeometry args={[0.03, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#4d8a5e" roughness={0.7} />
      </mesh>
    </group>
  );
}
