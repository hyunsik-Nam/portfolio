import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

/** 프로젝트 상세 조회 + 수정 + 삭제 API */

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const project = await prisma.project.findUnique({
      where: { id },
      include: { images: { orderBy: { sortOrder: "asc" } } },
    });
    if (!project) {
      return NextResponse.json({ error: "프로젝트를 찾을 수 없습니다" }, { status: 404 });
    }
    return NextResponse.json(project);
  } catch (error) {
    console.error("프로젝트 상세 조회 실패:", error);
    return NextResponse.json({ error: "프로젝트 상세 조회 실패" }, { status: 500 });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const project = await prisma.project.update({
      where: { id },
      data: body,
      include: { images: true },
    });
    return NextResponse.json(project);
  } catch (error) {
    console.error("프로젝트 수정 실패:", error);
    return NextResponse.json({ error: "프로젝트 수정 실패" }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.project.delete({ where: { id } });
    return NextResponse.json({ message: "삭제 완료" });
  } catch (error) {
    console.error("프로젝트 삭제 실패:", error);
    return NextResponse.json({ error: "프로젝트 삭제 실패" }, { status: 500 });
  }
}
