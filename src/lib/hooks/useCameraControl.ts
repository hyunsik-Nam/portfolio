"use client";

import { useEffect, useRef, useCallback } from "react";
import { useThree } from "@react-three/fiber";
import { Vector3 } from "three";
import gsap from "gsap";
import { useScreenStore } from "@/store/useScreenStore";
import type { ScreenType, ViewMode } from "@/store/useScreenStore";

interface CameraPreset {
  position: [number, number, number];
  lookAt: [number, number, number];
}

/** viewMode별 기본 카메라 프리셋 */
const VIEW_MODE_PRESETS: Record<ViewMode, CameraPreset> = {
  room: {
    position: [8, 6, 8],
    lookAt: [0, 1, 0],
  },
  monitor: {
    position: [0, 1.3, -0.8],
    lookAt: [0, 1.28, -2.5],
  },
};

/** 모니터 뷰 내 화면별 세부 카메라 프리셋 */
const SCREEN_PRESETS: Record<ScreenType, CameraPreset> = {
  home: {
    position: [0, 1.3, -0.8],
    lookAt: [0, 1.28, -2.5],
  },
  projectList: {
    position: [0, 1.3, -0.8],
    lookAt: [0, 1.28, -2.5],
  },
  projectDetail: {
    position: [0, 1.3, -1.0],
    lookAt: [0, 1.28, -2.5],
  },
  liveDemo: {
    position: [0, 1.3, -1.2],
    lookAt: [0, 1.28, -2.5],
  },
  about: {
    position: [0.5, 1.4, -0.6],
    lookAt: [0, 1.28, -2.5],
  },
};

const TRANSITION_DURATION = 1.2;

/**
 * viewMode + currentScreen에 따라 카메라를 GSAP Timeline으로 이동시키는 훅
 * room 모드: 아이소메트릭 전체 뷰, monitor 모드: 화면별 줌인 뷰
 */
export function useCameraControl() {
  const { camera } = useThree();
  const currentScreen = useScreenStore((s) => s.currentScreen);
  const viewMode = useScreenStore((s) => s.viewMode);
  const setTransitioning = useScreenStore((s) => s.setTransitioning);
  const isFirstRender = useRef(true);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const lookAtTarget = useRef(new Vector3(0, 1, 0));

  const animateCamera = useCallback(
    (preset: CameraPreset) => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }

      setTransitioning(true);

      const targetLookAt = { x: preset.lookAt[0], y: preset.lookAt[1], z: preset.lookAt[2] };

      const tl = gsap.timeline({
        onUpdate: () => {
          camera.lookAt(lookAtTarget.current);
        },
        onComplete: () => {
          setTransitioning(false);
          timelineRef.current = null;
        },
      });

      tl.to(
        camera.position,
        {
          x: preset.position[0],
          y: preset.position[1],
          z: preset.position[2],
          duration: TRANSITION_DURATION,
          ease: "power2.inOut",
        },
        0
      );

      tl.to(
        lookAtTarget.current,
        {
          x: targetLookAt.x,
          y: targetLookAt.y,
          z: targetLookAt.z,
          duration: TRANSITION_DURATION,
          ease: "power2.inOut",
        },
        0
      );

      timelineRef.current = tl;
    },
    [camera, setTransitioning]
  );

  useEffect(() => {
    const preset = viewMode === "room"
      ? VIEW_MODE_PRESETS.room
      : (SCREEN_PRESETS[currentScreen] ?? VIEW_MODE_PRESETS.monitor);

    if (isFirstRender.current) {
      camera.position.set(...preset.position);
      lookAtTarget.current.set(...preset.lookAt);
      camera.lookAt(lookAtTarget.current);
      isFirstRender.current = false;
      return;
    }

    animateCamera(preset);

    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
        timelineRef.current = null;
      }
    };
  }, [currentScreen, viewMode, camera, animateCamera]);
}

export { VIEW_MODE_PRESETS, SCREEN_PRESETS };
