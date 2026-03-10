"use client";

/** 소파 — 방 한쪽에 배치되는 2인용 소파 */

interface SofaProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
}

export default function Sofa({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}: SofaProps) {
  const fabricColor = "#3d4a6b";
  const frameColor = "#2a2a2a";

  return (
    <group position={position} rotation={rotation}>
      {/* 좌석 쿠션 */}
      <mesh position={[0, 0.3, 0]} castShadow>
        <boxGeometry args={[1.6, 0.25, 0.7]} />
        <meshStandardMaterial color={fabricColor} roughness={0.9} />
      </mesh>

      {/* 등받이 */}
      <mesh position={[0, 0.6, -0.3]} castShadow>
        <boxGeometry args={[1.6, 0.5, 0.15]} />
        <meshStandardMaterial color={fabricColor} roughness={0.9} />
      </mesh>

      {/* 왼쪽 팔걸이 */}
      <mesh position={[-0.75, 0.45, 0]} castShadow>
        <boxGeometry args={[0.12, 0.35, 0.7]} />
        <meshStandardMaterial color={fabricColor} roughness={0.9} />
      </mesh>

      {/* 오른쪽 팔걸이 */}
      <mesh position={[0.75, 0.45, 0]} castShadow>
        <boxGeometry args={[0.12, 0.35, 0.7]} />
        <meshStandardMaterial color={fabricColor} roughness={0.9} />
      </mesh>

      {/* 다리 */}
      {[[-0.65, -0.28], [0.65, -0.28], [-0.65, 0.28], [0.65, 0.28]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.08, z]}>
          <cylinderGeometry args={[0.03, 0.03, 0.16, 6]} />
          <meshStandardMaterial color={frameColor} metalness={0.3} />
        </mesh>
      ))}
    </group>
  );
}
