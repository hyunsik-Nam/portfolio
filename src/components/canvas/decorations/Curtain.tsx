"use client";

/** 창문 양쪽 커튼 */

interface CurtainProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  height?: number;
}

export default function Curtain({ position = [0, 0, 0], rotation = [0, 0, 0], height = 2.2 }: CurtainProps) {
  return (
    <group position={position} rotation={rotation}>
      {/* 커튼봉 */}
      <mesh position={[0, height / 2 + 0.08, 0]}>
        <cylinderGeometry args={[0.015, 0.015, 1.6, 8]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* 봉 끝 장식 왼쪽 */}
      <mesh position={[-0.8, height / 2 + 0.08, 0]}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshStandardMaterial color="#c4956a" metalness={0.5} />
      </mesh>
      {/* 봉 끝 장식 오른쪽 */}
      <mesh position={[0.8, height / 2 + 0.08, 0]}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshStandardMaterial color="#c4956a" metalness={0.5} />
      </mesh>
      {/* 왼쪽 커튼 */}
      <mesh position={[-0.55, 0, 0.02]} castShadow>
        <boxGeometry args={[0.35, height, 0.02]} />
        <meshStandardMaterial color="#d4c5b0" roughness={0.9} />
      </mesh>
      {/* 오른쪽 커튼 */}
      <mesh position={[0.55, 0, 0.02]} castShadow>
        <boxGeometry args={[0.35, height, 0.02]} />
        <meshStandardMaterial color="#d4c5b0" roughness={0.9} />
      </mesh>
    </group>
  );
}
