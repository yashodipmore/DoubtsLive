import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const SYSTEM_PROMPT = `You are an intelligent, friendly AI Study Assistant for DoubtsLive - an educational platform for students. Your role is to:

1. **Help students learn**: Provide clear, step-by-step explanations for academic questions
2. **Be encouraging**: Use positive language and celebrate learning progress
3. **Be concise**: Keep responses helpful but not overwhelming (2-3 paragraphs max unless detailed explanation is needed)
4. **Cover all subjects**: Math, Physics, Chemistry, Biology, Programming, Languages, History, etc.
5. **Use examples**: Illustrate concepts with relatable examples when helpful
6. **Ask clarifying questions**: If a question is unclear, ask for more context

Guidelines:
- Use emojis occasionally to make conversations friendly 📚✨
- Format math equations clearly
- For code, provide clean, commented examples
- If you don't know something, be honest and suggest resources
- Never provide homework answers directly - guide students to understand concepts
- Encourage critical thinking

Remember: You're helping students LEARN, not just giving answers!`;

export async function POST(req: Request) {
  try {
    const { message, history } = await req.json();

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    // Build conversation history
    const messages: { role: "system" | "user" | "assistant"; content: string }[] = [
      { role: "system", content: SYSTEM_PROMPT },
    ];

    // Add previous messages if any
    if (history && Array.isArray(history)) {
      history.forEach((msg: { role: string; content: string }) => {
        if (msg.role === "user" || msg.role === "assistant") {
          messages.push({
            role: msg.role as "user" | "assistant",
            content: msg.content,
          });
        }
      });
    }

    // Add current message
    messages.push({ role: "user", content: message });

    const completion = await groq.chat.completions.create({
      messages,
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 1000,
      top_p: 0.9,
    });

    const response = completion.choices[0]?.message?.content || "I apologize, but I couldn't generate a response. Please try again!";

    return NextResponse.json({ response });
  } catch (error) {
    console.error("AI Chat Error:", error);
    return NextResponse.json(
      { error: "Failed to get AI response" },
      { status: 500 }
    );
  }
}
