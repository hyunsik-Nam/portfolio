"use client";

/**
 * 책꽂이 3D 컴포넌트
 * 4단 선반에 색색의 책들이 꽂혀있는 모습
 */

interface BookshelfProps {
  position?: [number, number, number];
}

const SHELF_WIDTH = 1.2;
const SHELF_DEPTH = 0.3;
const SHELF_HEIGHT = 2.0;
const SHELF_THICKNESS = 0.03;
const SHELF_COUNT = 4;

const BOOK_COLORS = [
  "#8b2252", "#2255aa", "#228844", "#aa6622",
  "#6633aa", "#aa2233", "#336688", "#885533",
  "#445599", "#994455", "#337755", "#775533",
];

function Books({ shelfY }: { shelfY: number }) {
  const bookCount = 4 + Math.floor(Math.abs(Math.sin(shelfY * 7)) * 4);
  const books = [];
  let xOffset = -SHELF_WIDTH / 2 + 0.08;

  for (let i = 0; i < bookCount && xOffset < SHELF_WIDTH / 2 - 0.08; i++) {
    const bookWidth = 0.04 + Math.abs(Math.sin(shelfY * 13 + i * 5)) * 0.04;
    const bookHeight = 0.18 + Math.abs(Math.cos(shelfY * 11 + i * 3)) * 0.1;
    const colorIndex = Math.floor(Math.abs(Math.sin(shelfY * 17 + i * 7)) * BOOK_COLORS.length);

    books.push(
      <mesh
        key={i}
        position={[xOffset + bookWidth / 2, shelfY + bookHeight / 2 + SHELF_THICKNESS / 2, 0]}
        castShadow
      >
        <boxGeometry args={[bookWidth, bookHeight, SHELF_DEPTH * 0.85]} />
        <meshStandardMaterial color={BOOK_COLORS[colorIndex]} roughness={0.8} />
      </mesh>
    );

    xOffset += bookWidth + 0.01;
  }

  return <>{books}</>;
}

export default function Bookshelf({ position = [0, 0, 0] }: BookshelfProps) {
  const shelfColor = "#4a3728";
  const shelfSpacing = SHELF_HEIGHT / SHELF_COUNT;

  return (
    <group position={position}>
      {/* 좌측 패널 */}
      <mesh position={[-SHELF_WIDTH / 2, SHELF_HEIGHT / 2, 0]} castShadow>
        <boxGeometry args={[SHELF_THICKNESS, SHELF_HEIGHT, SHELF_DEPTH]} />
        <meshStandardMaterial color={shelfColor} roughness={0.7} />
      </mesh>

      {/* 우측 패널 */}
      <mesh position={[SHELF_WIDTH / 2, SHELF_HEIGHT / 2, 0]} castShadow>
        <boxGeometry args={[SHELF_THICKNESS, SHELF_HEIGHT, SHELF_DEPTH]} />
        <meshStandardMaterial color={shelfColor} roughness={0.7} />
      </mesh>

      {/* 뒷판 */}
      <mesh position={[0, SHELF_HEIGHT / 2, -SHELF_DEPTH / 2 + 0.01]}>
        <boxGeometry args={[SHELF_WIDTH, SHELF_HEIGHT, 0.02]} />
        <meshStandardMaterial color="#3a2a1e" roughness={0.9} />
      </mesh>

      {/* 선반 + 책 */}
      {Array.from({ length: SHELF_COUNT + 1 }).map((_, i) => {
        const y = i * shelfSpacing;
        return (
          <group key={i}>
            <mesh position={[0, y, 0]} receiveShadow>
              <boxGeometry args={[SHELF_WIDTH, SHELF_THICKNESS, SHELF_DEPTH]} />
              <meshStandardMaterial color={shelfColor} roughness={0.7} />
            </mesh>
            {i < SHELF_COUNT && <Books shelfY={y} />}
          </group>
        );
      })}
    </group>
  );
}
