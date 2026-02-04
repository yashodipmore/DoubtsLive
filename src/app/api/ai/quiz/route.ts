import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { topic, difficulty, numQuestions } = await req.json();

    if (!topic) {
      return NextResponse.json(
        { error: "Topic is required" },
        { status: 400 }
      );
    }

    const prompt = `Generate a quiz about "${topic}" with ${numQuestions || 5} multiple-choice questions at ${difficulty || 'medium'} difficulty level.

Return ONLY a valid JSON object in this exact format (no markdown, no code blocks, just the JSON):
{
  "questions": [
    {
      "id": "1",
      "question": "The question text here?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": 0,
      "explanation": "Brief explanation of why this answer is correct"
    }
  ]
}

Rules:
- Each question should have exactly 4 options
- correctAnswer is the index (0-3) of the correct option
- Questions should be educational and accurate
- Explanations should be helpful for learning
- Difficulty: ${difficulty} (easy = basic facts, medium = application, hard = complex reasoning)
- Make sure the JSON is valid and properly formatted`;

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are an expert quiz generator. Generate educational, accurate quizzes. Return ONLY valid JSON, no markdown formatting."
        },
        { role: "user", content: prompt }
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 2000,
    });

    const responseText = completion.choices[0]?.message?.content || "";
    
    // Try to parse the JSON from the response
    let questions;
    try {
      // Clean the response - remove any markdown code blocks if present
      let cleanedText = responseText.trim();
      if (cleanedText.startsWith("```json")) {
        cleanedText = cleanedText.slice(7);
      }
      if (cleanedText.startsWith("```")) {
        cleanedText = cleanedText.slice(3);
      }
      if (cleanedText.endsWith("```")) {
        cleanedText = cleanedText.slice(0, -3);
      }
      cleanedText = cleanedText.trim();
      
      const parsed = JSON.parse(cleanedText);
      questions = parsed.questions;
    } catch (parseError) {
      console.error("Failed to parse quiz response:", responseText);
      // Return fallback questions
      questions = [
        {
          id: "1",
          question: `What is a key concept in ${topic}?`,
          options: ["Option A", "Option B", "Option C", "Option D"],
          correctAnswer: 0,
          explanation: "This is a sample question. The AI response could not be parsed."
        }
      ];
    }

    return NextResponse.json({ questions });
  } catch (error) {
    console.error("Quiz Generation Error:", error);
    return NextResponse.json(
      { error: "Failed to generate quiz" },
      { status: 500 }
    );
  }
}
