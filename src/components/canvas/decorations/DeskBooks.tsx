"use client";

/** 책상 위 세워둔 책 몇 권 */

interface DeskBooksProps {
  position?: [number, number, number];
}

const BOOK_COLORS = ["#6366f1", "#e8a87c", "#5a9e6f", "#d45b5b"];

export default function DeskBooks({ position = [0, 0, 0] }: DeskBooksProps) {
  return (
    <group position={position}>
      {BOOK_COLORS.map((color, i) => (
        <mesh
          key={i}
          position={[i * 0.032 - 0.05, 0.065, 0]}
          rotation={[0, 0, (i - 1.5) * 0.04]}
          castShadow
        >
          <boxGeometry args={[0.025, 0.13, 0.09]} />
          <meshStandardMaterial color={color} roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}
