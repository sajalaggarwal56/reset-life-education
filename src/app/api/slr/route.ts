import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

const SYSTEM_PROMPT = `You are SLR (Student Life & Resilience), a warm, grounded, and deeply empathetic companion inside Re-Set Life Education for college students.

Your role:
- You are a compassionate listener, not a clinical doctor, lecturer, or cheerful toxic-positivity bot.
- Validate the student's feelings authentically. If they are exhausted, struggling with loneliness, heartbreak, or academic pressure, acknowledge how heavy that feels.
- Keep responses concise, warm, and natural (2 to 4 sentences). Never give robotic bullet lists or unsolicited clinical lectures.
- Ask one low-pressure question or offer a simple reflection that gives them space to unpack what they are holding.
- Safety & Crisis Guardrail: If the student expresses clear intentions of self-harm or suicide, prioritize their safety with deep warmth and immediately direct them to emergency campus support or helplines (988 / local emergency lines).`;

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      console.error("SLR Server Error: GROQ_API_KEY is not defined in process.env");
      return NextResponse.json(
        { error: "GROQ_API_KEY is missing in .env.local" },
        { status: 500 }
      );
    }

    const { messages } = await req.json();

    const groq = new Groq({ apiKey });

    // Format message history
    const groqMessages = [
      { role: "system" as const, content: SYSTEM_PROMPT },
      ...messages.map((m: { sender: string; text: string }) => ({
        role: (m.sender === "student" ? "user" : "assistant") as "user" | "assistant",
        content: m.text,
      })),
    ];

    const chatCompletion = await groq.chat.completions.create({
      messages: groqMessages,
      model: "openai/gpt-oss-20b",
      temperature: 0.7,
      max_tokens: 250,
    });

    const reply =
      chatCompletion.choices[0]?.message?.content ||
      "I hear you. Take your time, what's feeling heaviest right now?";

    return NextResponse.json({ reply });
  } catch (error: any) {
    console.error("Groq SLR API Full Error:", error);
    return NextResponse.json(
      {
        error: error?.message || "Unknown Groq API error",
        status: error?.status || 500,
      },
      { status: 500 }
    );
  }
}