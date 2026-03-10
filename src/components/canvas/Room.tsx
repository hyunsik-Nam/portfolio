"use client";

import { DoubleSide } from "three";

/** 아이소메트릭 3D 방 — 바닥 + 뒷벽 + 옆벽 (3면 개방형) */

interface RoomProps {
  size?: [number, number, number];
  wallColor?: string;
  floorColor?: string;
}

const DEFAULTS = {
  size: [8, 6, 8] as [number, number, number],
  wallColor: "#e8e0d4",
  floorColor: "#3a2e20",
  sideWallColor: "#ddd5c8",
};

export default function Room({
  size = DEFAULTS.size,
  wallColor = DEFAULTS.wallColor,
  floorColor = DEFAULTS.floorColor,
}: RoomProps) {
  const [width, height, depth] = size;

  return (
    <group>
      {/* 바닥 */}
      <mesh
        position={[0, 0, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial color={floorColor} side={DoubleSide} />
      </mesh>

      {/* 뒷벽 */}
      <mesh
        position={[0, height / 2, -depth / 2]}
        castShadow
        receiveShadow
      >
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial color={wallColor} side={DoubleSide} />
      </mesh>

      {/* 왼쪽 옆벽 */}
      <mesh
        position={[-width / 2, height / 2, 0]}
        rotation={[0, Math.PI / 2, 0]}
        castShadow
        receiveShadow
      >
        <planeGeometry args={[depth, height]} />
        <meshStandardMaterial color={DEFAULTS.sideWallColor} side={DoubleSide} />
      </mesh>
    </group>
  );
}
