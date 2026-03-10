"use client";

import { useCameraControl } from "@/lib/hooks/useCameraControl";

/** 카메라 컨트롤러 — Canvas 내부에서 useCameraControl 훅을 실행한다 */
export default function CameraController() {
  useCameraControl();
  return null;
}
