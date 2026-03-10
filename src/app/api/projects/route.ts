import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

/** 프로젝트 목록 조회 + 생성 API */

export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      include: { images: true },
      orderBy: { sortOrder: "asc" },
    });
    return NextResponse.json(projects);
  } catch (error) {
    console.error("프로젝트 목록 조회 실패:", error);
    return NextResponse.json({ error: "프로젝트 목록 조회 실패" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const project = await prisma.project.create({
      data: body,
      include: { images: true },
    });
    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    console.error("프로젝트 생성 실패:", error);
    return NextResponse.json({ error: "프로젝트 생성 실패" }, { status: 500 });
  }
}
