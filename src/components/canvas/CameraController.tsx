"use client";

import { useRef, useEffect, useCallback } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import gsap from "gsap";
import { useScreenStore } from "@/store/useScreenStore";
import type { ViewMode, ScreenType } from "@/store/useScreenStore";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";

interface CameraPreset {
  position: [number, number, number];
  target: [number, number, number];
}

/** 모니터 중심 좌표 */
const MONITOR_POS = { x: 0, y: 1.5, z: -10 };
const MONITOR_ZOOM_Z = 0;
const CAMERA_Y_OFFSET = 0; // 카메라를 타겟보다 낮게 → 위를 올려다보는 각도 (음수: 위로, 양수: 아래로)

/** viewMode별 카메라 프리셋 */
const VIEW_MODE_PRESETS: Record<ViewMode, CameraPreset> = {
  room: {
    position: [8, 6, 8],
    target: [0, 1, 0],
  },
  monitor: {
    position: [MONITOR_POS.x, MONITOR_POS.y + CAMERA_Y_OFFSET, MONITOR_ZOOM_Z],
    target: [MONITOR_POS.x, MONITOR_POS.y, MONITOR_POS.z],
  },
};

/** 화면별 세부 카메라 프리셋 (monitor 모드 내) */
const SCREEN_PRESETS: Record<ScreenType, CameraPreset> = {
  home: VIEW_MODE_PRESETS.monitor,
  projectList: VIEW_MODE_PRESETS.monitor,
  projectDetail: VIEW_MODE_PRESETS.monitor,
  liveDemo: VIEW_MODE_PRESETS.monitor,
  about: VIEW_MODE_PRESETS.monitor,
};

const TRANSITION_DURATION = 1;

/**
 * 카메라 컨트롤러 — OrbitControls + GSAP 카메라 전환 통합
 * 참고: OrbitControls.target을 직접 GSAP로 애니메이트하여 충돌 방지
 */
export default function CameraController() {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const currentScreen = useScreenStore((s) => s.currentScreen);
  const viewMode = useScreenStore((s) => s.viewMode);
  const setTransitioning = useScreenStore((s) => s.setTransitioning);
  const isFirstRender = useRef(true);
  const tweenRefs = useRef<gsap.core.Tween[]>([]);

  const killTweens = useCallback(() => {
    tweenRefs.current.forEach((t) => t.kill());
    tweenRefs.current = [];
  }, []);

  const animateCamera = useCallback(
    (preset: CameraPreset) => {
      const controls = controlsRef.current;
      if (!controls) return;

      killTweens();
      setTransitioning(true);

      // OrbitControls 비활성화 (GSAP가 카메라를 제어)
      controls.enabled = false;

      // camera.position 애니메이트
      const t1 = gsap.to(camera.position, {
        x: preset.position[0],
        y: preset.position[1],
        z: preset.position[2],
        duration: TRANSITION_DURATION,
        ease: "power1.inOut",
      });

      // orbitControls.target 애니메이트
      const t2 = gsap.to(controls.target, {
        x: preset.target[0],
        y: preset.target[1],
        z: preset.target[2],
        duration: TRANSITION_DURATION,
        ease: "power1.inOut",
        onComplete: () => {
          setTransitioning(false);
          // room 모드로 돌아올 때만 OrbitControls 재활성화
          if (viewMode === "room") {
            controls.enabled = true;
          }
          tweenRefs.current = [];
        },
      });

      tweenRefs.current = [t1, t2];
    },
    [camera, killTweens, setTransitioning, viewMode],
  );

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;

    const preset =
      viewMode === "room"
        ? VIEW_MODE_PRESETS.room
        : (SCREEN_PRESETS[currentScreen] ?? VIEW_MODE_PRESETS.monitor);

    if (isFirstRender.current) {
      camera.position.set(...preset.position);
      controls.target.set(...preset.target);
      controls.update();
      isFirstRender.current = false;
      return;
    }

    animateCamera(preset);

    return () => {
      killTweens();
    };
  }, [currentScreen, viewMode, camera, animateCamera, killTweens]);

  // OrbitControls가 매 프레임 카메라를 업데이트하도록
  useFrame(() => {
    controlsRef.current?.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      target={[0, 1, 0]}
      enablePan={false}
      enableDamping
      dampingFactor={0.05}
      minDistance={8}
      maxDistance={14}
      minPolarAngle={0}
      maxPolarAngle={Math.PI / 2}
      minAzimuthAngle={0}
      maxAzimuthAngle={Math.PI / 2}
    />
  );
}
