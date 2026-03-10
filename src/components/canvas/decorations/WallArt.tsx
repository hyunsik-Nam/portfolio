"use client";

import { DoubleSide } from "three";

/** 벽에 걸린 액자 — 우드 프레임 */

interface WallArtProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  size?: [number, number];
  color?: string;
}

export default function WallArt({
  position = [0, 2, 0],
  rotation = [0, 0, 0],
  size = [0.6, 0.8],
  color = "#504538",
}: WallArtProps) {
  return (
    <group position={position} rotation={rotation}>
      {/* 우드 프레임 */}
      <mesh castShadow>
        <boxGeometry args={[size[0] + 0.06, size[1] + 0.06, 0.03]} />
        <meshStandardMaterial color="#8b7355" roughness={0.5} />
      </mesh>

      {/* 캔버스 */}
      <mesh position={[0, 0, 0.016]}>
        <planeGeometry args={size} />
        <meshStandardMaterial color={color} roughness={0.4} side={DoubleSide} />
      </mesh>

      {/* 추상 도형 1 */}
      <mesh position={[-0.1, 0.05, 0.018]}>
        <circleGeometry args={[size[0] * 0.2, 24]} />
        <meshStandardMaterial color="#b9893b" roughness={0.5} side={DoubleSide} />
      </mesh>

      {/* 추상 도형 2 */}
      <mesh position={[0.12, -0.1, 0.018]}>
        <circleGeometry args={[size[0] * 0.12, 3]} />
        <meshStandardMaterial color="#d4c4b0" roughness={0.5} side={DoubleSide} />
      </mesh>
    </group>
  );
}
