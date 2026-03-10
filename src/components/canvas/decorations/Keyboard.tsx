"use client";

/** 책상 위 미니멀 키보드 */

interface KeyboardProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
}

export default function Keyboard({ position = [0, 0, 0], rotation = [0, 0, 0] }: KeyboardProps) {
  return (
    <group position={position} rotation={rotation}>
      {/* 키보드 본체 */}
      <mesh castShadow>
        <boxGeometry args={[0.45, 0.015, 0.15]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.4} roughness={0.6} />
      </mesh>
      {/* 키캡 영역 */}
      <mesh position={[0, 0.009, 0]}>
        <boxGeometry args={[0.42, 0.005, 0.12]} />
        <meshStandardMaterial color="#3a3a3a" roughness={0.7} />
      </mesh>
      {/* 키 줄 1 */}
      {[-0.04, -0.015, 0.01, 0.035].map((z, i) => (
        <mesh key={i} position={[0, 0.013, z]}>
          <boxGeometry args={[0.40, 0.003, 0.018]} />
          <meshStandardMaterial color="#444" roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}
