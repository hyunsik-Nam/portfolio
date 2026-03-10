"use client";

/** 바닥 러그 — 방 중앙에 배치되는 원형/직사각 러그 */

interface RugProps {
  position?: [number, number, number];
}

export default function Rug({ position = [0, 0.01, 0] }: RugProps) {
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <circleGeometry args={[1.5, 32]} />
      <meshStandardMaterial color="#4a3a5c" roughness={0.95} />
    </mesh>
  );
}
