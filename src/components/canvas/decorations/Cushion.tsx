"use client";

/** 쿠션 — 소파 위에 올려놓는 장식용 */

interface CushionProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  color?: string;
}

export default function Cushion({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  color = "#e8a87c",
}: CushionProps) {
  return (
    <mesh position={position} rotation={rotation} castShadow>
      <boxGeometry args={[0.28, 0.28, 0.1]} />
      <meshStandardMaterial color={color} roughness={0.9} />
    </mesh>
  );
}
