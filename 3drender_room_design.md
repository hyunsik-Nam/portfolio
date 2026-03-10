# 3D 아이소메트릭 방 포트폴리오 — 기획안

## 현재 상태 분석

현재 프로젝트는 **어두운 배경 + 허공에 떠 있는 3D 모니터 1개** 위에 HTML 화면을 렌더링하는 구조입니다.

| 구성요소 | 현재 상태 |
|---------|----------|
| 3D 씬 | 검은 배경 + 파티클 + 모니터 1개 |
| 모니터 화면 | `<Html>` 컴포넌트로 Home/Projects/About 등 렌더링 |
| 카메라 | 화면 전환 시 GSAP으로 줌인/줌아웃 |
| DB | SQLite + Prisma (Project, ProjectImage) |
| API | `/api/projects`, `/api/projects/[id]` |

## 목표

사용자가 공유한 이미지처럼 **아이소메트릭(Isometric) 3D 방**을 기본 화면으로 구성하고, 방 안의 **모니터를 클릭하면** 웹페이지(프로젝트 목록 등)가 열리는 인터랙티브 포트폴리오로 전환합니다.

---

## 전체 UX 플로우

```mermaid
flowchart TD
    A["🏠 아이소메트릭 3D 방<br/>(기본 화면)"] --> B{"클릭 가능한 오브젝트"}
    B --> C["🖥️ 모니터 클릭<br/>→ 프로젝트 목록 웹페이지 오버레이"]
    B --> D["📚 책꽂이 클릭<br/>→ About/Skills 화면"]
    B --> E["📱 폰/태블릿 클릭<br/>→ Contact 화면"]
    C --> F["프로젝트 카드 클릭<br/>→ 상세 페이지"]
    F --> G["Live Demo / GitHub 링크"]
    C --> A
    D --> A
    E --> A
```

---

## 핵심 변경 사항

### Phase 1: 3D 아이소메트릭 방 구성

현재 **모니터만 떠 있는 Scene**을 **가구가 배치된 아이소메트릭 방**으로 교체합니다.

#### 방 구성 요소 (3D 프리미티브로 모델링)

| 오브젝트 | 3D 구현 방식 | 인터랙션 |
|---------|------------|---------|
| **방 (벽/바닥)** | Box + Plane, 아이소메트릭 앵글 카메라 | 배경 |
| **책상 + 의자** | Box 조합, 나무 재질 | 장식 |
| **모니터** | 기존 Monitor 재활용 + 글로우 효과 | **클릭 → 프로젝트 웹페이지** |
| **책꽂이/선반** | Box 조합 | **클릭 → About/Skills** |
| **소파** | Box 조합, 쿠션 색상 | 장식 |
| **이층 침대** | 기둥 + 평면 조합 | 장식 |
| **창문** | Plane + 노란 빛 조명 | 배경 조명 효과 |
| **러그** | Plane + 패턴 | 장식 |
| **폰/태블릿** | 작은 Box | **클릭 → Contact** |

#### 카메라 설정
- **기본**: 아이소메트릭 뷰 (OrthographicCamera 또는 높은 FOV의 PerspectiveCamera)
  - 대략 `position: [8, 8, 8]`, `lookAt: [0, 0, 0]`
- **모니터 클릭 시**: 카메라가 모니터 앞으로 줌인 (GSAP 애니메이션)
- **뒤로가기 시**: 다시 아이소메트릭 뷰로 복귀

---

### Phase 2: 인터랙션 시스템

#### 상태 관리 (Zustand Store 수정)

```typescript
type ViewMode = "room" | "monitor" | "bookshelf" | "phone";

interface SceneStore {
  viewMode: ViewMode;
  // 기존 screen 관련 상태 유지
  currentScreen: ScreenType;
  // ...
  enterMonitor: () => void;    // room → monitor
  enterBookshelf: () => void;  // room → bookshelf  
  enterPhone: () => void;      // room → phone
  exitToRoom: () => void;      // * → room
}
```

#### 클릭 가능 오브젝트

각 인터랙티브 오브젝트에:
- `onPointerOver` → 커서 변경 + 글로우 하이라이트
- `onPointerOut` → 원래 상태 복원
- `onClick` → 해당 뷰 모드로 전환

---

### Phase 3: 오버레이 UI (모니터 웹페이지)

모니터 클릭 → 화면 전체 오버레이로 **웹페이지 스타일 UI** 표시 (기존 [ScreenManager](file:///c:/git_repository/threeD/src/components/screens/ScreenManager.tsx#50-79)의 화면들을 활용)

```
┌────────────────────────────────────┐
│  [← 방으로 돌아가기]               │
│                                    │
│  ┌──────┐  ┌──────┐  ┌──────┐    │
│  │ Proj │  │ Proj │  │ Proj │    │
│  │  1   │  │  2   │  │  3   │    │
│  └──────┘  └──────┘  └──────┘    │
│                                    │
│  ┌──────┐  ┌──────┐              │
│  │ Proj │  │ Proj │              │
│  │  4   │  │  5   │              │
│  └──────┘  └──────┘              │
└────────────────────────────────────┘
```

**두 가지 렌더링 방식 선택:**

> [!IMPORTANT]  
> **방식 A (권장)**: 모니터 클릭 시 3D 위의 **전체 화면 HTML 오버레이**로 프로젝트 웹페이지를 표시. 기존 [ScreenManager](file:///c:/git_repository/threeD/src/components/screens/ScreenManager.tsx#50-79) 컴포넌트들을 재활용하되, 3D 모니터 `<Html>` 대신 DOM 레이어에 렌더링.
>
> **방식 B**: 기존처럼 3D 모니터 `<Html>` 내부에 렌더링하되, 카메라만 줌인. (현재 구조와 비슷)
>
> **방식 A를 권장하는 이유**: 방 안 모니터의 `<Html>` 영역은 작아서 프로젝트 목록을 제대로 보기 어렵고, 스크롤이나 클릭 UX가 3D 환경에서 불편합니다. 전체 화면 오버레이가 더 실용적입니다.

---

## 파일별 변경 계획

### 3D Canvas 컴포넌트

#### [MODIFY] [Scene.tsx](file:///c:/git_repository/threeD/src/components/canvas/Scene.tsx)
- [Monitor](file:///c:/git_repository/threeD/src/components/canvas/Monitor.tsx#14-83) 대신 `IsometricRoom` 컴포넌트를 렌더링
- OrthographicCamera 또는 아이소메트릭 앵글 PerspectiveCamera 적용
- OrbitControls 제한적 추가 (방 돌려보기 가능하게)

#### [NEW] IsometricRoom.tsx
- 방 전체 레이아웃 (벽, 바닥, 천장)
- 자식으로 `Desk`, [Monitor](file:///c:/git_repository/threeD/src/components/canvas/Monitor.tsx#14-83), `Bookshelf`, `Sofa`, `BunkBed`, `Window`, `Rug` 등 배치

#### [NEW] Room.tsx — 방 벽체/바닥
- 3면 벽 + 바닥 (아이소메트릭이므로 천장은 없음)
- 벽 색상: 진한 네이비 (#1a2744 계열)
- 바닥: 헤링본 나무 패턴 (color로 구현)

#### [NEW] Desk.tsx — 책상 + 의자
- 나무 재질 Box 조합

#### [MODIFY] [Monitor.tsx](file:///c:/git_repository/threeD/src/components/canvas/Monitor.tsx)
- 방 안 책상 위에 배치되도록 position 수정
- 클릭 이벤트: `viewMode`를 `"monitor"`로 변경
- 호버 시 글로우 강화 효과

#### [NEW] Bookshelf.tsx — 책꽂이
- 클릭 → About/Skills 오버레이

#### [NEW] Sofa.tsx, BunkBed.tsx, Window.tsx, Rug.tsx
- 장식용 가구들 (인터랙션 없음)
- 아이소메트릭 룸 분위기 연출

#### [MODIFY] [Lighting.tsx](file:///c:/git_repository/threeD/src/components/canvas/Lighting.tsx)
- 방에 맞는 조명 재설정 (창문에서 따뜻한 빛, 모니터에서 차가운 빛)

#### [MODIFY] [CameraController.tsx](file:///c:/git_repository/threeD/src/components/canvas/CameraController.tsx) / useCameraControl.ts
- `viewMode` 기반 카메라 프리셋 추가
  - `room`: 아이소메트릭 뷰 (먼 거리, 위에서 내려다보기)
  - `monitor`: 모니터 앞 줌인

---

### 오버레이 UI 컴포넌트

#### [NEW] OverlayPortal.tsx
- `viewMode !== "room"` 일 때 전체 화면 오버레이 렌더링
- 반투명 백드롭 + 콘텐츠 영역
- "방으로 돌아가기" 버튼
- `viewMode`에 따라 적절한 Screen 컴포넌트 렌더링

#### [MODIFY] 기존 Screen 컴포넌트들
- [HomeScreen.tsx](file:///c:/git_repository/threeD/src/components/screens/HomeScreen.tsx) → 모니터 클릭 시 바로 [ProjectListScreen](file:///c:/git_repository/threeD/src/components/screens/ProjectListScreen.tsx#16-156)으로 이동하므로, 필요시 수정
- [ProjectListScreen.tsx](file:///c:/git_repository/threeD/src/components/screens/ProjectListScreen.tsx), [ProjectDetailScreen.tsx](file:///c:/git_repository/threeD/src/components/screens/ProjectDetailScreen.tsx) → 오버레이 내부에서 렌더링되도록 스타일 조정
- [AboutScreen.tsx](file:///c:/git_repository/threeD/src/components/screens/AboutScreen.tsx) → 책꽂이 클릭 시 오버레이로 표시

---

### 상태 관리

#### [MODIFY] [useScreenStore.ts](file:///c:/git_repository/threeD/src/store/useScreenStore.ts)
- `viewMode` 상태 추가
- `enterMonitor()`, `exitToRoom()` 등 액션 추가

---

### 스타일

#### [NEW] OverlayPortal.module.css
- 전체 화면 오버레이 스타일 (glassmorphism, 애니메이션)

#### [MODIFY] globals.css
- 새로운 CSS 변수 추가 (방 관련 컬러)

---

## 기존 유지 사항

| 유지 항목 | 설명 |
|----------|------|
| ✅ Prisma DB 스키마 | Project, ProjectImage 모델 그대로 유지 |
| ✅ API 엔드포인트 | `/api/projects`, `/api/projects/[id]` 그대로 |
| ✅ Screen 컴포넌트 | ProjectList, ProjectDetail, About, LiveDemo 재활용 |
| ✅ 기술 스택 | Next.js, R3F, Framer Motion, GSAP, Zustand |

---

## Verification Plan

### 브라우저 테스트
1. `npm run dev` 실행 후 `http://localhost:3000` 접속
2. 아이소메트릭 방이 기본 화면으로 표시되는지 확인
3. 모니터 호버 시 글로우 효과 확인
4. 모니터 클릭 → 프로젝트 목록 오버레이 표시 확인
5. 프로젝트 카드 클릭 → 상세 페이지 전환 확인
6. 뒤로가기 → 방으로 복귀 확인
7. 책꽂이 클릭 → About 화면 표시 확인

### 빌드 검증
```bash
npm run build
```
TypeScript / ESLint 에러 없이 빌드 성공 확인

---

## 사용자 확인 필요 사항

> [!WARNING]
> 1. **오버레이 방식**: 모니터 클릭 시 **전체 화면 오버레이**(방식 A)로 할지, **3D 모니터 내부 확대**(방식 B)로 할지 — 방식 A를 권장하지만 다른 의견이 있으면 알려주세요.
> 2. **인터랙티브 오브젝트 범위**: 모니터 + 책꽂이 + 폰 외에 추가로 클릭 가능하게 하고 싶은 오브젝트가 있나요?
> 3. **개인 정보**: About 화면의 이름, 스킬, 경력 등을 실제 데이터로 변경하시겠어요?
> 4. **3D 모델**: 현재는 기본 도형(Box, Cylinder 등)으로 가구를 만들 예정이지만, GLTF 3D 모델을 사용하고 싶으시면 별도로 준비해주세요.
