"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";

const starterPrompts = [
  "I'm feeling overwhelmed",
  "I can't focus",
  "Something happened today",
  "I just want to talk",
  "Help me calm down",
  "I'm tired of college routines",
];

// Crisis safety keywords
const crisisKeywords = [
  "suicide",
  "kill myself",
  "hurt myself",
  "end it all",
  "don't want to live",
  "want to die",
  "hopeless",
];

// Contextual response patterns
const patternReplies: { keywords: string[]; replies: string[] }[] = [
  {
    keywords: ["tired", "tires", "exhausted", "burnout", "routine", "college life", "drained", "boring", "resting a lot"],
    replies: [
      "The academic treadmill can feel relentless when every single day follows the exact same grind. When everything blurs together, it makes sense that you're feeling depleted. What is feeling like the heaviest part of your day right now?",
      "Burnout usually sneaks in when we give more energy to our obligations than we have to spare. You don't have to push through today at 100%. What is one small expectation you could let go of for this evening?",
      "Physical rest doesn't always equal mental rest. If your brain is constantly running through obligations, your body stays tired regardless. What's one thing you can put on pause for the rest of today?",
    ],
  },
  {
    keywords: ["exam", "test", "grade", "assignment", "deadline", "study", "academics"],
    replies: [
      "Academic deadlines have a way of making everything else in life feel high stakes. Take a second to remember that your worth isn't dictated by this semester's marks. Can we break whatever you're facing into just the very next 15-minute step?",
      "It sounds like academic pressure is taking up a lot of mental space right now. When you feel ready, telling me what's due first can help take some of the weight off your chest.",
    ],
  },
  {
    keywords: ["alone", "lonely", "loneliness", "nobody", "isolated", "friend", "roommate", "girl", "relationship", "breakup"],
    replies: [
      "Feeling disconnected or lonely on campus is far more common than people let on, but that doesn't make it any easier to sit with. I'm glad you're talking here. Has something specific made you feel distant from people lately?",
      "It takes real courage to acknowledge feeling isolated. You don't have to carry that silence alone today. Tell me whatever you'd like to share.",
      "Carrying unresolved memories or missing someone creates an invisible exhaustion that can make everything else feel empty. Be gentle with yourself today.",
    ],
  },
  {
    keywords: ["anxious", "scared", "panic", "heart", "nervous", "worry", "stress"],
    replies: [
      "When anxiety takes over, the body often reacts before our thoughts can catch up. Let's ground right here for five seconds: feel your feet on the floor, unclench your teeth, and let your shoulders drop. You are safe in this minute.",
      "Anxiety loves to convince us that everything needs solving right now. It doesn't. What feels like the most intimidating thought in your head at this moment?",
    ],
  },
  {
    keywords: ["insomnia", "fall asleep", "cant sleep", "can't sleep", "awake in bed", "tossing and turning"],
    replies: [
      "Racing thoughts when your body wants to sleep are so frustrating. Try not to fight being awake. Could you rest your eyes and simply listen to the quiet in the room without expecting yourself to fall asleep immediately?",
      "When bedtime becomes stressful, stepping away from screens and taking five slow, deep exhalations can help ease physical tension.",
    ],
  },
];

const fallbackReplies = [
  "I hear you. Sometimes it takes talking through the tangle of thoughts to understand what's really bothering us. Take your time — what else feels connected to this?",
  "Thank you for sharing that with me. It makes sense why that would weigh on you. If you could pause everything for an hour, what do you feel your mind or body needs most?",
  "I'm listening closely. You don't have to explain it perfectly or make sense to anyone else right now. Where do you feel this most — in your thoughts, your chest, or just general fatigue?",
];

export default function SLRPage() {
  const [messages, setMessages] = useState<{ sender: "slr" | "student"; text: string }[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // History ref to prevent repeating identical messages
  const recentRepliesRef = useRef<string[]>([]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const generateSLRReply = (userText: string): string => {
    const lower = userText.toLowerCase();

    // 1. Safety check
    if (crisisKeywords.some((word) => lower.includes(word))) {
      return "I hear how much pain you're experiencing right now, and I want to make sure you're safe. SLR is an automated reflection tool, but please don't carry this alone. Please reach out right now to campus support or call/text 988 (or your local emergency helpline). There are people who want to listen and help you through this minute.";
    }

    // 2. Select candidates based on pattern matching
    let candidates: string[] = [];
    for (const group of patternReplies) {
      if (group.keywords.some((kw) => lower.includes(kw))) {
        candidates = [...candidates, ...group.replies];
      }
    }

    if (candidates.length === 0) {
      candidates = fallbackReplies;
    }

    // 3. Prevent duplicate consecutive replies
    const freshOptions = candidates.filter((item) => !recentRepliesRef.current.includes(item));
    const pool = freshOptions.length > 0 ? freshOptions : candidates;
    const selected = pool[Math.floor(Math.random() * pool.length)];

    recentRepliesRef.current = [...recentRepliesRef.current.slice(-3), selected];
    return selected;
  };

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    setMessages((prev) => [...prev, { sender: "student", text: trimmed }]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const response = generateSLRReply(trimmed);
      setMessages((prev) => [...prev, { sender: "slr", text: response }]);
      setIsTyping(false);
    }, 900);
  };

  return (
    <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
      <section className="mx-auto flex min-h-screen max-w-5xl flex-col px-6 py-8 sm:px-10 lg:px-16">

        {/* Header */}
        <header className="flex items-center justify-between">
          <Link
            href="/student/reset"
            className="text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
          >
            ← Back to Re-Set
          </Link>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F766E] text-lg font-semibold text-white">
              R
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold">Re-Set Life</p>
              <p className="text-xs text-[#78908B]">Education</p>
            </div>
          </div>
        </header>

        {/* Introduction */}
        <section className="mt-10">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF5F2] text-xl text-[#0F766E]">
              ✦
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
                SLR
              </p>
              <p className="mt-1 text-sm text-[#78908B]">
                Student Life & Resilience
              </p>
            </div>
          </div>

          <h1 className="mt-8 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
            You don&apos;t have to
            <br />
            have the right words.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#647D78]">
            Talk things through, make sense of what you&apos;re feeling,
            or simply have somewhere to start. You can take this
            conversation at your own pace.
          </p>
        </section>

        {/* Conversation */}
        <section className="mt-10 rounded-3xl border border-[#DCE8E5] bg-white shadow-sm">

          {/* Conversation header */}
          <div className="flex items-center justify-between border-b border-[#E7EFED] px-6 py-5 sm:px-8">
            <div>
              <p className="text-sm font-semibold">Your conversation</p>
              <p className="mt-1 text-xs text-[#78908B]">Private to you</p>
            </div>
            <span className="flex items-center gap-2 text-xs font-medium text-[#52716B]">
              <span className="h-2 w-2 rounded-full bg-[#72A9A1] animate-pulse" />
              SLR is here
            </span>
          </div>

          {/* Messages Container */}
          <div className="min-h-[300px] max-h-[460px] overflow-y-auto px-6 py-7 sm:px-8">
            {messages.length === 0 ? (
              <div className="flex min-h-[230px] flex-col items-center justify-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF5F2] text-[#0F766E]">
                  ✦
                </div>
                <h2 className="mt-5 text-xl font-semibold">
                  What&apos;s on your mind?
                </h2>
                <p className="mt-2 max-w-md text-sm leading-6 text-[#647D78]">
                  You can start with one of the options below,
                  or write whatever feels natural.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${
                      message.sender === "student" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-5 py-4 text-sm leading-6 ${
                        message.sender === "student"
                          ? "bg-[#0F766E] text-white"
                          : "border border-[#DCE8E5] bg-[#F7FAF9] text-[#365650]"
                      }`}
                    >
                      {message.text}
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="rounded-2xl border border-[#DCE8E5] bg-[#F7FAF9] px-5 py-3 text-xs text-[#78908B] flex items-center gap-1.5">
                      <span className="animate-bounce">●</span>
                      <span className="animate-bounce delay-150">●</span>
                      <span className="animate-bounce delay-300">●</span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Starter prompts */}
          {messages.length === 0 && (
            <div className="border-t border-[#E7EFED] px-6 py-6 sm:px-8">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#78908B]">
                YOU COULD START WITH
              </p>
              <div className="flex flex-wrap gap-2">
                {starterPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="rounded-full border border-[#CFE3DE] bg-[#FAFCFB] px-4 py-2.5 text-sm font-medium text-[#365650] transition hover:border-[#72A9A1] hover:bg-[#EAF5F2] hover:text-[#0F766E]"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Box */}
          <div className="border-t border-[#E7EFED] p-5 sm:p-6">
            <div className="flex items-end gap-3">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage(input);
                  }
                }}
                placeholder="Write what's on your mind..."
                rows={2}
                className="min-h-[54px] flex-1 resize-none rounded-2xl border border-[#CFE3DE] bg-[#FAFCFB] px-4 py-3 text-sm text-[#17332F] outline-none transition placeholder:text-[#91A7A2] focus:border-[#72A9A1] focus:ring-2 focus:ring-[#EAF5F2]"
              />

              <button
                type="button"
                onClick={() => sendMessage(input)}
                disabled={!input.trim() || isTyping}
                className="flex h-[54px] shrink-0 items-center justify-center rounded-2xl bg-[#0F766E] px-5 text-sm font-semibold text-white transition hover:bg-[#0B5F59] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Send
              </button>
            </div>

            <p className="mt-3 text-center text-[11px] leading-5 text-[#91A7A2]">
              SLR is designed to support reflection and wellbeing.
              It does not replace professional or emergency support.
            </p>
          </div>

        </section>

        {/* Human support */}
        <section className="mt-6 flex flex-col gap-4 rounded-3xl border border-[#CFE3DE] bg-[#F1F6F4] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-[#24443F]">
              Need immediate or human support?
            </p>
            <p className="mt-1 text-sm leading-6 text-[#647D78]">
              SLR is not an emergency service. You can access trusted
              campus and emergency support whenever you need it.
            </p>
          </div>

          <Link
            href="/student/help"
            className="shrink-0 rounded-xl border border-[#C9D9D5] bg-white px-5 py-3 text-sm font-semibold text-[#24443F] transition hover:bg-[#EAF5F2]"
          >
            Need Help Now
          </Link>
        </section>

        {/* Privacy */}
        <section className="mt-6 flex gap-4 rounded-3xl border border-[#CFE3DE] bg-white p-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF5F2] text-sm font-semibold text-[#0F766E]">
            ✓
          </div>
          <div>
            <p className="font-semibold text-[#24443F]">
              Your SLR conversation is personal.
            </p>
            <p className="mt-1 text-sm leading-6 text-[#647D78]">
              Your conversation is not visible to your institution
              through the normal student experience.
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 border-t border-[#DCE8E5] py-7">
          <p className="text-sm font-semibold text-[#52716B]">
            Re-Set Life Education
          </p>
          <p className="mt-1 text-sm text-[#78908B]">
            Your wellbeing. Your voice. Your campus.
          </p>
        </footer>

      </section>
    </main>
  );
}