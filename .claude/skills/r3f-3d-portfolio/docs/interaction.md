# Interaction & Screen Navigation

## 참고 레포 패턴 (vanilla Three.js)

```javascript
// Raycaster.js — 클릭 감지
const raycaster = new THREE.Raycaster();
raycaster.setFromCamera(mouse, camera);
const intersects = raycaster.intersectObjects(clickableObjects);
if (intersects.length > 0) {
  const name = intersects[0].object.name;  // 'monitor', 'doll' 등
  contentsController.toContent(contents.find(c => c.name === name));
}

// ContentsController.js — 순차 네비게이션
contentList = ['aboutMe', 'projects', 'roadmap', 'skills', 'guestBook', 'poster'];
nextContent() { listCount++; toContent(contentList[listCount]); }
prevContent() { listCount--; toContent(contentList[listCount]); }
```

## R3F 변환 패턴

### 클릭 감지 — R3F 이벤트 시스템

R3F는 Raycaster를 자동 관리한다. mesh에 직접 이벤트 핸들러를 붙인다:

```typescript
// 3D 오브젝트 클릭 (R3F 이벤트)
<mesh onClick={handleClick} onPointerEnter={() => setHovered(true)}>
  <boxGeometry />
</mesh>

// Html 내부 클릭 (DOM 이벤트 — 별도 처리 필요)
<Html>
  <div onClick={handleDomClick}>클릭 영역</div>
</Html>
```

### 화면 네비게이션 — Zustand Store

```typescript
// useScreenStore.ts
export type ScreenType = "home" | "projectList" | "projectDetail" | "liveDemo" | "about";
export type ViewMode = "room" | "monitor";

interface ScreenStore {
  currentScreen: ScreenType;
  viewMode: ViewMode;
  isTransitioning: boolean;
  screenHistory: ScreenType[];
  navigateTo: (screen: ScreenType) => void;  // 앞으로 이동
  goBack: () => void;                         // 뒤로 이동
  setViewMode: (mode: ViewMode) => void;
  setTransitioning: (value: boolean) => void;
}
```

### 네비게이션 흐름

```
[Room View]
  └─ 모니터 화면 클릭 → setViewMode("monitor")
      └─ CameraController → GSAP 줌인
          └─ [Monitor View - Home Screen]
              ├─ "Projects" 클릭 → navigateTo("projectList")
              │   └─ ScreenManager가 ProjectListScreen 렌더
              │       └─ 프로젝트 클릭 → navigateTo("projectDetail", id)
              ├─ "About" 클릭 → navigateTo("about")
              └─ "Back to Room" 버튼 → setViewMode("room")
                  └─ CameraController → GSAP 줌아웃
```

### ScreenManager — 화면 전환 애니메이션

```typescript
// framer-motion AnimatePresence로 슬라이드 전환
<AnimatePresence mode="wait">
  <motion.div
    key={currentScreen}
    initial={{ x: "100%", opacity: 0 }}   // 오른쪽에서 등장
    animate={{ x: 0, opacity: 1 }}
    exit={{ x: "-100%", opacity: 0 }}      // 왼쪽으로 퇴장
    transition={{ duration: 0.4 }}
  >
    {renderScreen(currentScreen)}
  </motion.div>
</AnimatePresence>
```

### 호버 효과

```typescript
// Monitor.tsx — 네온 글로우 변화
const glowOpacity = isHovered && viewMode === "room" ? 0.35 : 0.15;
const glowColor = isHovered && viewMode === "room" ? "#818cf8" : "#6366f1";

<group
  onPointerEnter={() => setIsHovered(true)}
  onPointerLeave={() => setIsHovered(false)}
>
  {/* 글로우 mesh */}
  <mesh>
    <meshBasicMaterial color={glowColor} transparent opacity={glowOpacity} />
  </mesh>
</group>
```

## BackToRoomButton

모니터 뷰에서 방으로 복귀하는 UI 버튼 (Canvas 밖, DOM 레이어):

```typescript
// page.tsx에 배치
<main>
  <Scene />
  <BackToRoomButton />  {/* fixed position, z-index: 100 */}
</main>

// BackToRoomButton.tsx
export default function BackToRoomButton() {
  const viewMode = useScreenStore((s) => s.viewMode);
  if (viewMode !== "monitor") return null;
  return <button onClick={() => setViewMode("room")}>Back to Room</button>;
}
```

## 인터랙션 주의사항

1. **R3F 이벤트 vs DOM 이벤트 구분** — Html 내부는 DOM, mesh는 R3F
2. **isTransitioning 체크 필수** — 전환 중 클릭 무시
3. **viewMode 기반 pointerEvents 제어** — room에서는 클릭 레이어, monitor에서는 직접 조작
4. **e.stopPropagation()** — Html 내부 클릭이 3D mesh로 전파되지 않도록
