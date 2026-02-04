import prisma from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award, Sparkles } from "lucide-react";

async function getLeaderboard() {
  return prisma.user.findMany({
    where: { role: "STUDENT" },
    orderBy: { points: "desc" },
    take: 50,
    select: {
      id: true,
      name: true,
      image: true,
      points: true,
      grade: true,
      school: true,
      _count: {
        select: {
          answers: true,
          doubts: true,
        },
      },
    },
  });
}

function getRankIcon(rank: number) {
  switch (rank) {
    case 1:
      return <Trophy className="h-6 w-6 text-yellow-500" />;
    case 2:
      return <Medal className="h-6 w-6 text-gray-400" />;
    case 3:
      return <Award className="h-6 w-6 text-amber-600" />;
    default:
      return (
        <span className="h-6 w-6 flex items-center justify-center text-sm font-bold text-muted-foreground">
          {rank}
        </span>
      );
  }
}

function getRankBadge(points: number) {
  if (points >= 1000) return { label: "Guru", color: "bg-purple-500 text-white" };
  if (points >= 500) return { label: "Expert", color: "bg-blue-500 text-white" };
  if (points >= 200) return { label: "Helper", color: "bg-green-500 text-white" };
  if (points >= 50) return { label: "Rising Star", color: "bg-yellow-500 text-black" };
  return { label: "Newcomer", color: "bg-gray-500 text-white" };
}

export default async function LeaderboardPage() {
  const users = await getLeaderboard();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Trophy className="h-8 w-8 text-yellow-500" />
          Leaderboard
        </h1>
        <p className="text-muted-foreground mt-1">
          Top contributors in the community
        </p>
      </div>

      {/* Top 3 Podium */}
      {users.length >= 3 && (
        <div className="grid grid-cols-3 gap-4 mb-8">
          {/* Second Place */}
          <Card className="mt-8 border-gray-300">
            <CardContent className="pt-6 text-center">
              <div className="relative">
                <Medal className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                <Avatar className="h-16 w-16 mx-auto border-4 border-gray-300">
                  <AvatarImage src={users[1]?.image || ""} />
                  <AvatarFallback>{users[1]?.name?.charAt(0)}</AvatarFallback>
                </Avatar>
              </div>
              <h3 className="font-semibold mt-2">{users[1]?.name}</h3>
              <div className="flex items-center justify-center gap-1 text-2xl font-bold text-gray-600">
                <Sparkles className="h-5 w-5" />
                {users[1]?.points}
              </div>
              <p className="text-sm text-muted-foreground">
                {users[1]?._count.answers} answers
              </p>
            </CardContent>
          </Card>

          {/* First Place */}
          <Card className="border-yellow-400 border-2 shadow-lg">
            <CardContent className="pt-6 text-center">
              <div className="relative">
                <Trophy className="h-16 w-16 mx-auto text-yellow-500 mb-2" />
                <Avatar className="h-20 w-20 mx-auto border-4 border-yellow-400">
                  <AvatarImage src={users[0]?.image || ""} />
                  <AvatarFallback>{users[0]?.name?.charAt(0)}</AvatarFallback>
                </Avatar>
              </div>
              <h3 className="font-bold text-lg mt-2">{users[0]?.name}</h3>
              <Badge className="bg-yellow-500 text-black mt-1">Champion</Badge>
              <div className="flex items-center justify-center gap-1 text-3xl font-bold text-yellow-600 mt-2">
                <Sparkles className="h-6 w-6" />
                {users[0]?.points}
              </div>
              <p className="text-sm text-muted-foreground">
                {users[0]?._count.answers} answers
              </p>
            </CardContent>
          </Card>

          {/* Third Place */}
          <Card className="mt-12 border-amber-600">
            <CardContent className="pt-6 text-center">
              <div className="relative">
                <Award className="h-10 w-10 mx-auto text-amber-600 mb-2" />
                <Avatar className="h-14 w-14 mx-auto border-4 border-amber-600">
                  <AvatarImage src={users[2]?.image || ""} />
                  <AvatarFallback>{users[2]?.name?.charAt(0)}</AvatarFallback>
                </Avatar>
              </div>
              <h3 className="font-semibold mt-2">{users[2]?.name}</h3>
              <div className="flex items-center justify-center gap-1 text-xl font-bold text-amber-700">
                <Sparkles className="h-4 w-4" />
                {users[2]?.points}
              </div>
              <p className="text-sm text-muted-foreground">
                {users[2]?._count.answers} answers
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Full Leaderboard */}
      <Card>
        <CardHeader>
          <CardTitle>All Rankings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {users.map((user, index) => {
              const badge = getRankBadge(user.points);
              return (
                <div
                  key={user.id}
                  className={`flex items-center gap-4 p-3 rounded-lg ${
                    index < 3 ? "bg-muted" : "hover:bg-muted/50"
                  }`}
                >
                  <div className="w-8 flex justify-center">
                    {getRankIcon(index + 1)}
                  </div>
                  <Avatar>
                    <AvatarImage src={user.image || ""} />
                    <AvatarFallback>{user.name?.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{user.name}</span>
                      <Badge className={badge.color}>{badge.label}</Badge>
                    </div>
                    {user.grade && (
                      <p className="text-sm text-muted-foreground">
                        Class {user.grade}
                        {user.school && ` • ${user.school}`}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 font-bold">
                      <Sparkles className="h-4 w-4 text-yellow-500" />
                      {user.points}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {user._count.answers} answers
                    </p>
                  </div>
                </div>
              );
            })}

            {users.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                No users yet. Be the first to earn points!
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
