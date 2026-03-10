"use client";

/** 벽에 거는 미니멀 원형 시계 */

interface WallClockProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
}

export default function WallClock({ position = [0, 0, 0], rotation = [0, 0, 0] }: WallClockProps) {
  return (
    <group position={position} rotation={rotation}>
      {/* 시계 테두리 */}
      <mesh castShadow>
        <cylinderGeometry args={[0.28, 0.28, 0.03, 32]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* 시계 면 */}
      <mesh position={[0, 0, 0.016]}>
        <circleGeometry args={[0.25, 32]} />
        <meshStandardMaterial color="#faf8f5" roughness={0.4} />
      </mesh>
      {/* 시침 */}
      <mesh position={[0, 0.05, 0.018]} rotation={[0, 0, 0.3]}>
        <boxGeometry args={[0.012, 0.14, 0.004]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      {/* 분침 */}
      <mesh position={[0.06, -0.02, 0.019]} rotation={[0, 0, -0.8]}>
        <boxGeometry args={[0.008, 0.19, 0.003]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      {/* 중심점 */}
      <mesh position={[0, 0, 0.02]}>
        <sphereGeometry args={[0.012, 12, 12]} />
        <meshStandardMaterial color="#c4956a" metalness={0.7} />
      </mesh>
      {/* 12시/3시/6시/9시 눈금 */}
      {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, i) => (
        <mesh
          key={i}
          position={[
            Math.sin(angle) * 0.21,
            Math.cos(angle) * 0.21,
            0.017,
          ]}
          rotation={[0, 0, -angle]}
        >
          <boxGeometry args={[0.008, 0.03, 0.003]} />
          <meshStandardMaterial color="#2a2a2a" />
        </mesh>
      ))}
    </group>
  );
}
