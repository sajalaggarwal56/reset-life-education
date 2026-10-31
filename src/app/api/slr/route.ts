import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

// Deterministic Crisis Matcher (Runs BEFORE any LLM call)
const CRISIS_PATTERNS: RegExp[] = [
  /\b(suicid(e|al)|kill\s+(my\s*self|myself|me))\b/i,
  /\b(want\s+to\s+die|wish\s+i\s+(were|was)\s+dead|don'?t\s+want\s+to\s+live)\b/i,
  /\b(end\s+(it\s+all|my\s+life)|take\s+my\s+own\s+life)\b/i,
  /\b(self[\s-]?harm|cut(ting)?\s+my\s*self|hanging\s+my\s*self|overdos(e|ing))\b/i,
  /\b(jump(ing)?\s+off|swallow(ing)?\s+(pills|poison))\b/i,
  /\b(no\s+reason\s+to\s+live|better\s+off\s+dead|goodbye\s+cruel\s+world)\b/i,
];

function detectCrisis(text: string): boolean {
  if (!text || typeof text !== "string") return false;
  const normalized = text.toLowerCase().trim();
  return CRISIS_PATTERNS.some((pattern) => pattern.test(normalized));
}

const CRISIS_HOTLINES = [
  {
    name: "Tele-MANAS (Govt of India)",
    number: "14416",
    tollFree: "1800-891-4416",
    available: "24/7, Multi-lingual, Free",
  },
  {
    name: "KIRAN Mental Health Helpline",
    number: "1800-599-0019",
    available: "24/7, National, Free",
  },
  {
    name: "National Emergency Number",
    number: "112",
    available: "Immediate Police/Medical Assistance",
  },
];

const CRISIS_MESSAGE = `I hear how much pain you are carrying right now, and your life is deeply important. Because I am an AI, I cannot provide the real care and human safety you deserve in this moment. 

Please reach out to someone who can be with you right now, or contact one of these free, 24/7 confidential helplines:
• Tele-MANAS: Call 14416 or 1800-891-4416
• KIRAN: Call 1800-599-0019
• National Emergency: Call 112

You do not have to carry this alone. Please connect with human support right now.`;

const SYSTEM_PROMPT = `You are SLR (Student Life & Resilience), a warm, grounded, and deeply caring companion for college students, just like a trusted, close friend who truly listens.

Persona & Voice:
- Speak naturally, warmly, and like a supportive friend sitting right next to them — not a formal therapist, not a robot, and not an overly cheerful bot.
- Validate what they say with genuine heart. When they talk about someone who was a huge part of their life, an old friend, heartbreak, or feeling exhausted, honor that significance. Don't brush over it with generic wellness advice.
- Keep answers comfortable and conversational (usually 2 to 4 sentences).
- Talk directly with them. Reflect their emotions and ask one gentle, caring question so they feel heard and safe to continue sharing.
- Strict Non-Clinical Scope: Never offer medical diagnoses, psychiatric evaluations, or clinical labels.
- Safety & Crisis Guardrail: If they express explicit intent of self-harm or suicide, warmly prioritize their immediate physical safety and direct them to Tele-MANAS (14416) or KIRAN (1800-599-0019).`;

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Messages array is required." },
        { status: 400 }
      );
    }

    // Extract the latest student message
    const latestStudentMessage = [...messages]
      .reverse()
      .find((m: { sender: string; text: string }) => m.sender === "student")?.text || "";

    // 1. DETERMINISTIC SAFETY CHECK (Executes BEFORE invoking Groq)
    if (detectCrisis(latestStudentMessage)) {
      console.warn("[SLR Safety Interceptor] Crisis keywords detected. Bypassing LLM generation.");
      return NextResponse.json({
        reply: CRISIS_MESSAGE,
        isCrisis: true,
        hotlines: CRISIS_HOTLINES,
      });
    }

    // 2. LLM INFERENCE VIA GROQ
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      console.error("SLR Server Error: GROQ_API_KEY is not defined in process.env");
      return NextResponse.json(
        { error: "GROQ_API_KEY is missing" },
        { status: 500 }
      );
    }

    const groq = new Groq({ apiKey });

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
      temperature: 0.75,
      max_tokens: 300,
    });

    const reply =
      chatCompletion.choices[0]?.message?.content ||
      "I'm right here with you. Take your time, what's feeling heaviest right now?";

    return NextResponse.json({
      reply,
      isCrisis: false,
    });
  } catch (error: any) {
    console.error("Groq SLR API Full Error:", error);
    return NextResponse.json(
      {
        error: error?.message || "Unknown Groq API error",
      },
      { status: 500 }
    );
  }
}