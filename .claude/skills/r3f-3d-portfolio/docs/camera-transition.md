# Camera Transition

## 참고 레포 패턴 (vanilla Three.js)

```javascript
// ContentsController.js — 카메라 전환 핵심 로직
toContent(content) {
  controls.enabled = false;                    // 1. OrbitControls 비활성화
  gsap.to(camera.position, {                   // 2. 카메라 위치 이동
    ...content.cameraPosition,
    duration: 1, ease: "power1.inOut",
    onComplete: () => {
      webgl.style.zIndex = -1;                 // 3. HTML 인터랙션 활성화
    }
  });
  gsap.to(controls.target, {                   // 4. 시선 방향 이동
    ...content.controlsTarget,
    duration: 1, ease: "power1.inOut",
  });
}

returnToOrbit() {
  gsap.to(camera.position, {
    ...orbitPositions,
    duration: 1, ease: "power1.inOut",
    onComplete: () => {
      controls.enabled = true;                 // OrbitControls 재활성화
      webgl.style.zIndex = 0;                  // HTML 인터랙션 차단
    }
  });
  gsap.to(controls.target, { x: 0, y: 150, z: 0, duration: 1 });
}
```

## R3F 변환 패턴 (CameraController.tsx)

### 구조
OrbitControls와 GSAP 카메라 전환을 **하나의 컴포넌트**에서 관리한다.
절대 OrbitControls를 별도 선언하지 않는다.

```typescript
export default function CameraController() {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);

  // GSAP 애니메이션
  const animateCamera = useCallback((preset: CameraPreset) => {
    const controls = controlsRef.current;
    if (!controls) return;

    controls.enabled = false;  // ★ 핵심: OrbitControls 비활성화

    gsap.to(camera.position, {
      x: preset.position[0], y: preset.position[1], z: preset.position[2],
      duration: 1, ease: "power1.inOut",
    });

    gsap.to(controls.target, {  // ★ 핵심: camera.lookAt() 아닌 controls.target
      x: preset.target[0], y: preset.target[1], z: preset.target[2],
      duration: 1, ease: "power1.inOut",
      onComplete: () => {
        setTransitioning(false);
        if (viewMode === "room") controls.enabled = true;
      },
    });
  }, [camera, viewMode]);

  // 매 프레임 controls.update() 호출 (damping 포함)
  useFrame(() => { controlsRef.current?.update(); });

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      enableDamping
      dampingFactor={0.05}
      minDistance={8}
      maxDistance={18}
      minPolarAngle={Math.PI / 6}
      maxPolarAngle={Math.PI / 3}
    />
  );
}
```

## 카메라 프리셋 정의

```typescript
interface CameraPreset {
  position: [number, number, number];  // 카메라 위치
  target: [number, number, number];    // 카메라가 바라보는 점
}

// 모니터 좌표 기반으로 프리셋 계산
const MONITOR_POS = { x: 0, y: 1.28, z: -2.5 };

const VIEW_MODE_PRESETS = {
  room: {
    position: [8, 6, 8],       // 아이소메트릭 시점
    target: [0, 1, 0],         // 방 중앙
  },
  monitor: {
    position: [MONITOR_POS.x, MONITOR_POS.y, MONITOR_ZOOM_Z],
    target: [MONITOR_POS.x, MONITOR_POS.y, MONITOR_POS.z],
  },
};
```

## 절대 하지 말 것

1. **camera.lookAt() 사용 금지** — OrbitControls가 매 프레임 덮어씀
2. **OrbitControls를 Scene에 별도 선언 금지** — CameraController와 충돌
3. **Particles/CameraController 동시 사용 주의** — 카메라 제어권 충돌
4. **useProgress 기반 로딩 금지** — 외부 에셋 없으면 0%에서 멈춤

## 전환 흐름

```
[Room View] → 모니터 클릭 → setViewMode("monitor")
  → useEffect 감지 → animateCamera(monitorPreset)
    → controls.enabled = false
    → GSAP: camera.position + controls.target 동시 이동
    → onComplete: setTransitioning(false)
  → Html 렌더링 (isTransitioning === false)
  → pointerEvents: "auto" (모니터 내부 조작 가능)

[Monitor View] → "Back to Room" 클릭 → setViewMode("room")
  → animateCamera(roomPreset)
    → GSAP: 아이소메트릭 위치로 복귀
    → onComplete: controls.enabled = true
```
