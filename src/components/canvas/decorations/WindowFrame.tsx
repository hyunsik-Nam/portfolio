"use client";

import { DoubleSide } from "three";

/** 벽에 걸린 창문 프레임 — 외부 빛이 들어오는 느낌 연출 */

interface WindowFrameProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
}

export default function WindowFrame({
  position = [0, 2.5, 0],
  rotation = [0, 0, 0],
}: WindowFrameProps) {
  const frameColor = "#d4c5a9";
  const glassColor = "#88aacc";

  return (
    <group position={position} rotation={rotation}>
      {/* 창틀 */}
      <mesh castShadow>
        <boxGeometry args={[1.2, 1.4, 0.06]} />
        <meshStandardMaterial color={frameColor} roughness={0.5} />
      </mesh>

      {/* 유리 (반투명) */}
      <mesh position={[0, 0, 0.01]}>
        <planeGeometry args={[1.0, 1.2]} />
        <meshStandardMaterial
          color={glassColor}
          transparent
          opacity={0.3}
          side={DoubleSide}
          emissive={glassColor}
          emissiveIntensity={0.15}
        />
      </mesh>

      {/* 창 가로대 */}
      <mesh position={[0, 0, 0.035]}>
        <boxGeometry args={[1.0, 0.03, 0.03]} />
        <meshStandardMaterial color={frameColor} />
      </mesh>

      {/* 창 세로대 */}
      <mesh position={[0, 0, 0.035]}>
        <boxGeometry args={[0.03, 1.2, 0.03]} />
        <meshStandardMaterial color={frameColor} />
      </mesh>
    </group>
  );
}
