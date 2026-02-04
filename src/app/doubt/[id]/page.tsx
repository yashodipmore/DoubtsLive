import prisma from "@/lib/db";
import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  ArrowLeft,
  Clock,
  Eye,
  CheckCircle,
  MessageCircle,
  User,
} from "lucide-react";
import {
  formatRelativeTime,
  getSubjectEmoji,
  getSubjectColor,
  getDifficultyColor,
} from "@/lib/utils";
import { AnswerForm } from "@/components/doubt/answer-form";
import { AIAnswerCard } from "@/components/doubt/ai-answer-card";
import { AnswerActions } from "@/components/doubt/answer-actions";

async function getDoubt(id: string) {
  const doubt = await prisma.doubt.findUnique({
    where: { id },
    include: {
      author: { select: { id: true, name: true, image: true, role: true } },
      aiAnswer: true,
      answers: {
        include: {
          author: { select: { id: true, name: true, image: true, points: true } },
          _count: { select: { upvotes: true } },
        },
        orderBy: [{ verified: "desc" }, { accepted: "desc" }, { createdAt: "desc" }],
      },
    },
  });

  if (doubt) {
    // Increment view count
    await prisma.doubt.update({
      where: { id },
      data: { views: { increment: 1 } },
    });
  }

  return doubt;
}

export default async function DoubtPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [doubt, session] = await Promise.all([
    getDoubt(id),
    getServerSession(authOptions),
  ]);

  if (!doubt) {
    notFound();
  }

  const isAuthor = session?.user?.id === doubt.authorId;
  const isTeacher = session?.user?.role === "TEACHER";

  return (
    <div className="min-h-screen bg-muted/30 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/dashboard"
          className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Link>

        {/* Doubt Card */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <Badge className={getSubjectColor(doubt.subject)}>
                {getSubjectEmoji(doubt.subject)} {doubt.subject.replace("_", " ")}
              </Badge>
              <Badge className={getDifficultyColor(doubt.difficulty)}>
                {doubt.difficulty}
              </Badge>
              {doubt.chapter && (
                <Badge variant="outline">{doubt.chapter}</Badge>
              )}
              {doubt.topic && (
                <Badge variant="outline">{doubt.topic}</Badge>
              )}
            </div>
            <CardTitle className="text-2xl">{doubt.title}</CardTitle>
            <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {formatRelativeTime(doubt.createdAt)}
              </div>
              <div className="flex items-center gap-1">
                <Eye className="h-4 w-4" />
                {doubt.views} views
              </div>
              <div className="flex items-center gap-1">
                <MessageCircle className="h-4 w-4" />
                {doubt.answers.length} answers
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Author */}
            {!doubt.anonymous ? (
              <div className="flex items-center gap-3 mb-4 pb-4 border-b">
                <Avatar>
                  <AvatarImage src={doubt.author.image || ""} />
                  <AvatarFallback>
                    {doubt.author.name?.charAt(0) || "U"}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{doubt.author.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {doubt.author.role}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3 mb-4 pb-4 border-b">
                <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                  <User className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium">Anonymous</p>
                  <p className="text-sm text-muted-foreground">Student</p>
                </div>
              </div>
            )}

            {/* Description */}
            <div className="prose prose-sm max-w-none">
              <p className="whitespace-pre-wrap">{doubt.description}</p>
            </div>

            {/* Code */}
            {doubt.code && (
              <div className="mt-4">
                <p className="text-sm font-medium mb-2">
                  Code ({doubt.codeLanguage || "code"}):
                </p>
                <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
                  <code>{doubt.code}</code>
                </pre>
              </div>
            )}

            {/* Status Actions */}
            {isAuthor && doubt.status !== "RESOLVED" && (
              <div className="mt-6 pt-4 border-t">
                <Button variant="success" size="sm">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Mark as Resolved
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* AI Answer */}
        {doubt.aiAnswer && <AIAnswerCard aiAnswer={doubt.aiAnswer} />}

        {/* Peer Answers */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <MessageCircle className="h-5 w-5" />
            Peer Answers ({doubt.answers.length})
          </h2>

          {doubt.answers.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center">
                <MessageCircle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">
                  No peer answers yet. Be the first to help!
                </p>
              </CardContent>
            </Card>
          ) : (
            doubt.answers.map((answer) => (
              <Card
                key={answer.id}
                className={answer.accepted ? "border-green-500 border-2" : ""}
              >
                <CardContent className="py-4">
                  <div className="flex items-start gap-4">
                    <Avatar>
                      <AvatarImage src={answer.author.image || ""} />
                      <AvatarFallback>
                        {answer.author.name?.charAt(0) || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-medium">{answer.author.name}</span>
                        <span className="text-sm text-muted-foreground">
                          • {answer.author.points} points
                        </span>
                        {answer.verified && (
                          <Badge variant="success" className="text-xs">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Verified
                          </Badge>
                        )}
                        {answer.accepted && (
                          <Badge className="bg-green-500 text-white text-xs">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Accepted
                          </Badge>
                        )}
                      </div>
                      <div className="prose prose-sm max-w-none">
                        <p className="whitespace-pre-wrap">{answer.content}</p>
                      </div>
                      {answer.code && (
                        <pre className="mt-2 bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                          <code>{answer.code}</code>
                        </pre>
                      )}
                      <div className="flex items-center gap-4 mt-4">
                        <AnswerActions
                          doubtId={doubt.id}
                          answerId={answer.id}
                          initialUpvotes={answer._count.upvotes}
                          isAccepted={answer.accepted}
                          isVerified={answer.verified}
                          isDoubtAuthor={isAuthor}
                          isTeacher={isTeacher}
                          currentUserId={session?.user?.id}
                        />
                        <span className="text-sm text-muted-foreground">
                          {formatRelativeTime(answer.createdAt)}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Answer Form */}
        {session && (
          <div className="mt-6">
            <AnswerForm doubtId={doubt.id} />
          </div>
        )}
      </div>
    </div>
  );
}
