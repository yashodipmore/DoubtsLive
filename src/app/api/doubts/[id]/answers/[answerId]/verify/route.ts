import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/db";

// Verify answer - only teachers can do this
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string; answerId: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Only teachers can verify
    if (session.user.role !== "TEACHER") {
      return NextResponse.json(
        { error: "Only teachers can verify answers" },
        { status: 403 }
      );
    }

    const { answerId } = await params;

    // Check if answer exists
    const answer = await prisma.answer.findUnique({
      where: { id: answerId },
      select: { authorId: true, verified: true },
    });

    if (!answer) {
      return NextResponse.json({ error: "Answer not found" }, { status: 404 });
    }

    // Toggle verification
    const newVerified = !answer.verified;

    await prisma.$transaction([
      prisma.answer.update({
        where: { id: answerId },
        data: { verified: newVerified },
      }),
      // Award/remove points based on verification toggle
      prisma.user.update({
        where: { id: answer.authorId },
        data: { points: { increment: newVerified ? 15 : -15 } },
      }),
    ]);

    return NextResponse.json({
      verified: newVerified,
      message: newVerified
        ? "Answer verified successfully"
        : "Verification removed",
    });
  } catch (error) {
    console.error("Verify answer error:", error);
    return NextResponse.json(
      { error: "Failed to verify answer" },
      { status: 500 }
    );
  }
}
