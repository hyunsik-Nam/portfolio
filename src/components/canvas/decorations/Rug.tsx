"use client";

import { DoubleSide } from "three";

/** 바닥 러그 — 블랙 & 화이트 기하학 패턴 */

interface RugProps {
  position?: [number, number, number];
}

export default function Rug({ position = [0, 0.01, 0] }: RugProps) {
  return (
    <group position={position} rotation={[-Math.PI / 2, 0, 0]}>
      {/* 외곽 직사각형 */}
      <mesh receiveShadow>
        <planeGeometry args={[2.8, 2.0]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.95} side={DoubleSide} />
      </mesh>

      {/* 화이트 보더 */}
      <mesh position={[0, 0, 0.001]}>
        <planeGeometry args={[2.5, 1.7]} />
        <meshStandardMaterial color="#f5f5f0" roughness={0.95} side={DoubleSide} />
      </mesh>

      {/* 블랙 내부 */}
      <mesh position={[0, 0, 0.002]}>
        <planeGeometry args={[2.2, 1.4]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.95} side={DoubleSide} />
      </mesh>

      {/* 화이트 다이아몬드 중앙 패턴 */}
      <mesh position={[0, 0, 0.003]} rotation={[0, 0, Math.PI / 4]}>
        <planeGeometry args={[0.7, 0.7]} />
        <meshStandardMaterial color="#f5f5f0" roughness={0.95} side={DoubleSide} />
      </mesh>

      {/* 좌우 삼각 패턴 */}
      <mesh position={[-0.7, 0, 0.003]} rotation={[0, 0, Math.PI / 4]}>
        <planeGeometry args={[0.35, 0.35]} />
        <meshStandardMaterial color="#e0e0dd" roughness={0.95} side={DoubleSide} />
      </mesh>
      <mesh position={[0.7, 0, 0.003]} rotation={[0, 0, Math.PI / 4]}>
        <planeGeometry args={[0.35, 0.35]} />
        <meshStandardMaterial color="#e0e0dd" roughness={0.95} side={DoubleSide} />
      </mesh>

      {/* 가는 화이트 라인 (가로) */}
      {[-0.5, -0.25, 0.25, 0.5].map((y, i) => (
        <mesh key={i} position={[0, y, 0.004]}>
          <planeGeometry args={[2.2, 0.015]} />
          <meshStandardMaterial color="#e8e8e5" roughness={0.95} side={DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}
