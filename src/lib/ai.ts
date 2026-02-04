import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export interface AIResponse {
  content: string;
  steps: string[];
  examples: string[];
  relatedTopics: string[];
  confidence: number;
}

export async function solveDoubt(
  title: string,
  description: string,
  subject: string,
  topic?: string
): Promise<AIResponse> {
  const systemPrompt = `You are an expert ${subject} teacher who explains concepts clearly to students.
Your goal is to help students understand, not just give answers.

ALWAYS respond in this exact JSON format:
{
  "content": "Main explanation with clear, detailed steps",
  "steps": ["Step 1: ...", "Step 2: ...", "Step 3: ..."],
  "examples": ["Practice Problem 1: ...", "Practice Problem 2: ..."],
  "relatedTopics": ["Topic 1", "Topic 2"],
  "confidence": 0.85
}

Guidelines:
- Use simple language, avoid jargon
- Give real-life examples when possible
- If it's a math/physics problem, show complete working
- If it's code, explain line by line
- If you're not sure, say so and suggest where to look
- Confidence should be 0.0-1.0 based on how sure you are`;

  const userPrompt = `Subject: ${subject}
${topic ? `Topic: ${topic}` : ""}

Student's Doubt:
Title: ${title}

Description:
${description}

Please provide a clear, step-by-step explanation that helps the student understand the concept.`;

  try {
    const completion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.3,
      max_tokens: 2000,
      response_format: { type: "json_object" },
    });

    const responseText = completion.choices[0]?.message?.content || "";
    
    try {
      const parsed = JSON.parse(responseText);
      return {
        content: parsed.content || responseText,
        steps: parsed.steps || [],
        examples: parsed.examples || [],
        relatedTopics: parsed.relatedTopics || [],
        confidence: parsed.confidence || 0.8,
      };
    } catch {
      // If JSON parsing fails, return raw content
      return {
        content: responseText,
        steps: [],
        examples: [],
        relatedTopics: [],
        confidence: 0.7,
      };
    }
  } catch (error) {
    console.error("Groq API Error:", error);
    throw new Error("Failed to get AI response");
  }
}

export async function explainCode(
  code: string,
  language: string,
  question?: string
): Promise<AIResponse> {
  const systemPrompt = `You are an expert programming tutor. Explain code clearly and help debug issues.

ALWAYS respond in this exact JSON format:
{
  "content": "Main explanation",
  "steps": ["Line 1-5: explanation", "Line 6-10: explanation"],
  "examples": ["Similar example 1", "Similar example 2"],
  "relatedTopics": ["Related concept 1", "Related concept 2"],
  "confidence": 0.85
}`;

  const userPrompt = `Language: ${language}

Code:
\`\`\`${language}
${code}
\`\`\`

${question ? `Student's Question: ${question}` : "Please explain this code line by line."}`;

  try {
    const completion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.3,
      max_tokens: 2000,
      response_format: { type: "json_object" },
    });

    const responseText = completion.choices[0]?.message?.content || "";
    
    try {
      const parsed = JSON.parse(responseText);
      return {
        content: parsed.content || responseText,
        steps: parsed.steps || [],
        examples: parsed.examples || [],
        relatedTopics: parsed.relatedTopics || [],
        confidence: parsed.confidence || 0.8,
      };
    } catch {
      return {
        content: responseText,
        steps: [],
        examples: [],
        relatedTopics: [],
        confidence: 0.7,
      };
    }
  } catch (error) {
    console.error("Groq API Error:", error);
    throw new Error("Failed to get AI response");
  }
}

export async function generatePracticeProblems(
  subject: string,
  topic: string,
  difficulty: string,
  count: number = 3
): Promise<string[]> {
  const prompt = `Generate ${count} practice problems for:
Subject: ${subject}
Topic: ${topic}
Difficulty: ${difficulty}

Return ONLY a JSON array of problem strings:
["Problem 1...", "Problem 2...", "Problem 3..."]`;

  try {
    const completion = await groq.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 1000,
      response_format: { type: "json_object" },
    });

    const responseText = completion.choices[0]?.message?.content || "[]";
    const parsed = JSON.parse(responseText);
    return Array.isArray(parsed) ? parsed : parsed.problems || [];
  } catch {
    return [];
  }
}
