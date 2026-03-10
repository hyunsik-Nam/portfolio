"use client";

import { useMemo } from "react";
import * as THREE from "three";

/** 아이소메트릭 3D 방 — 헤링본 우드 마루(텍스처) + 따뜻한 벽 + 천장 몰딩 */

interface RoomProps {
  size?: [number, number, number];
}

const DEFAULTS = {
  size: [8, 6, 8] as [number, number, number],
  wallColor: "#b6a99a",
  sideWallColor: "#a89b8c",
  wallEdgeColor: "#504538",
  moldingColor: "#e8ddd0",
};

const WALL_THICKNESS = 0.3;
const FLOOR_THICKNESS = 0.15;

/** 헤링본 텍스처 색상 */
const WOOD_COLORS = [
  "#c4a06a", "#b8935a", "#d2b07a", "#a88548",
  "#c9a870", "#bfa264", "#ceb480", "#b09050",
];
const GROUT_COLOR = "#504538";

/** Canvas에 헤링본 패턴을 그려 텍스처 생성 */
function createHerringboneTexture(): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  // 배경 (줄눈)
  ctx.fillStyle = GROUT_COLOR;
  ctx.fillRect(0, 0, size, size);

  // 판자 크기 (픽셀)
  const plankW = 28;
  const plankL = 84;
  const gap = 1.5;

  // V자 헤링본 패턴
  const stepX = plankL;
  const stepY = plankW;

  for (let row = -2; row < size / stepY + 2; row++) {
    for (let col = -2; col < size / stepX + 2; col++) {
      const baseX = col * stepX;
      const baseY = row * stepY;

      // 색상 결정 (의사 랜덤)
      const ci1 = Math.abs((col * 7 + row * 13) % WOOD_COLORS.length);
      const ci2 = Math.abs((col * 11 + row * 5 + 3) % WOOD_COLORS.length);

      ctx.save();

      // 왼쪽 판자 (45°)
      ctx.save();
      ctx.translate(baseX, baseY);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = WOOD_COLORS[ci1];
      ctx.fillRect(-plankW / 2 + gap / 2, -plankL / 2 + gap / 2, plankW - gap, plankL - gap);
      // 나뭇결 라인
      ctx.strokeStyle = darken(WOOD_COLORS[ci1], 15);
      ctx.lineWidth = 0.5;
      ctx.globalAlpha = 0.3;
      for (let line = -plankL / 2 + 8; line < plankL / 2; line += 7) {
        ctx.beginPath();
        ctx.moveTo(-plankW / 2 + 2, line);
        ctx.lineTo(plankW / 2 - 2, line);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.restore();

      // 오른쪽 판자 (-45°)
      ctx.save();
      ctx.translate(baseX + stepX / 2, baseY);
      ctx.rotate(-Math.PI / 4);
      ctx.fillStyle = WOOD_COLORS[ci2];
      ctx.fillRect(-plankW / 2 + gap / 2, -plankL / 2 + gap / 2, plankW - gap, plankL - gap);
      ctx.strokeStyle = darken(WOOD_COLORS[ci2], 15);
      ctx.lineWidth = 0.5;
      ctx.globalAlpha = 0.3;
      for (let line = -plankL / 2 + 8; line < plankL / 2; line += 7) {
        ctx.beginPath();
        ctx.moveTo(-plankW / 2 + 2, line);
        ctx.lineTo(plankW / 2 - 2, line);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.restore();

      ctx.restore();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 4);
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.anisotropy = 16;

  return texture;
}

/** 색상을 어둡게 */
function darken(hex: string, amount: number): string {
  const num = parseInt(hex.replace("#", ""), 16);
  const r = Math.max(0, (num >> 16) - amount);
  const g = Math.max(0, ((num >> 8) & 0xff) - amount);
  const b = Math.max(0, (num & 0xff) - amount);
  return `#${(r << 16 | g << 8 | b).toString(16).padStart(6, "0")}`;
}

export default function Room({ size = DEFAULTS.size }: RoomProps) {
  const [width, height, depth] = size;

  const halfW = width / 2;
  const halfD = depth / 2;
  const halfT = WALL_THICKNESS / 2;
  const halfH = height / 2;

  const floorTexture = useMemo(() => createHerringboneTexture(), []);

  return (
    <group>
      {/* ===== 바닥 (헤링본 텍스처 단일 mesh) ===== */}
      <mesh position={[0, -FLOOR_THICKNESS / 2, 0]} receiveShadow>
        <boxGeometry args={[width, FLOOR_THICKNESS, depth]} />
        <meshStandardMaterial
          map={floorTexture}
          roughness={0.55}
          metalness={0.02}
        />
      </mesh>

      {/* ===== 뒷벽 ===== */}
      <mesh position={[0, halfH, -halfD - halfT]} castShadow receiveShadow>
        <boxGeometry args={[width + WALL_THICKNESS, height, WALL_THICKNESS]} />
        <meshStandardMaterial color={DEFAULTS.wallColor} roughness={0.8} />
      </mesh>

      {/* ===== 왼쪽 벽 ===== */}
      <mesh position={[-halfW - halfT, halfH, 0]} castShadow receiveShadow>
        <boxGeometry args={[WALL_THICKNESS, height, depth]} />
        <meshStandardMaterial color={DEFAULTS.sideWallColor} roughness={0.8} />
      </mesh>

      {/* ===== 천장 몰딩 (벽 안쪽으로 돌출) ===== */}
      {/* 뒷벽 몰딩 */}
      <mesh position={[0, height - 0.07, -halfD + 0.06]}>
        <boxGeometry args={[width, 0.14, 0.12]} />
        <meshStandardMaterial color={DEFAULTS.moldingColor} roughness={0.4} />
      </mesh>
      {/* 왼벽 몰딩 */}
      <mesh position={[-halfW + 0.06, height - 0.07, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[depth, 0.14, 0.12]} />
        <meshStandardMaterial color={DEFAULTS.moldingColor} roughness={0.4} />
      </mesh>
      {/* 코너 */}
      <mesh position={[-halfW + 0.06, height - 0.07, -halfD + 0.06]}>
        <boxGeometry args={[0.12, 0.14, 0.12]} />
        <meshStandardMaterial color={DEFAULTS.moldingColor} roughness={0.4} />
      </mesh>
    </group>
  );
}
