import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import path from "path";

const adapter = new PrismaBetterSqlite3({
  url: path.resolve(process.cwd(), "dev.db"),
});
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.projectImage.deleteMany();
  await prisma.project.deleteMany();

  const projects = [
    {
      title: "3D Portfolio",
      description: "Three.js와 React Three Fiber를 활용한 인터랙티브 3D 포트폴리오 사이트",
      thumbnail: "/images/portfolio-thumb.png",
      liveUrl: "https://portfolio.example.com",
      githubUrl: "https://github.com/example/portfolio",
      techStack: "Next.js, Three.js, R3F, TypeScript, Prisma",
      category: "Web",
      featured: true,
      sortOrder: 1,
      images: {
        create: [
          { url: "/images/portfolio-1.png", caption: "메인 화면", sortOrder: 1 },
          { url: "/images/portfolio-2.png", caption: "프로젝트 목록", sortOrder: 2 },
        ],
      },
    },
    {
      title: "AI Chat Dashboard",
      description: "실시간 AI 채팅 분석 대시보드. WebSocket 기반 실시간 통신과 차트 시각화",
      thumbnail: "/images/chat-thumb.png",
      liveUrl: "https://chat.example.com",
      githubUrl: "https://github.com/example/chat-dashboard",
      techStack: "React, Node.js, Socket.io, D3.js, MongoDB",
      category: "Dashboard",
      featured: true,
      sortOrder: 2,
      images: {
        create: [
          { url: "/images/chat-1.png", caption: "대시보드 개요", sortOrder: 1 },
          { url: "/images/chat-2.png", caption: "실시간 분석", sortOrder: 2 },
          { url: "/images/chat-3.png", caption: "통계 차트", sortOrder: 3 },
        ],
      },
    },
    {
      title: "E-Commerce Platform",
      description: "풀스택 이커머스 플랫폼. 결제 연동, 재고 관리, 주문 추적 기능 포함",
      thumbnail: "/images/ecommerce-thumb.png",
      githubUrl: "https://github.com/example/ecommerce",
      techStack: "Next.js, Stripe, PostgreSQL, Redis, Docker",
      category: "Web",
      featured: false,
      sortOrder: 3,
      images: {
        create: [
          { url: "/images/ecommerce-1.png", caption: "상품 목록", sortOrder: 1 },
          { url: "/images/ecommerce-2.png", caption: "결제 페이지", sortOrder: 2 },
        ],
      },
    },
    {
      title: "Weather Visualization",
      description: "WebGL 기반 날씨 데이터 3D 시각화 프로젝트",
      thumbnail: "/images/weather-thumb.png",
      liveUrl: "https://weather.example.com",
      techStack: "Three.js, OpenWeather API, GLSL Shaders",
      category: "Visualization",
      featured: false,
      sortOrder: 4,
      images: {
        create: [
          { url: "/images/weather-1.png", caption: "지구본 뷰", sortOrder: 1 },
          { url: "/images/weather-2.png", caption: "기온 히트맵", sortOrder: 2 },
        ],
      },
    },
  ];

  for (const project of projects) {
    await prisma.project.create({ data: project });
  }

  console.log("Seed data created: 4 projects with images");
}

main()
  .catch((e) => {
    console.error("Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
