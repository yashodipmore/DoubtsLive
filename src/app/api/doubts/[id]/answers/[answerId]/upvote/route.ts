import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/db";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string; answerId: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { answerId } = await params;

    // Check if already upvoted
    const existingUpvote = await prisma.upvote.findFirst({
      where: {
        answerId,
        userId: session.user.id,
      },
    });

    if (existingUpvote) {
      // Remove upvote
      await prisma.upvote.delete({
        where: { id: existingUpvote.id },
      });

      // Decrease points of answer author
      const answer = await prisma.answer.findUnique({
        where: { id: answerId },
        select: { authorId: true },
      });

      if (answer) {
        await prisma.user.update({
          where: { id: answer.authorId },
          data: { points: { decrement: 2 } },
        });
      }

      return NextResponse.json({ upvoted: false, message: "Upvote removed" });
    }

    // Create upvote
    await prisma.upvote.create({
      data: {
        answerId,
        userId: session.user.id,
      },
    });

    // Increase points of answer author
    const answer = await prisma.answer.findUnique({
      where: { id: answerId },
      select: { authorId: true },
    });

    if (answer) {
      await prisma.user.update({
        where: { id: answer.authorId },
        data: { points: { increment: 2 } },
      });
    }

    return NextResponse.json({ upvoted: true, message: "Upvoted successfully" });
  } catch (error) {
    console.error("Upvote error:", error);
    return NextResponse.json(
      { error: "Failed to toggle upvote" },
      { status: 500 }
    );
  }
}
