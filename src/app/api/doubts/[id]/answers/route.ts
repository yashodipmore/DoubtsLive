import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/db";
import { answerSchema } from "@/lib/validations";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id: doubtId } = await params;
    const body = await req.json();
    const validatedData = answerSchema.parse(body);

    // Check if doubt exists
    const doubt = await prisma.doubt.findUnique({
      where: { id: doubtId },
    });

    if (!doubt) {
      return NextResponse.json({ error: "Doubt not found" }, { status: 404 });
    }

    // Create answer
    const answer = await prisma.answer.create({
      data: {
        content: validatedData.content,
        code: validatedData.code,
        images: validatedData.images,
        doubtId,
        authorId: session.user.id,
      },
      include: {
        author: { select: { id: true, name: true, image: true } },
      },
    });

    // Update doubt status if first peer answer
    if (doubt.status === "OPEN" || doubt.status === "AI_ANSWERED") {
      await prisma.doubt.update({
        where: { id: doubtId },
        data: { status: "PEER_ANSWERED" },
      });
    }

    // Award points to answer author
    await prisma.user.update({
      where: { id: session.user.id },
      data: { points: { increment: 10 } },
    });

    return NextResponse.json(answer, { status: 201 });
  } catch (error) {
    console.error("Create answer error:", error);
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json({ error: "Failed to create answer" }, { status: 500 });
  }
}
