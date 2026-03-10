"use client";

import { useRef } from "react";
import * as THREE from "three";
import { Html } from "@react-three/drei";
import ScreenManager from "@/components/screens/ScreenManager";

const BEZEL_WIDTH = 4.2;
const BEZEL_HEIGHT = 2.6;
const BEZEL_DEPTH = 0.15;
const SCREEN_WIDTH = 3.8;
const SCREEN_HEIGHT = 2.2;

/** 3D 모니터 모델 — 베젤, 화면 영역, 스탠드, Html 화면 렌더링으로 구성 */
export default function Monitor() {
  const groupRef = useRef<THREE.Group>(null);

  return (
    <group ref={groupRef} position={[0, 0.8, 0]}>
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

      {/* 화면 가장자리 네온 글로우 */}
      <mesh position={[0, 0, BEZEL_DEPTH / 2 + 0.002]}>
        <planeGeometry args={[SCREEN_WIDTH + 0.05, SCREEN_HEIGHT + 0.05]} />
        <meshBasicMaterial
          color="#6366f1"
          transparent
          opacity={0.15}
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
