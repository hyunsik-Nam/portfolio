# HTML Overlay in 3D Monitor

## 참고 레포 패턴 (vanilla Three.js)

참고 레포는 **CSS3DRenderer + CSS3DObject + NoBlending hole mesh** 3단 구조를 사용한다:

```javascript
// 1. iframe을 CSS3DObject로 감쌈
const cssObj = new CSS3DObject(iframeDiv);
cssObj.position.set(68.2, 171.6, -174.8);
cssObj.scale.set(0.1, 0.1, 0.1);
app.cssScene.add(cssObj);  // 별도 CSS3D 씬

// 2. 동일 위치에 투명 hole mesh (WebGL 씬)
const material = new THREE.MeshLambertMaterial({
  opacity: 0, transparent: true,
  blending: THREE.NoBlending,  // WebGL 캔버스에 구멍을 뚫음
});
const mesh = new THREE.Mesh(geometry, material);
mesh.position.copy(cssObj.position);
app.scene.add(mesh);

// 3. 인터랙션 토글: WebGL의 z-index를 -1로
webgl.style.zIndex = -1;  // CSS3D 레이어가 위로 올라옴
```

## R3F 변환 패턴 (Drei Html)

Drei의 `<Html transform>`이 위 3단 구조를 자동 처리한다.

### Monitor.tsx 핵심 구조

```typescript
const BEZEL_WIDTH = 1.6;
const BEZEL_HEIGHT = 1.0;
const BEZEL_DEPTH = 0.08;
const SCREEN_WIDTH = 1.4;
const SCREEN_HEIGHT = 0.85;
const PX_PER_UNIT = 800;  // CSS 해상도 (높을수록 선명)

<group position={[0, 1.28, -2.5]}>  {/* 모니터 월드 위치 */}

  {/* 베젤 (검은 테두리) */}
  <mesh>
    <boxGeometry args={[BEZEL_WIDTH, BEZEL_HEIGHT, BEZEL_DEPTH]} />
    <meshStandardMaterial color="#1a1a2e" metalness={0.8} />
  </mesh>

  {/* 화면 배경 (어두운 면) */}
  <mesh position={[0, 0, BEZEL_DEPTH / 2 + 0.001]}>
    <planeGeometry args={[SCREEN_WIDTH, SCREEN_HEIGHT]} />
    <meshBasicMaterial color="#0a0a0f" />
  </mesh>

  {/* HTML 오버레이 — 전환 중 언마운트 */}
  {!isTransitioning && (
    <Html
      transform
      distanceFactor={/* 3D 모니터 영역에 맞게 조정 */}
      position={[0, 0, BEZEL_DEPTH / 2 + 0.01]}
      style={{
        width: `${SCREEN_WIDTH * PX_PER_UNIT}px`,
        height: `${SCREEN_HEIGHT * PX_PER_UNIT}px`,
        overflow: "hidden",
        pointerEvents: "auto",  // 항상 auto
      }}
    >
      {/* room 모드: 투명 클릭 레이어로 줌인 트리거 */}
      {viewMode === "room" && (
        <div
          onClick={handleZoomIn}
          style={{ position: "absolute", inset: 0, zIndex: 10, cursor: "pointer" }}
        />
      )}
      <ScreenManager />
    </Html>
  )}
</group>
```

## 핵심 규칙

### 1. distanceFactor 조정
- **값을 올리면** → Html이 3D 공간에서 작아짐
- **값을 내리면** → Html이 3D 공간에서 커짐
- PX_PER_UNIT과 비례해서 조정해야 함
- PX_PER_UNIT=300, distanceFactor=1.2가 기준 비율

### 2. 전환 중 Html 언마운트 필수
```typescript
{!isTransitioning && <Html transform>...</Html>}
```
카메라 GSAP 전환 중 CSS 3D 투영이 틀어져서 화면이 공중으로 튀어나감.

### 3. pointerEvents 전략
참고 레포의 z-index 토글을 pointerEvents로 대체:

| 상태 | 참고 레포 | 이 프로젝트 |
|------|-----------|-------------|
| Room 뷰 | webgl z-index: 0 | 투명 div로 클릭 캡처 |
| Monitor 뷰 | webgl z-index: -1 | pointerEvents: "auto" |
| 전환 중 | - | Html 언마운트 |

### 4. 클릭 이벤트는 DOM 레이어에서 처리
```typescript
// ❌ R3F onClick은 Html 내부 DOM에 전달 안 됨
<Html onClick={handler}>...</Html>

// ✅ 내부 DOM div에 onClick
<Html>
  <div onClick={handler}>내용</div>
</Html>
```

### 5. 화면 크기 관계
```
BEZEL_WIDTH (1.6) > SCREEN_WIDTH (1.4) → 좌우 여백 0.1씩
BEZEL_HEIGHT (1.0) > SCREEN_HEIGHT (0.85) → 상하 여백
Html CSS width = SCREEN_WIDTH * PX_PER_UNIT
Html CSS height = SCREEN_HEIGHT * PX_PER_UNIT
```

## 텍스트 선명도
- PX_PER_UNIT ≥ 600 권장 (CSS 픽셀 수)
- 낮으면 줌인 시 텍스트가 뿌옇게 보임
- 높을수록 선명하지만 렌더링 부하 증가
