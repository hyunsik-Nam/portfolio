# Room Decoration

## 좌표 체계

```
         뒷벽 (z = -4)
          ┌─────────────┐
          │             │
왼벽      │     방      │
(x=-4)    │   중앙(0,0) │
          │             │
          └─────────────┘
              앞 (z = +4, 개방)

바닥: y = 0
천장: y = 6
카메라: +x, +y, +z 방향에서 바라봄 (아이소메트릭)
```

## 가구 배치 규칙

### 위치 가이드
- 책상: 뒷벽 근처 `[0, 0, -2.5]`
- 모니터: 책상 위 `[0, 0.78+height/2, -2.5]`
- 책꽂이: 왼벽 근처 `[-3.2, 0, -1]`
- 소파: 오른쪽 앞 `[2.5, 0, 1]`
- 러그: 바닥 중앙 `[0.5, 0.01, 0.5]`
- 창문: 왼벽 `[-3.95, 2.8, ...]` (rotation Y=PI/2)
- 액자: 벽에 바짝 붙이기 (뒷벽 z=-3.97, 왼벽 x=-3.97)

### 높이 기준
- 바닥 가구: y=0 기준 (다리 높이 고려)
- 책상 상판: y ≈ 0.75~0.78
- 책상 위 소품: y ≈ 0.78 + 소품 높이/2
- 벽 장식: y ≈ 2.0~3.5 (눈높이~위쪽)
- 천장 조명: y ≈ 5.8~6.0

## 컴포넌트 작성 패턴

```typescript
// decorations/Plant.tsx
"use client";

interface PlantProps {
  position?: [number, number, number];
  scale?: number;
}

export default function Plant({ position = [0, 0, 0], scale = 1 }: PlantProps) {
  return (
    <group position={position} scale={scale}>
      {/* 화분 */}
      <mesh castShadow>
        <cylinderGeometry args={[0.06, 0.05, 0.12, 12]} />
        <meshStandardMaterial color="#d4956a" roughness={0.8} />
      </mesh>
      {/* 잎 */}
      <mesh position={[0, 0.15, 0]} castShadow>
        <sphereGeometry args={[0.04, 8, 6]} />
        <meshStandardMaterial color="#5a9e6f" roughness={0.7} />
      </mesh>
    </group>
  );
}
```

### 컴포넌트 규칙
1. Props에 `position`, `rotation`, `scale` 포함
2. 기본값은 원점 `[0, 0, 0]`
3. `castShadow` 또는 `receiveShadow` 설정
4. 색상은 밝고 따뜻한 톤 유지
5. `metalness`, `roughness`로 재질감 표현
6. `"use client"` 필수
7. 상단에 역할 주석 (1줄)

### index.ts에 등록
```typescript
// decorations/index.ts
export { default as Plant } from "./Plant";
export { default as DeskLamp } from "./DeskLamp";
// ...
```

## 현재 배치된 데코레이션

| 컴포넌트 | 위치 | 설명 |
|----------|------|------|
| Room | 전체 | 바닥 + 뒷벽 + 왼벽 |
| Desk | `[0, 0, -2.5]` | 책상 + 의자 |
| Monitor | `[0, 1.28, -2.5]` | 모니터 + Html 화면 |
| DeskLamp | `[-0.9, 0.78, -2.4]` | LED 데스크 램프 |
| Phone | `[0.9, 0.78, -2.3]` | 스마트폰 |
| Plant (소) | `[1.05, 0.78, -2.7]` | 책상 위 미니 화분 |
| Plant (대) | `[-3.5, 0, -3.2]` | 창문 아래 대형 화분 |
| Bookshelf | `[-3.2, 0, -1]` | 4단 책꽂이 + 책 |
| WallShelf | `[2.2, 2.2, -3.95]` | 플로팅 선반 + 소품 |
| Sofa | `[2.5, 0, 1]` | 2인 소파 |
| Cushion x2 | 소파 위 | 컬러 쿠션 |
| CoffeeTable | `[1.3, 0, 1]` | 사이드 테이블 + 머그 |
| Rug | `[0.5, 0.01, 0.5]` | 패턴 러그 |
| WallArt x3 | 벽면 | 추상 액자 |
| WindowFrame | `[-3.95, 2.8, -0.5]` | 창문 |
| CeilingLight | `[0, 5.95, -1]` | 펜던트 조명 |

## 색상 가이드 (트렌디 & 밝은 톤)

| 용도 | 색상 | Hex |
|------|------|-----|
| 벽 (뒷) | 밝은 크림 | `#f5f0eb` |
| 벽 (옆) | 크림 | `#ede7df` |
| 바닥 | 밝은 우드 | `#c4a882` |
| 가구 목재 | 미디엄 우드 | `#c4956a` |
| 금속 프레임 | 다크 그레이 | `#2a2a2a` |
| 소파 | 블루그레이 | `#7a8fb5` |
| 식물 | 그린 | `#5a9e6f` |
| 화분 | 테라코타 | `#d4956a` |
| 모니터 | 다크 네이비 | `#1a1a2e` |
| 액센트 | 인디고 | `#6366f1` |
