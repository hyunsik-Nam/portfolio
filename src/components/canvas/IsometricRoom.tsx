"use client";

import Room from "./Room";
import Desk from "./Desk";
import Monitor from "./Monitor";
import Bookshelf from "./Bookshelf";
import {
  Sofa,
  Rug,
  WindowFrame,
  Phone,
  DeskLamp,
  Plant,
  WallArt,
  CeilingLight,
  CoffeeTable,
  WallShelf,
  Cushion,
  Keyboard,
  MousePad,
  WallClock,
  FloorLamp,
  PencilHolder,
  CatFigure,
  Baseboard,
  DeskBooks,
  TrashCan,
} from "./decorations";

/**
 * 아이소메트릭 방 전체 레이아웃
 * Room + 가구 + 데코레이션을 배치한다
 */
export default function IsometricRoom() {
  return (
    <group>
      {/* 방 구조 (벽 + 바닥) */}
      <Room />

      {/* 걸레받이 몰딩 */}
      <Baseboard />

      {/* 천장 펜던트 조명 */}
      <CeilingLight position={[0, 5.95, -1]} />

      {/* ===== 가구 ===== */}

      {/* 책상 — 뒷벽 가까이 중앙 */}
      <Desk position={[0, 0, -3.0]} />

      {/* 모니터 — 책상 위 */}
      <Monitor />

      {/* 키보드 — 책상 위 모니터 앞 */}
      <Keyboard position={[0, 0.79, -2.4]} />

      {/* 마우스 — 키보드 오른쪽 */}
      <MousePad position={[0.35, 0.79, -2.4]} />

      {/* 데스크 램프 — 책상 왼쪽 */}
      <DeskLamp position={[-0.9, 0.78, -2.85]} />

      {/* 연필꽂이 — 램프 옆 */}
      <PencilHolder position={[-0.4, 0.78, -3.15]} />

      {/* 책상 위 책 — 왼쪽 구석 */}
      <DeskBooks position={[-0.65, 0.78, -3.2]} />

      {/* 스마트폰 — 책상 위 오른쪽 */}
      <Phone position={[0.7, 0.78, -2.7]} rotation={[-Math.PI / 2, 0, 0.1]} />

      {/* 미니 화분 — 책상 오른쪽 구석 */}
      <Plant position={[0.8, 0.78, -3.15]} scale={0.7} />

      {/* 고양이 피규어 — 모니터 위 */}
      <CatFigure position={[0.4, 1.78, -3.0]} rotation={[0, -0.3, 0]} />

      {/* 쓰레기통 — 책상 오른쪽 아래 */}
      <TrashCan position={[1.2, 0, -2.7]} />

      {/* 책꽂이 — 왼쪽 벽 근처 */}
      <Bookshelf position={[-3.0, 0, -1.2]} />

      {/* 소파 — 오른쪽 앞쪽 */}
      <Sofa position={[2.2, 0, 1.2]} rotation={[0, -Math.PI / 2, 0]} />

      {/* 소파 쿠션들 */}
      <Cushion
        position={[2.18, 0.52, 0.6]}
        rotation={[0.1, -0.2, 0.15]}
        color="#c9a870"
      />
      <Cushion
        position={[2.18, 0.52, 1.65]}
        rotation={[-0.1, 0.15, -0.1]}
        color="#967856"
      />

      {/* 소파 앞 사이드 테이블 + 머그 */}
      <CoffeeTable position={[0.9, 0, 1.2]} />

      {/* 러그 — 바닥 중앙 */}
      <Rug position={[0.3, 0.01, 0.6]} />

      {/* 큰 화분 — 코너 */}
      <Plant position={[-3.2, 0, -3.2]} scale={1.8} />

      {/* 중간 화분 — 소파 옆 */}
      <Plant position={[3.0, 0, 2.5]} scale={1.3} />

      {/* 플로어 램프 — 소파 옆 코너 */}
      <FloorLamp position={[3.0, 0, -0.3]} />

      {/* ===== 벽 장식 (방 크기 기준, 스케일 밖) ===== */}

      {/* 벽시계 — 뒷벽 */}
      <WallClock position={[1.5, 4.0, -3.97]} rotation={[Math.PI / 2, 0, 0]} />

      {/* 플로팅 선반 — 뒷벽 */}
      <WallShelf position={[2.2, 2.5, -3.95]} />

      {/* 벽 액자 — 뒷벽 */}
      <WallArt position={[-2, 3.2, -3.97]} size={[0.7, 0.9]} color="#2a4a6c" />
      <WallArt
        position={[-0.5, 3.5, -3.97]}
        size={[0.5, 0.5]}
        color="#6c4a3a"
      />
      <WallArt position={[3.0, 3.2, -3.97]} size={[0.6, 0.7]} color="#4a6c5a" />

      {/* 벽 액자 — 왼쪽 벽 */}
      <WallArt
        position={[-3.97, 3, -2.8]}
        rotation={[0, Math.PI / 2, 0]}
        size={[0.6, 0.8]}
        color="#3a5a4c"
      />
      <WallArt
        position={[-3.97, 3.5, 1.5]}
        rotation={[0, Math.PI / 2, 0]}
        size={[0.5, 0.6]}
        color="#5a4a6c"
      />

      {/* 창문 — 왼쪽 벽 */}
      <WindowFrame
        position={[-3.95, 2.8, -0.5]}
        rotation={[0, Math.PI / 2, 0]}
      />
    </group>
  );
}
