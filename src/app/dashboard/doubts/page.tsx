import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/db";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  HelpCircle,
  Clock,
  Sparkles,
  MessageCircle,
  Plus,
} from "lucide-react";
import {
  formatRelativeTime,
  getSubjectEmoji,
  getSubjectColor,
  getStatusColor,
} from "@/lib/utils";

async function getMyDoubts(userId: string) {
  return prisma.doubt.findMany({
    where: { authorId: userId },
    orderBy: { createdAt: "desc" },
    include: {
      aiAnswer: { select: { id: true } },
      _count: { select: { answers: true } },
    },
  });
}

async function getAllDoubts() {
  return prisma.doubt.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
    include: {
      author: { select: { name: true, image: true } },
      aiAnswer: { select: { id: true } },
      _count: { select: { answers: true } },
    },
  });
}

export default async function DoubtsPage() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  if (!userId) return null;

  const [myDoubts, allDoubts] = await Promise.all([
    getMyDoubts(userId),
    getAllDoubts(),
  ]);

  const DoubtList = ({
    doubts,
    showAuthor = false,
  }: {
    doubts: typeof allDoubts;
    showAuthor?: boolean;
  }) => (
    <div className="space-y-4">
      {doubts.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center">
            <HelpCircle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No doubts found</p>
            <Link href="/doubt/new">
              <Button className="mt-4">
                <Plus className="h-4 w-4 mr-2" />
                Ask a Doubt
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        doubts.map((doubt) => (
          <Link key={doubt.id} href={`/doubt/${doubt.id}`}>
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="py-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <Badge className={getSubjectColor(doubt.subject)}>
                        {getSubjectEmoji(doubt.subject)} {doubt.subject}
                      </Badge>
                      <Badge className={getStatusColor(doubt.status)}>
                        {doubt.status.replace("_", " ")}
                      </Badge>
                      {doubt.aiAnswer && (
                        <Badge variant="secondary">
                          <Sparkles className="h-3 w-3 mr-1" />
                          AI Answered
                        </Badge>
                      )}
                      {doubt._count.answers > 0 && (
                        <Badge variant="outline">
                          <MessageCircle className="h-3 w-3 mr-1" />
                          {doubt._count.answers}
                        </Badge>
                      )}
                    </div>
                    <h3 className="font-semibold">{doubt.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                      {doubt.description.replace(/<[^>]*>/g, "").slice(0, 150)}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="h-3 w-3 mr-1" />
                      {formatRelativeTime(doubt.createdAt)}
                    </div>
                    {showAuthor && "author" in doubt && !doubt.anonymous && (
                      <p className="text-sm text-muted-foreground mt-1">
                        by {(doubt as { author: { name: string } }).author.name}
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
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Doubts</h1>
          <p className="text-muted-foreground mt-1">
            Browse and help solve doubts
          </p>
        </div>
        <Link href="/doubt/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Ask Doubt
          </Button>
        </Link>
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All Doubts</TabsTrigger>
          <TabsTrigger value="my">My Doubts ({myDoubts.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="mt-4">
          <DoubtList doubts={allDoubts} showAuthor />
        </TabsContent>
        <TabsContent value="my" className="mt-4">
          <DoubtList doubts={myDoubts as typeof allDoubts} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
