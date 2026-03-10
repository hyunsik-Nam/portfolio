"use client";

import { useRef, useState } from "react";
import * as THREE from "three";
import { Html } from "@react-three/drei";
import ScreenManager from "@/components/screens/ScreenManager";

const BEZEL_WIDTH = 4.2;
const BEZEL_HEIGHT = 2.6;
const BEZEL_DEPTH = 0.15;
const SCREEN_WIDTH = 3.8;
const SCREEN_HEIGHT = 2.2;

/**
 * 3D 모니터 모델 — 책상 위 배치 기준으로 리팩터링
 * 호버 시 네온 글로우 강도 변화 효과 포함
 */
export default function Monitor() {
  const groupRef = useRef<THREE.Group>(null);
  const [isHovered, setIsHovered] = useState(false);

  const glowOpacity = isHovered ? 0.35 : 0.15;
  const glowColor = isHovered ? "#818cf8" : "#6366f1";

  return (
    <group
      ref={groupRef}
      position={[0, 0.8, 0]}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
    >
      {/* 베젤 */}
      <mesh castShadow>
        <boxGeometry args={[BEZEL_WIDTH, BEZEL_HEIGHT, BEZEL_DEPTH]} />
        <meshStandardMaterial
          color="#1a1a2e"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* 화면 영역 (HTML 컨텐츠 매핑용) */}
      <mesh position={[0, 0, BEZEL_DEPTH / 2 + 0.001]}>
        <planeGeometry args={[SCREEN_WIDTH, SCREEN_HEIGHT]} />
        <meshBasicMaterial color="#0a0a0f" />
      </mesh>

      {/* Drei Html — 모니터 화면 위에 React 컴포넌트 렌더링 */}
      <Html
        transform
        distanceFactor={2.2}
        position={[0, 0, BEZEL_DEPTH / 2 + 0.01]}
        style={{
          width: `${SCREEN_WIDTH * 170}px`,
          height: `${SCREEN_HEIGHT * 170}px`,
          overflow: "hidden",
        }}
      >
        <ScreenManager />
      </Html>

      {/* 화면 가장자리 네온 글로우 — 호버 시 강도 증가 */}
      <mesh position={[0, 0, BEZEL_DEPTH / 2 + 0.002]}>
        <planeGeometry args={[SCREEN_WIDTH + 0.05, SCREEN_HEIGHT + 0.05]} />
        <meshBasicMaterial
          color={glowColor}
          transparent
          opacity={glowOpacity}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* 스탠드 기둥 */}
      <mesh position={[0, -BEZEL_HEIGHT / 2 - 0.4, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.8, 16]} />
        <meshStandardMaterial
          color="#1a1a2e"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* 스탠드 베이스 */}
      <mesh position={[0, -BEZEL_HEIGHT / 2 - 0.8, 0]} castShadow>
        <boxGeometry args={[1.2, 0.05, 0.6]} />
        <meshStandardMaterial
          color="#1a1a2e"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
    </group>
  );
}

export { SCREEN_WIDTH, SCREEN_HEIGHT, BEZEL_DEPTH };
