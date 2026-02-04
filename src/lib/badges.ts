import prisma from "./db";

export type BadgeCriteria = {
  code: string;
  checkFn: (userId: string) => Promise<boolean>;
};

const badgeCriteria: BadgeCriteria[] = [
  {
    code: "FIRST_DOUBT",
    checkFn: async (userId: string) => {
      const count = await prisma.doubt.count({ where: { authorId: userId } });
      return count >= 1;
    },
  },
  {
    code: "FIRST_ANSWER",
    checkFn: async (userId: string) => {
      const count = await prisma.answer.count({ where: { authorId: userId } });
      return count >= 1;
    },
  },
  {
    code: "HELPFUL_10",
    checkFn: async (userId: string) => {
      const answers = await prisma.answer.findMany({
        where: { authorId: userId },
        include: { _count: { select: { upvotes: true } } },
      });
      const totalUpvotes = answers.reduce(
        (sum, a) => sum + a._count.upvotes,
        0
      );
      return totalUpvotes >= 10;
    },
  },
  {
    code: "SOLVER_5",
    checkFn: async (userId: string) => {
      const count = await prisma.answer.count({
        where: { authorId: userId, accepted: true },
      });
      return count >= 5;
    },
  },
  {
    code: "VERIFIED_3",
    checkFn: async (userId: string) => {
      const count = await prisma.answer.count({
        where: { authorId: userId, verified: true },
      });
      return count >= 3;
    },
  },
];

export async function checkAndAwardBadges(userId: string): Promise<string[]> {
  const newBadges: string[] = [];

  // Get user's existing badges
  const existingBadges = await prisma.userBadge.findMany({
    where: { userId },
    select: { badge: { select: { name: true } } },
  });
  const existingNames = new Set(existingBadges.map((b) => b.badge.name));

  // Check each badge
  for (const criteria of badgeCriteria) {
    if (existingNames.has(criteria.code)) continue;

    const qualifies = await criteria.checkFn(userId);
    if (!qualifies) continue;

    // Find the badge and award it
    const badge = await prisma.badge.findUnique({
      where: { name: criteria.code },
    });

    if (badge) {
      await prisma.userBadge.create({
        data: {
          userId,
          badgeId: badge.id,
        },
      });
      newBadges.push(badge.name);

      // Award points for earning badge
      await prisma.user.update({
        where: { id: userId },
        data: { points: { increment: 5 } },
      });
    }
  }

  return newBadges;
}

export async function getUserBadges(userId: string) {
  return prisma.userBadge.findMany({
    where: { userId },
    include: { badge: true },
    orderBy: { earnedAt: "desc" },
  });
}

export async function getAllBadges() {
  return prisma.badge.findMany({
    orderBy: { name: "asc" },
  });
}
