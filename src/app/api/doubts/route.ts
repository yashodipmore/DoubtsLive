import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/db";
import { doubtSchema } from "@/lib/validations";
import { solveDoubt } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const validatedData = doubtSchema.parse(body);

    // Create doubt
    const doubt = await prisma.doubt.create({
      data: {
        title: validatedData.title,
        description: validatedData.description,
        subject: validatedData.subject,
        chapter: validatedData.chapter,
        topic: validatedData.topic,
        difficulty: validatedData.difficulty,
        code: validatedData.code,
        codeLanguage: validatedData.codeLanguage,
        anonymous: validatedData.anonymous,
        images: validatedData.images,
        authorId: session.user.id,
      },
    });

    // Try to get AI answer
    try {
      const aiResponse = await solveDoubt(
        validatedData.title,
        validatedData.description.replace(/<[^>]*>/g, ""), // Strip HTML
        validatedData.subject,
        validatedData.topic
      );

      // Save AI answer
      await prisma.aIAnswer.create({
        data: {
          doubtId: doubt.id,
          content: aiResponse.content,
          steps: aiResponse.steps,
          examples: aiResponse.examples,
          relatedTopics: aiResponse.relatedTopics,
          confidence: aiResponse.confidence,
        },
      });

      // Update doubt status
      await prisma.doubt.update({
        where: { id: doubt.id },
        data: { status: "AI_ANSWERED" },
      });
    } catch (aiError) {
      console.error("AI Error:", aiError);
      // Continue without AI answer
    }

    return NextResponse.json({ 
      message: "Doubt created successfully", 
      doubtId: doubt.id 
    }, { status: 201 });
  } catch (error) {
    console.error("Create doubt error:", error);
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const subject = searchParams.get("subject");
    const status = searchParams.get("status");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");

    const where: Record<string, unknown> = {};
    if (subject) where.subject = subject;
    if (status) where.status = status;

    const [doubts, total] = await Promise.all([
      prisma.doubt.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: "desc" },
        include: {
          author: { select: { name: true, image: true } },
          aiAnswer: { select: { id: true, confidence: true } },
          _count: { select: { answers: true } },
        },
      }),
      prisma.doubt.count({ where }),
    ]);

    return NextResponse.json({
      doubts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Get doubts error:", error);
    return NextResponse.json({ error: "Failed to fetch doubts" }, { status: 500 });
  }
}
