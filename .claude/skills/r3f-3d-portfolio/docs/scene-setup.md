# Scene Setup

## Canvas 구성

```typescript
// Scene.tsx — 3D 씬의 루트
<Canvas
  camera={{ position: [8, 6, 8], fov: 35 }}  // 아이소메트릭 시점
  style={{ background: "#0a0a0f" }}
  shadows
  onCreated={() => onCreated?.()}  // 로딩 완료 콜백
>
  <Lighting />
  <IsometricRoom />
  <CameraController />  // OrbitControls 포함
</Canvas>
```

### 주의사항
- `OrbitControls`는 반드시 `CameraController` 내부에서 관리 (별도 선언 금지)
- `ssr: false`로 dynamic import (Three.js는 서버 렌더링 불가)
- `onCreated` 콜백으로 로딩 완료 감지 (useProgress 사용 금지 — 외부 에셋 없으면 0%에서 멈춤)

```typescript
// page.tsx — 동적 임포트
const Scene = dynamic(() => import("@/components/canvas/Scene"), {
  ssr: false,
  loading: () => <LoadingScreen progress={0} />,
});
```

## 카메라 설정

| 속성 | 값 | 설명 |
|------|-----|------|
| position | `[8, 6, 8]` | 아이소메트릭 시점 (우상단에서 방을 내려다봄) |
| fov | `35` | 좁은 시야각 (원근 왜곡 최소화) |
| target | `[0, 1, 0]` | 방 중앙 약간 위 |

## 조명 시스템

참고 레포는 단순 조명이지만, R3F에서는 더 세밀하게 제어:

```typescript
// Lighting.tsx — 밝고 트렌디한 조명
<ambientLight intensity={0.8} color="#faf5ef" />           // 기본 밝기
<spotLight position={[0, 5.5, 0]} intensity={1.5} />       // 천장 메인
<directionalLight position={[-6, 5, -1]} intensity={1.2} /> // 창문 자연광
<directionalLight position={[4, 3, 4]} intensity={0.6} />   // 보조 필 라이트
<hemisphereLight args={["#ffeedd", "#c4a882", 0.4]} />      // 바닥 반사
<pointLight position={[0, 1.3, -1.5]} intensity={0.5} />    // 모니터 반사
```

### 조명 원칙
- `ambientLight` intensity ≥ 0.6 (너무 낮으면 방이 어두움)
- `hemisphereLight`로 바닥 반사광 추가 (입체감)
- 모니터 근처에 `pointLight` 배치 (화면 빛 반사 효과)
- 모든 주요 조명에 `castShadow` 설정

## 방 구조 (Room.tsx)

3면 개방형 방 — 바닥 + 뒷벽 + 왼쪽 벽:

```typescript
const DEFAULTS = {
  size: [8, 6, 8],           // width, height, depth
  wallColor: "#f5f0eb",       // 밝은 크림 (어두운 색 금지)
  floorColor: "#c4a882",      // 밝은 우드톤
  sideWallColor: "#ede7df",   // 약간 어두운 크림
};
```

### 좌표 체계
- 바닥: y=0, xz 평면
- 뒷벽: z = -depth/2 = -4
- 왼쪽 벽: x = -width/2 = -4
- 방 중앙: (0, 0, 0)
- 카메라는 +x, +y, +z 방향에서 바라봄
