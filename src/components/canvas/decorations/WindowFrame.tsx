"use client";

import { DoubleSide, BackSide } from "three";

/** 벽에 걸린 창문 프레임 — 하늘빛 유리 + 외부 빛 연출 */

interface WindowFrameProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
}

export default function WindowFrame({
  position = [0, 2.5, 0],
  rotation = [0, 0, 0],
}: WindowFrameProps) {
  const frameColor = "#5f3900";
  const glassColor = "#e8d8a0";
  const skyColor = "#f5e6b8";

  return (
    <group position={position} rotation={rotation}>
      {/* 창틀 외곽 */}
      <mesh castShadow>
        <boxGeometry args={[1.2, 1.4, 0.08]} />
        <meshStandardMaterial color={frameColor} roughness={0.5} />
      </mesh>

      {/* 창 안쪽 벽 파임 (어두운 배경) — 깊이감 */}
      <mesh position={[0, 0, 0.02]}>
        <boxGeometry args={[1.0, 1.2, 0.06]} />
        <meshStandardMaterial
          color={skyColor}
          side={BackSide}
          roughness={0.3}
        />
      </mesh>

      {/* 하늘 배경 (발광면) */}
      <mesh position={[0, 0, -0.01]}>
        <planeGeometry args={[1.0, 1.2]} />
        <meshBasicMaterial color={skyColor} side={DoubleSide} />
      </mesh>

      {/* 유리 (반투명 + 반사) */}
      <mesh position={[0, 0, 0.045]}>
        <planeGeometry args={[1.0, 1.2]} />
        <meshStandardMaterial
          color={glassColor}
          transparent
          opacity={0.25}
          side={DoubleSide}
          metalness={0.3}
          roughness={0.05}
          emissive={glassColor}
          emissiveIntensity={0.1}
        />
      </mesh>

      {/* 창 가로대 */}
      <mesh position={[0, 0, 0.05]}>
        <boxGeometry args={[1.0, 0.03, 0.02]} />
        <meshStandardMaterial color={frameColor} roughness={0.4} />
      </mesh>

      {/* 창 세로대 */}
      <mesh position={[0, 0, 0.05]}>
        <boxGeometry args={[0.03, 1.2, 0.02]} />
        <meshStandardMaterial color={frameColor} roughness={0.4} />
      </mesh>

      {/* 창문에서 들어오는 빛 */}
      <pointLight
        position={[0, 0, 0.15]}
        intensity={0.4}
        color="#ffe0a0"
        distance={4}
      />
    </group>
  );
}
