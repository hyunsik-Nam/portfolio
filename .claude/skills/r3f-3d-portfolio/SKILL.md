---
name: r3f-3d-portfolio
description: React Three Fiber + Drei 기반 3D 포트폴리오 개발 스킬. 아이소메트릭 3D 방 안의 모니터에 HTML 포트폴리오를 렌더링하고, 클릭 시 GSAP 카메라 전환으로 줌인/아웃하는 패턴. 참고: github.com/zeriong/resume-threejs (vanilla Three.js)를 R3F로 변환한 구조. 3D 씬 구성, 카메라 전환, HTML 오버레이, 인터랙션, 방 꾸미기 관련 작업에 사용한다.
---

# R3F 3D Portfolio Skill

## 아키텍처 개요

참고 레포(zeriong/resume-threejs)는 vanilla Three.js + CSS3DRenderer를 사용하지만,
이 프로젝트는 **React Three Fiber + Drei**로 동일한 패턴을 구현한다.

### 핵심 매핑 (참고 레포 → 이 프로젝트)

| 참고 레포 (vanilla) | 이 프로젝트 (R3F + Drei) |
|---------------------|--------------------------|
| `new THREE.Scene()` + `WebGLRenderer` | `<Canvas>` |
| `CSS3DRenderer` + `CSS3DObject` | Drei `<Html transform>` |
| `OrbitControls` (직접 생성) | Drei `<OrbitControls ref>` |
| GSAP → `camera.position` + `controls.target` | 동일 (useThree에서 camera 접근) |
| `NoBlending` 투명 mesh (hole) | 불필요 (Html이 자동 처리) |
| `#webgl` z-index 토글 | Html의 `pointerEvents` 토글 |
| Raycaster → mesh 이름 매칭 | R3F `onClick` / `onPointerEnter` |
| Singleton `Application` / `World` | Zustand store (`useScreenStore`) |

## 디렉토리 구조

```
src/
  components/
    canvas/                    # 3D 씬 컴포넌트
      Scene.tsx                # Canvas 래퍼 (진입점)
      CameraController.tsx     # OrbitControls + GSAP 카메라 전환
      IsometricRoom.tsx        # 방 레이아웃 (가구 배치)
      Room.tsx                 # 벽 + 바닥
      Monitor.tsx              # 3D 모니터 + Html 오버레이
      Desk.tsx                 # 책상 + 의자
      Bookshelf.tsx            # 책꽂이
      Lighting.tsx             # 조명 시스템
      decorations/             # 소품 (Sofa, Rug, Plant, WallArt 등)
    screens/                   # 모니터 내부 화면 (React 컴포넌트)
      ScreenManager.tsx        # 화면 라우터 (AnimatePresence)
      HomeScreen.tsx           # 메인 메뉴
      ProjectListScreen.tsx    # 프로젝트 목록
      ProjectDetailScreen.tsx  # 프로젝트 상세
      AboutScreen.tsx          # 소개
      LiveDemoScreen.tsx       # 라이브 데모
    ui/
      BackToRoomButton.tsx     # 방 복귀 버튼
      LoadingScreen.tsx        # 로딩 화면
  store/
    useScreenStore.ts          # 화면 상태 (viewMode, currentScreen)
  lib/hooks/
    useCameraControl.ts        # (레거시) 카메라 훅
```

## Skill Contents

### Documentation
- `docs/scene-setup.md` — Canvas, 카메라, OrbitControls 설정
- `docs/camera-transition.md` — GSAP 카메라 전환 + OrbitControls 통합 패턴
- `docs/html-overlay.md` — Drei Html로 3D 모니터 안에 React 렌더링
- `docs/room-decoration.md` — 3D 가구/소품 배치 패턴
- `docs/interaction.md` — 클릭/호버 인터랙션 + 화면 네비게이션
- `REFERENCE.md` — 빠른 참조 치트시트

## 핵심 원칙

### 1. 카메라 전환은 반드시 OrbitControls.target을 GSAP로 직접 애니메이트
```typescript
// ❌ 잘못된 방법 — OrbitControls가 매 프레임 덮어씀
gsap.to(lookAtTarget, { ... });
camera.lookAt(lookAtTarget); // OrbitControls.update()에 의해 무시됨

// ✅ 올바른 방법 — controls.target을 직접 조작
controls.enabled = false;
gsap.to(camera.position, { ...targetPos });
gsap.to(controls.target, { ...targetLookAt, onComplete: () => {
  controls.enabled = true; // room 모드에서만
}});
```

### 2. Html 인터랙션은 DOM 레이어에서 처리
```typescript
// ❌ Html의 R3F onClick — DOM 이벤트가 전달 안 됨
<Html onClick={handler}>...</Html>

// ✅ 내부 DOM div에 onClick
<Html>
  <div onClick={handler}>...</div>
</Html>
```

### 3. 카메라 전환 중 Html 언마운트
```typescript
// CSS 3D 투영이 중간 프레임에서 틀어져서 화면이 튀어나감
{!isTransitioning && <Html transform>...</Html>}
```

## When to Use This Skill

- 3D 씬 구성, 카메라 설정, 조명 변경
- 모니터/화면 HTML 오버레이 작업
- 카메라 줌인/줌아웃 전환 로직
- 3D 방 꾸미기 (가구, 소품 추가/수정)
- 클릭/호버 인터랙션 추가
- 화면 네비게이션 로직 수정
