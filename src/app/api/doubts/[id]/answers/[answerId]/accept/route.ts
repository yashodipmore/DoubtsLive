import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/db";

// Accept answer - only doubt author can do this
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string; answerId: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id: doubtId, answerId } = await params;

    // Get doubt to check ownership
    const doubt = await prisma.doubt.findUnique({
      where: { id: doubtId },
      select: { authorId: true },
    });

    if (!doubt) {
      return NextResponse.json({ error: "Doubt not found" }, { status: 404 });
    }

    if (doubt.authorId !== session.user.id) {
      return NextResponse.json(
        { error: "Only the doubt author can accept answers" },
        { status: 403 }
      );
    }

    // Check if answer exists
    const answer = await prisma.answer.findUnique({
      where: { id: answerId },
      select: { authorId: true, accepted: true },
    });

    if (!answer) {
      return NextResponse.json({ error: "Answer not found" }, { status: 404 });
    }

    // Use transaction to update both answer and doubt
    await prisma.$transaction([
      // Remove accepted status from all other answers
      prisma.answer.updateMany({
        where: { doubtId, accepted: true },
        data: { accepted: false },
      }),
      // Accept this answer
      prisma.answer.update({
        where: { id: answerId },
        data: { accepted: true },
      }),
      // Mark doubt as solved
      prisma.doubt.update({
        where: { id: doubtId },
        data: { status: "RESOLVED" },
      }),
      // Award 10 points to the answer author
      prisma.user.update({
        where: { id: answer.authorId },
        data: { points: { increment: answer.accepted ? 0 : 10 } },
      }),
    ]);

    return NextResponse.json({
      accepted: true,
      message: "Answer accepted successfully",
    });
  } catch (error) {
    console.error("Accept answer error:", error);
    return NextResponse.json(
      { error: "Failed to accept answer" },
      { status: 500 }
    );
  }
}
