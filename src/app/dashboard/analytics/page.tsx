import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BarChart3,
  HelpCircle,
  Users,
  Sparkles,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";
import { getSubjectEmoji } from "@/lib/utils";

async function getAnalytics() {
  const [
    totalDoubts,
    totalStudents,
    subjectStats,
    recentDoubts,
    topHelpers,
  ] = await Promise.all([
    prisma.doubt.count(),
    prisma.user.count({ where: { role: "STUDENT" } }),
    prisma.doubt.groupBy({
      by: ["subject"],
      _count: { subject: true },
      orderBy: { _count: { subject: "desc" } },
    }),
    prisma.doubt.findMany({
      take: 10,
      orderBy: { createdAt: "desc" },
      where: { status: "OPEN" },
      include: {
        author: { select: { name: true } },
      },
    }),
    prisma.user.findMany({
      where: { role: "STUDENT" },
      orderBy: { points: "desc" },
      take: 5,
      select: {
        name: true,
        points: true,
        _count: { select: { answers: true } },
      },
    }),
  ]);

  const aiSolvedCount = await prisma.aIAnswer.count();
  const resolvedCount = await prisma.doubt.count({ where: { status: "RESOLVED" } });

  return {
    totalDoubts,
    totalStudents,
    subjectStats,
    recentDoubts,
    topHelpers,
    aiSolvedCount,
    resolvedCount,
    resolutionRate: totalDoubts > 0 ? Math.round((resolvedCount / totalDoubts) * 100) : 0,
    aiRate: totalDoubts > 0 ? Math.round((aiSolvedCount / totalDoubts) * 100) : 0,
  };
}

export default async function AnalyticsPage() {
  const session = await getServerSession(authOptions);

  if (session?.user?.role !== "TEACHER" && session?.user?.role !== "ADMIN") {
    redirect("/dashboard");
  }

  const analytics = await getAnalytics();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <BarChart3 className="h-8 w-8" />
          Teacher Analytics
        </h1>
        <p className="text-muted-foreground mt-1">
          Insights on student doubts and learning patterns
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Doubts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{analytics.totalDoubts}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Students
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{analytics.totalStudents}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              AI Resolution Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-600">
              {analytics.aiRate}%
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Overall Resolution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">
              {analytics.resolutionRate}%
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Subject Heatmap */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Doubt Heatmap by Subject
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {analytics.subjectStats.map((stat) => {
                const maxCount = analytics.subjectStats[0]?._count.subject || 1;
                const percentage = (stat._count.subject / maxCount) * 100;
                return (
                  <div key={stat.subject}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium">
                        {getSubjectEmoji(stat.subject)} {stat.subject.replace("_", " ")}
                      </span>
                      <Badge variant="secondary">{stat._count.subject} doubts</Badge>
                    </div>
                    <div className="h-3 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
              {analytics.subjectStats.length === 0 && (
                <p className="text-muted-foreground text-center py-4">
                  No data yet
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Top Helpers */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Top Student Helpers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {analytics.topHelpers.map((helper, index) => (
                <div
                  key={helper.name}
                  className="flex items-center justify-between p-3 bg-muted rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-lg">#{index + 1}</span>
                    <div>
                      <p className="font-medium">{helper.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {helper._count.answers} answers
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Sparkles className="h-4 w-4 text-yellow-500" />
                    <span className="font-bold">{helper.points}</span>
                  </div>
                </div>
              ))}
              {analytics.topHelpers.length === 0 && (
                <p className="text-muted-foreground text-center py-4">
                  No helpers yet
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pending Doubts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-yellow-500" />
            Pending Doubts (Need Attention)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {analytics.recentDoubts.map((doubt) => (
              <a
                key={doubt.id}
                href={`/doubt/${doubt.id}`}
                className="flex items-center justify-between p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <HelpCircle className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="font-medium line-clamp-1">{doubt.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {getSubjectEmoji(doubt.subject)} {doubt.subject.replace("_", " ")}
                      {!doubt.anonymous && ` • by ${doubt.author.name}`}
                    </p>
                  </div>
                </div>
                <Badge variant="outline">Open</Badge>
              </a>
            ))}
            {analytics.recentDoubts.length === 0 && (
              <p className="text-muted-foreground text-center py-4">
                🎉 All doubts have been addressed!
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
