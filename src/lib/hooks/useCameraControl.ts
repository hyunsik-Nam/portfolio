"use client";

import { useEffect, useRef, useCallback } from "react";
import { useThree } from "@react-three/fiber";
import { Vector3 } from "three";
import gsap from "gsap";
import { useScreenStore } from "@/store/useScreenStore";
import type { ScreenType } from "@/store/useScreenStore";

interface CameraPreset {
  position: [number, number, number];
  lookAt: [number, number, number];
}

const CAMERA_PRESETS: Record<ScreenType, CameraPreset> = {
  home: {
    position: [0, 2, 8],
    lookAt: [0, 0.8, 0],
  },
  projectList: {
    position: [0, 1.2, 4],
    lookAt: [0, 0.8, 0],
  },
  projectDetail: {
    position: [0, 1, 3],
    lookAt: [0, 0.8, 0],
  },
  liveDemo: {
    position: [0, 1, 2.5],
    lookAt: [0, 0.8, 0],
  },
  about: {
    position: [1.5, 1.5, 5],
    lookAt: [0, 0.8, 0],
  },
};

const TRANSITION_DURATION = 1.2;

/**
 * 화면 전환에 따라 카메라 위치를 GSAP Timeline으로 부드럽게 이동시키는 훅
 * lookAt도 Vector3 보간으로 부드럽게 전환한다
 */
export function useCameraControl() {
  const { camera } = useThree();
  const currentScreen = useScreenStore((s) => s.currentScreen);
  const setTransitioning = useScreenStore((s) => s.setTransitioning);
  const isFirstRender = useRef(true);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const lookAtTarget = useRef(new Vector3(0, 0.8, 0));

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
    const preset = CAMERA_PRESETS[currentScreen];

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
  }, [currentScreen, camera, animateCamera]);
}

export { CAMERA_PRESETS };
