import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const limit = parseInt(searchParams.get("limit") || "50");
    const period = searchParams.get("period") || "all"; // all, month, week

    let dateFilter = {};
    const now = new Date();

    if (period === "week") {
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      dateFilter = { createdAt: { gte: weekAgo } };
    } else if (period === "month") {
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      dateFilter = { createdAt: { gte: monthAgo } };
    }

    const users = await prisma.user.findMany({
      where: period === "all" ? {} : dateFilter,
      orderBy: { points: "desc" },
      take: limit,
      select: {
        id: true,
        name: true,
        image: true,
        role: true,
        points: true,
        school: true,
        grade: true,
        _count: {
          select: {
            doubts: true,
            answers: true,
            badges: true,
          },
        },
        badges: {
          include: {
            badge: true,
          },
          take: 3,
          orderBy: {
            earnedAt: "desc",
          },
        },
      },
    });

    // Add rank to each user
    const rankedUsers = users.map((user, index) => ({
      ...user,
      rank: index + 1,
    }));

    return NextResponse.json(rankedUsers);
  } catch (error) {
    console.error("Leaderboard error:", error);
    return NextResponse.json(
      { error: "Failed to fetch leaderboard" },
      { status: 500 }
    );
  }
}
