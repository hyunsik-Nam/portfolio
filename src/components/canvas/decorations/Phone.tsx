"use client";

/** 스마트폰 — 책상 위에 놓인 스마트폰 오브젝트 */

interface PhoneProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
}

export default function Phone({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}: PhoneProps) {
  return (
    <group position={position} rotation={rotation}>
      {/* 폰 본체 */}
      <mesh castShadow>
        <boxGeometry args={[0.08, 0.005, 0.16]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* 화면 */}
      <mesh position={[0, 0.003, 0]}>
        <boxGeometry args={[0.065, 0.001, 0.13]} />
        <meshStandardMaterial
          color="#111122"
          emissive="#334466"
          emissiveIntensity={0.3}
        />
      </mesh>
    </group>
  );
}
