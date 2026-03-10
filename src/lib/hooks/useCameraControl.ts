"use client";

import { useEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";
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
    position: [0, 1, 5],
    lookAt: [0, 0.8, 0],
  },
  projectDetail: {
    position: [0, 0.8, 3],
    lookAt: [0, 0.8, 0],
  },
  liveDemo: {
    position: [0, 0.8, 2],
    lookAt: [0, 0.8, 0],
  },
  about: {
    position: [2, 1.5, 5],
    lookAt: [0, 0.8, 0],
  },
};

const TRANSITION_DURATION = 1.2;

/** 화면 전환에 따라 카메라 위치를 GSAP으로 부드럽게 이동시키는 훅 */
export function useCameraControl() {
  const { camera } = useThree();
  const currentScreen = useScreenStore((s) => s.currentScreen);
  const setTransitioning = useScreenStore((s) => s.setTransitioning);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const preset = CAMERA_PRESETS[currentScreen];

    if (isFirstRender.current) {
      camera.position.set(...preset.position);
      camera.lookAt(...preset.lookAt);
      isFirstRender.current = false;
      return;
    }

    gsap.to(camera.position, {
      x: preset.position[0],
      y: preset.position[1],
      z: preset.position[2],
      duration: TRANSITION_DURATION,
      ease: "power2.inOut",
      onUpdate: () => {
        camera.lookAt(...preset.lookAt);
      },
      onComplete: () => {
        setTransitioning(false);
      },
    });
  }, [currentScreen, camera, setTransitioning]);
}

export { CAMERA_PRESETS };
