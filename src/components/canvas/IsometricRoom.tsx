"use client";

import Room from "./Room";
import Desk from "./Desk";
import Monitor from "./Monitor";
import Bookshelf from "./Bookshelf";
import { Sofa, Rug, WindowFrame, Phone } from "./decorations";

/**
 * 아이소메트릭 방 전체 레이아웃
 * Room + 가구(Desk, Monitor, Bookshelf, Sofa 등)를 배치한다
 */
export default function IsometricRoom() {
  return (
    <group>
      {/* 방 구조 (벽 + 바닥) */}
      <Room />

      {/* 책상 — 뒷벽 가까이 중앙 */}
      <Desk position={[0, 0, -2.5]} />

      {/* 모니터 — 책상 위 */}
      <Monitor />

      {/* 스마트폰 — 책상 위 오른쪽 */}
      <Phone position={[0.9, 0.78, -2.3]} rotation={[-Math.PI / 2, 0, 0.1]} />

      {/* 책꽂이 — 왼쪽 벽 근처 */}
      <Bookshelf position={[-3.2, 0, -1]} />

      {/* 소파 — 오른쪽 앞쪽 */}
      <Sofa position={[2.5, 0, 1]} rotation={[0, -Math.PI / 2, 0]} />

      {/* 러그 — 바닥 중앙 */}
      <Rug position={[0, 0.01, 0.5]} />

      {/* 창문 — 왼쪽 벽 */}
      <WindowFrame
        position={[-3.95, 2.8, -2]}
        rotation={[0, Math.PI / 2, 0]}
      />
    </group>
  );
}
