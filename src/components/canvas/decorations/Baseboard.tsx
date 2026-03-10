"use client";

/** 벽 하단 걸레받이 몰딩 — 우드톤 */

export default function Baseboard() {
  const color = "#8b7355";

  return (
    <group>
      {/* 뒷벽 걸레받이 */}
      <mesh position={[0, 0.05, -3.97]}>
        <boxGeometry args={[8, 0.10, 0.06]} />
        <meshStandardMaterial color={color} roughness={0.5} />
      </mesh>
      {/* 왼벽 걸레받이 */}
      <mesh position={[-3.97, 0.05, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[8, 0.10, 0.06]} />
        <meshStandardMaterial color={color} roughness={0.5} />
      </mesh>
    </group>
  );
}
