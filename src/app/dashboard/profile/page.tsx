import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  User,
  Mail,
  GraduationCap,
  Building,
  Sparkles,
  HelpCircle,
  MessageCircle,
  Trophy,
} from "lucide-react";

async function getUserProfile(userId: string) {
  return prisma.user.findUnique({
    where: { id: userId },
    include: {
      _count: {
        select: {
          doubts: true,
          answers: true,
        },
      },
      badges: {
        include: {
          badge: true,
        },
      },
    },
  });
}

async function getUserRank(userId: string, points: number) {
  const higherRanked = await prisma.user.count({
    where: {
      points: { gt: points },
      role: "STUDENT",
    },
  });
  return higherRanked + 1;
}

function getRankBadge(points: number) {
  if (points >= 1000) return { label: "Guru", color: "bg-purple-500 text-white", icon: "🧙" };
  if (points >= 500) return { label: "Expert", color: "bg-blue-500 text-white", icon: "🎓" };
  if (points >= 200) return { label: "Helper", color: "bg-green-500 text-white", icon: "🌟" };
  if (points >= 50) return { label: "Rising Star", color: "bg-yellow-500 text-black", icon: "⭐" };
  return { label: "Newcomer", color: "bg-gray-500 text-white", icon: "🌱" };
}

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  if (!userId) return null;

  const user = await getUserProfile(userId);
  if (!user) return null;

  const rank = await getUserRank(userId, user.points);
  const badge = getRankBadge(user.points);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Profile</h1>

      {/* Profile Card */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <Avatar className="h-24 w-24">
              <AvatarImage src={user.image || ""} />
              <AvatarFallback className="text-2xl">
                {user.name?.charAt(0) || "U"}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
                <h2 className="text-2xl font-bold">{user.name}</h2>
                <Badge className={badge.color}>
                  {badge.icon} {badge.label}
                </Badge>
              </div>

              <div className="space-y-2 text-muted-foreground">
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <Mail className="h-4 w-4" />
                  {user.email}
                </div>
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <User className="h-4 w-4" />
                  {user.role}
                </div>
                {user.grade && (
                  <div className="flex items-center justify-center md:justify-start gap-2">
                    <GraduationCap className="h-4 w-4" />
                    Class {user.grade}
                  </div>
                )}
                {user.school && (
                  <div className="flex items-center justify-center md:justify-start gap-2">
                    <Building className="h-4 w-4" />
                    {user.school}
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-yellow-500" />
              Points
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{user.points}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Trophy className="h-4 w-4 text-amber-500" />
              Rank
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">#{rank}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <HelpCircle className="h-4 w-4 text-blue-500" />
              Doubts Asked
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{user._count.doubts}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <MessageCircle className="h-4 w-4 text-green-500" />
              Answers Given
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{user._count.answers}</div>
          </CardContent>
        </Card>
      </div>

      {/* Badges */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5" />
            Badges Earned
          </CardTitle>
        </CardHeader>
        <CardContent>
          {user.badges.length === 0 ? (
            <p className="text-muted-foreground text-center py-4">
              No badges earned yet. Keep helping others to earn badges!
            </p>
          ) : (
            <div className="flex flex-wrap gap-4">
              {user.badges.map((userBadge) => (
                <div
                  key={userBadge.id}
                  className="flex items-center gap-2 p-3 bg-muted rounded-lg"
                >
                  <span className="text-2xl">{userBadge.badge.icon}</span>
                  <div>
                    <p className="font-medium">{userBadge.badge.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {userBadge.badge.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Points History */}
      <Card>
        <CardHeader>
          <CardTitle>How to Earn More Points</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
              <span>Answer a doubt</span>
              <Badge variant="secondary">+10 points</Badge>
            </div>
            <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
              <span>Get your answer upvoted</span>
              <Badge variant="secondary">+5 points</Badge>
            </div>
            <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
              <span>Answer verified by teacher</span>
              <Badge variant="secondary">+20 points</Badge>
            </div>
            <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
              <span>Answer accepted by questioner</span>
              <Badge variant="secondary">+15 points</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
