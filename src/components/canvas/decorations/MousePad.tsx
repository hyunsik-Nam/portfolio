"use client";

/** 책상 위 마우스 + 마우스패드 */

interface MousePadProps {
  position?: [number, number, number];
}

export default function MousePad({ position = [0, 0, 0] }: MousePadProps) {
  return (
    <group position={position}>
      {/* 마우스패드 */}
      <mesh position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[0.22, 0.25]} />
        <meshStandardMaterial color="#1a1a2e" roughness={0.9} />
      </mesh>
      {/* 마우스 본체 */}
      <mesh position={[0, 0.018, 0]} castShadow>
        <capsuleGeometry args={[0.018, 0.03, 8, 12]} />
        <meshStandardMaterial color="#333" metalness={0.3} roughness={0.5} />
      </mesh>
      {/* 스크롤 휠 */}
      <mesh position={[0, 0.032, -0.008]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.004, 0.004, 0.012, 8]} />
        <meshStandardMaterial color="#555" metalness={0.5} />
      </mesh>
    </group>
  );
}
