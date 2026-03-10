"use client";

/**
 * 책상 + 의자 3D 컴포넌트
 * 우드톤 책상과 다크 브라운 의자
 */

interface DeskProps {
  position?: [number, number, number];
}

export default function Desk({ position = [0, 0, 0] }: DeskProps) {
  const deskColor = "#8b7355";
  const legColor = "#504538";
  const chairColor = "#504538";
  const cushionColor = "#6b5d4f";

  return (
    <group position={position}>
      {/* 책상 상판 */}
      <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.4, 0.06, 1.0]} />
        <meshStandardMaterial color={deskColor} roughness={0.5} />
      </mesh>

      {/* 책상 다리 — 왼쪽 앞 */}
      <mesh position={[-1.1, 0.375, 0.42]} castShadow>
        <boxGeometry args={[0.06, 0.75, 0.06]} />
        <meshStandardMaterial color={legColor} metalness={0.3} roughness={0.6} />
      </mesh>
      {/* 책상 다리 — 오른쪽 앞 */}
      <mesh position={[1.1, 0.375, 0.42]} castShadow>
        <boxGeometry args={[0.06, 0.75, 0.06]} />
        <meshStandardMaterial color={legColor} metalness={0.3} roughness={0.6} />
      </mesh>
      {/* 책상 다리 — 왼쪽 뒤 */}
      <mesh position={[-1.1, 0.375, -0.42]} castShadow>
        <boxGeometry args={[0.06, 0.75, 0.06]} />
        <meshStandardMaterial color={legColor} metalness={0.3} roughness={0.6} />
      </mesh>
      {/* 책상 다리 — 오른쪽 뒤 */}
      <mesh position={[1.1, 0.375, -0.42]} castShadow>
        <boxGeometry args={[0.06, 0.75, 0.06]} />
        <meshStandardMaterial color={legColor} metalness={0.3} roughness={0.6} />
      </mesh>

      {/* 의자 */}
      <group position={[0, 0, 1.2]}>
        {/* 좌석 */}
        <mesh position={[0, 0.45, 0]} castShadow>
          <boxGeometry args={[0.5, 0.06, 0.5]} />
          <meshStandardMaterial color={cushionColor} roughness={0.7} />
        </mesh>
        {/* 등받이 */}
        <mesh position={[0, 0.72, -0.22]} castShadow>
          <boxGeometry args={[0.5, 0.5, 0.06]} />
          <meshStandardMaterial color={cushionColor} roughness={0.7} />
        </mesh>
        {/* 의자 기둥 */}
        <mesh position={[0, 0.225, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 0.45, 8]} />
          <meshStandardMaterial color={chairColor} metalness={0.5} roughness={0.4} />
        </mesh>
        {/* 의자 바닥 받침 */}
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.25, 0.25, 0.04, 8]} />
          <meshStandardMaterial color={chairColor} metalness={0.5} roughness={0.4} />
        </mesh>
      </group>
    </group>
  );
}
