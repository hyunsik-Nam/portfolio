# Quick Reference — R3F 3D Portfolio

## 파일 위치 빠른 참조

| 수정 대상 | 파일 |
|-----------|------|
| 카메라 위치/줌 | `src/components/canvas/CameraController.tsx` |
| 모니터 크기/위치 | `src/components/canvas/Monitor.tsx` |
| 화면 내부 UI | `src/components/screens/*.tsx` |
| 화면 전환 로직 | `src/store/useScreenStore.ts` |
| 조명 | `src/components/canvas/Lighting.tsx` |
| 방 구조 (벽/바닥) | `src/components/canvas/Room.tsx` |
| 가구 배치 | `src/components/canvas/IsometricRoom.tsx` |
| 소품 추가 | `src/components/canvas/decorations/` |
| 복귀 버튼 | `src/components/ui/BackToRoomButton.tsx` |
| 로딩 화면 | `src/components/ui/LoadingScreen.tsx` |

## 자주 조정하는 값

```typescript
// Monitor.tsx
const BEZEL_WIDTH = 1.6;       // 모니터 외곽 너비
const BEZEL_HEIGHT = 1.0;      // 모니터 외곽 높이
const SCREEN_WIDTH = 1.4;      // 화면 너비
const SCREEN_HEIGHT = 0.85;    // 화면 높이
const PX_PER_UNIT = 800;       // 해상도 (↑ 선명 / ↓ 가벼움)
distanceFactor={0.57}          // 화면 크기 (↑ 작아짐 / ↓ 커짐)

// CameraController.tsx
MONITOR_POS = { x, y, z };     // 모니터 월드 좌표
MONITOR_ZOOM_Z;                // 줌인 시 카메라 z 위치
TRANSITION_DURATION = 1;       // 전환 시간 (초)

// Lighting.tsx
ambientLight intensity         // 전체 밝기 (≥0.6 권장)

// Room.tsx
wallColor / floorColor          // 벽/바닥 색상
```

## 실수 방지 체크리스트

- [ ] OrbitControls를 Scene.tsx에 별도 선언하지 않았는가?
- [ ] camera.lookAt() 대신 controls.target을 사용했는가?
- [ ] Html을 isTransitioning 중 언마운트했는가?
- [ ] Html 내부 클릭은 DOM div로 처리했는가?
- [ ] useProgress를 사용하지 않았는가?
- [ ] "use client" 선언했는가?

## 참고 레포 → R3F 매핑 요약

```
CSS3DRenderer + CSS3DObject  →  Drei <Html transform>
NoBlending hole mesh         →  불필요
webgl.style.zIndex = -1      →  pointerEvents: "auto"
Raycaster.intersectObjects   →  <mesh onClick>
new OrbitControls(camera)    →  <OrbitControls ref={controlsRef}>
controls.enabled = false     →  controlsRef.current.enabled = false
gsap.to(controls.target)     →  gsap.to(controlsRef.current.target)
```
