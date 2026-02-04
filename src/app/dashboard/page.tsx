import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/db";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  HelpCircle,
  CheckCircle,
  Clock,
  TrendingUp,
  Plus,
  Sparkles,
  Brain,
} from "lucide-react";
import { formatRelativeTime, getSubjectEmoji, getSubjectColor } from "@/lib/utils";
import { DashboardAIFeatures } from "@/components/dashboard/ai-features";

async function getStats(userId: string) {
  const [totalDoubts, resolvedDoubts, answersGiven, user] = await Promise.all([
    prisma.doubt.count({ where: { authorId: userId } }),
    prisma.doubt.count({ where: { authorId: userId, status: "RESOLVED" } }),
    prisma.answer.count({ where: { authorId: userId } }),
    prisma.user.findUnique({ where: { id: userId }, select: { points: true } }),
  ]);

  return { totalDoubts, resolvedDoubts, answersGiven, points: user?.points || 0 };
}

async function getRecentDoubts() {
  return prisma.doubt.findMany({
    take: 10,
    orderBy: { createdAt: "desc" },
    include: {
      author: { select: { name: true, image: true } },
      aiAnswer: { select: { id: true } },
      _count: { select: { answers: true } },
    },
  });
}

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  if (!userId) return null;

  const [stats, recentDoubts] = await Promise.all([
    getStats(userId),
    getRecentDoubts(),
  ]);

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">
            Welcome back, {session?.user?.name?.split(" ")[0]}! 👋
          </h1>
          <p className="text-muted-foreground mt-1">
            Ready to learn something new today?
          </p>
        </div>
        <Link href="/doubt/new">
          <Button size="lg">
            <Plus className="h-5 w-5 mr-2" />
            Ask a Doubt
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              My Doubts
            </CardTitle>
            <HelpCircle className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalDoubts}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Resolved
            </CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.resolvedDoubts}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Answers Given
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.answersGiven}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Points
            </CardTitle>
            <Sparkles className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.points}</div>
          </CardContent>
        </Card>
      </div>

      {/* AI-Powered Features */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-500 to-orange-500 flex items-center justify-center">
            <Brain className="h-4 w-4 text-white" />
          </div>
          <h2 className="text-xl font-semibold">AI Learning Tools</h2>
        </div>
        <DashboardAIFeatures />
      </div>

      {/* Recent Doubts */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Recent Doubts</h2>
          <Link href="/dashboard/doubts">
            <Button variant="ghost" size="sm">
              View All
            </Button>
          </Link>
        </div>

        <div className="space-y-4">
          {recentDoubts.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center">
                <HelpCircle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No doubts yet!</p>
                <Link href="/doubt/new">
                  <Button className="mt-4">Ask Your First Doubt</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            recentDoubts.map((doubt) => (
              <Link key={doubt.id} href={`/doubt/${doubt.id}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="py-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className={getSubjectColor(doubt.subject)}>
                            {getSubjectEmoji(doubt.subject)} {doubt.subject}
                          </Badge>
                          {doubt.aiAnswer && (
                            <Badge variant="secondary">
                              <Sparkles className="h-3 w-3 mr-1" />
                              AI Answered
                            </Badge>
                          )}
                          {doubt._count.answers > 0 && (
                            <Badge variant="outline">
                              {doubt._count.answers} answers
                            </Badge>
                          )}
                        </div>
                        <h3 className="font-semibold truncate">{doubt.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                          {doubt.description.replace(/<[^>]*>/g, "").slice(0, 150)}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Clock className="h-3 w-3 mr-1" />
                          {formatRelativeTime(doubt.createdAt)}
                        </div>
                        {!doubt.anonymous && (
                          <p className="text-sm text-muted-foreground mt-1">
                            by {doubt.author.name}
                          </p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
