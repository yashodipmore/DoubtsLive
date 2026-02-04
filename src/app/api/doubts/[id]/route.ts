import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/db";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    const doubt = await prisma.doubt.findUnique({
      where: { id },
      include: {
        author: { select: { id: true, name: true, image: true, role: true } },
        aiAnswer: true,
        answers: {
          include: {
            author: { select: { id: true, name: true, image: true, points: true } },
            upvotes: true,
          },
          orderBy: [{ verified: "desc" }, { accepted: "desc" }, { createdAt: "desc" }],
        },
        tags: true,
      },
    });

    if (!doubt) {
      return NextResponse.json({ error: "Doubt not found" }, { status: 404 });
    }

    // Increment view count
    await prisma.doubt.update({
      where: { id },
      data: { views: { increment: 1 } },
    });

    return NextResponse.json(doubt);
  } catch (error) {
    console.error("Get doubt error:", error);
    return NextResponse.json({ error: "Failed to fetch doubt" }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await req.json();

    const doubt = await prisma.doubt.findUnique({
      where: { id },
      select: { authorId: true },
    });

    if (!doubt) {
      return NextResponse.json({ error: "Doubt not found" }, { status: 404 });
    }

    // Only author or admin can update
    if (doubt.authorId !== session.user.id && session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const updated = await prisma.doubt.update({
      where: { id },
      data: body,
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Update doubt error:", error);
    return NextResponse.json({ error: "Failed to update doubt" }, { status: 500 });
  }
}
