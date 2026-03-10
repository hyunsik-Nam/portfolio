"use client";

import { useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { Html } from "@react-three/drei";
import ScreenManager from "@/components/screens/ScreenManager";
import { useScreenStore } from "@/store/useScreenStore";

const BEZEL_WIDTH = 1.6;
const BEZEL_HEIGHT = 1.0;
const BEZEL_DEPTH = 0.08;
const SCREEN_WIDTH = 1.4;
const SCREEN_HEIGHT = 0.85;
const PX_PER_UNIT = 800;

/**
 * 3D 모니터 모델 — 책상 위에 배치
 * 클릭 시 카메라가 모니터 정면으로 줌인
 */
export default function Monitor() {
  const groupRef = useRef<THREE.Group>(null);
  const [isHovered, setIsHovered] = useState(false);
  const viewMode = useScreenStore((s) => s.viewMode);
  const setViewMode = useScreenStore((s) => s.setViewMode);
  const setTransitioning = useScreenStore((s) => s.setTransitioning);
  const isTransitioning = useScreenStore((s) => s.isTransitioning);

  const glowOpacity = isHovered && viewMode === "room" ? 0.35 : 0.15;
  const glowColor = isHovered && viewMode === "room" ? "#818cf8" : "#6366f1";

  const handleClick = useCallback(() => {
    if (viewMode === "room" && !isTransitioning) {
      setTransitioning(true);
      setViewMode("monitor");
    }
  }, [viewMode, isTransitioning, setViewMode, setTransitioning]);

  return (
    <group
      ref={groupRef}
      position={[0, 1.58, -3.3]}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      {/* 베젤 */}
      <mesh castShadow>
        <boxGeometry args={[BEZEL_WIDTH, BEZEL_HEIGHT, BEZEL_DEPTH]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* 화면 영역 (어두운 배경) */}
      <mesh position={[0, 0, BEZEL_DEPTH / 2 + 0.001]}>
        <planeGeometry args={[SCREEN_WIDTH, SCREEN_HEIGHT]} />
        <meshBasicMaterial color="#0a0a0f" />
      </mesh>

      {/* Drei Html — 고해상도 React 화면 오버레이 */}
      <Html
        transform
        distanceFactor={0.51}
        position={[0, 0, BEZEL_DEPTH / 2 + 0.01]}
        style={{
          width: `${SCREEN_WIDTH * PX_PER_UNIT}px`,
          height: `${SCREEN_HEIGHT * PX_PER_UNIT}px`,
          overflow: "hidden",
          pointerEvents: isTransitioning ? "none" : "auto",
          visibility: isTransitioning ? "hidden" : "visible",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            transform: "scale(1.03)",
            transformOrigin: "center center",
            position: "relative",
          }}
        >
          {viewMode === "room" && !isTransitioning && (
            <div
              onClick={handleClick}
              style={{
                position: "absolute",
                inset: 0,
                zIndex: 10,
                cursor: "pointer",
              }}
            />
          )}
          <ScreenManager />
        </div>
      </Html>

      {/* 화면 가장자리 네온 글로우 */}
      <mesh position={[0, 0, BEZEL_DEPTH / 2 + 0.002]}>
        <planeGeometry args={[SCREEN_WIDTH + 0.03, SCREEN_HEIGHT + 0.03]} />
        <meshBasicMaterial
          color={glowColor}
          transparent
          opacity={glowOpacity}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* 스탠드 기둥 */}
      <mesh position={[0, -BEZEL_HEIGHT / 2 - 0.15, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.3, 12]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* 스탠드 베이스 */}
      <mesh position={[0, -BEZEL_HEIGHT / 2 - 0.3, 0]} castShadow>
        <boxGeometry args={[0.5, 0.02, 0.25]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
}

export { SCREEN_WIDTH, SCREEN_HEIGHT, BEZEL_DEPTH };
