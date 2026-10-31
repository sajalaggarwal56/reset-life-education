"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";

interface Hotline {
  name: string;
  number: string;
  tollFree?: string;
  available: string;
}

interface Message {
  sender: "slr" | "student";
  text: string;
  isCrisis?: boolean;
  hotlines?: Hotline[];
}

const starterPrompts = [
  "I'm feeling overwhelmed",
  "I can't focus",
  "Something happened today",
  "I just want to talk",
  "Help me calm down",
  "I'm tired of college routines",
];

export default function SLRPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const updatedMessages: Message[] = [...messages, { sender: "student", text: trimmed }];
    setMessages(updatedMessages);
    setInput("");
    setIsTyping(true);

    try {
      const res = await fetch("/api/slr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      if (!res.ok) {
        const errJson = await res.json().catch(() => null);
        console.error("SLR API Error Response:", errJson || res.statusText);
        setMessages((prev) => [
          ...prev,
          {
            sender: "slr",
            text: "I hear you, and I'm listening. Things might feel noisy or piled up right now. Take your time — what's feeling most on your mind?",
          },
        ]);
        return;
      }

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          sender: "slr",
          text: data.reply,
          isCrisis: data.isCrisis,
          hotlines: data.hotlines,
        },
      ]);
    } catch (err) {
      console.error("Network or fetch error:", err);
      setMessages((prev) => [
        ...prev,
        {
          sender: "slr",
          text: "I hear you. Sometimes it takes talking through the tangle of thoughts to understand what's really bothering us. Take your time — what else feels connected to this?",
        },
      ]);
    } finally {
      setIsTyping(false);
    }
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

        {/* Conversation Box */}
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
          <div className="min-h-[300px] max-h-[520px] overflow-y-auto px-6 py-7 sm:px-8">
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
                {messages.map((message, index) => {
                  const isStudent = message.sender === "student";

                  if (message.isCrisis) {
                    return (
                      <div key={index} className="flex justify-start">
                        <div className="w-full max-w-2xl rounded-2xl border-2 border-red-200 bg-red-50/70 p-5 sm:p-6 text-[#17332F] shadow-sm">
                          <div className="flex items-center gap-2.5 text-red-700">
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-100 text-xs font-bold">!</span>
                            <p className="text-sm font-bold uppercase tracking-wide">Immediate Safety & Support</p>
                          </div>
                          
                          <p className="mt-3 text-sm leading-6 text-[#334155] whitespace-pre-line font-medium">
                            {message.text}
                          </p>

                          {/* Quick action hotline buttons */}
                          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            <a
                              href="tel:14416"
                              className="flex items-center justify-between rounded-xl bg-red-600 px-4 py-3 text-white transition hover:bg-red-700 shadow-sm"
                            >
                              <div className="text-left">
                                <p className="text-xs uppercase tracking-wider text-red-100">Tele-MANAS (24/7)</p>
                                <p className="text-base font-bold">Call 14416</p>
                              </div>
                              <span className="text-lg">📞</span>
                            </a>

                            <a
                              href="tel:18005990019"
                              className="flex items-center justify-between rounded-xl border border-red-300 bg-white px-4 py-3 text-red-800 transition hover:bg-red-50 shadow-sm"
                            >
                              <div className="text-left">
                                <p className="text-xs uppercase tracking-wider text-red-600">KIRAN Helpline</p>
                                <p className="text-base font-bold">1800-599-0019</p>
                              </div>
                              <span className="text-lg">📞</span>
                            </a>
                          </div>

                          <div className="mt-3 flex items-center justify-between pt-2 text-[11px] text-[#64748B]">
                            <span>Govt of India Free Multi-lingual Support</span>
                            <a href="tel:112" className="font-semibold text-red-700 underline hover:text-red-900">
                              Emergency Police/Medical: 112
                            </a>
                          </div>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={index}
                      className={`flex ${isStudent ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-5 py-4 text-sm leading-6 ${
                          isStudent
                            ? "bg-[#0F766E] text-white"
                            : "border border-[#DCE8E5] bg-[#F7FAF9] text-[#365650] whitespace-pre-line"
                        }`}
                      >
                        {message.text}
                      </div>
                    </div>
                  );
                })}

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