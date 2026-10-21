"use client";

import { useState } from "react";
import { addCaseMessageAction, CaseMessage } from "@/app/student/speak-up/actions";

interface CaseCommunicationProps {
  docId: string;
  initialMessages?: CaseMessage[];
  currentRole: "student" | "staff";
  isAnonymous?: boolean;
}

export default function CaseCommunication({
  docId,
  initialMessages = [],
  currentRole,
  isAnonymous = false,
}: CaseCommunicationProps) {
  const [messages, setMessages] = useState<CaseMessage[]>(initialMessages);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || sending) return;

    setSending(true);
    setError("");

    const senderName =
      currentRole === "staff"
        ? "Case Handler"
        : isAnonymous
        ? "Student (Anonymous)"
        : "Student";

    const res = await addCaseMessageAction(docId, currentRole, senderName, input);

    if (res.success && res.messages) {
      setMessages(res.messages);
      setInput("");
    } else {
      setError(res.error || "Failed to send message.");
    }
    setSending(false);
  }

  function formatTime(iso: string) {
    const d = new Date(iso);
    return isNaN(d.getTime())
      ? "Just now"
      : new Intl.DateTimeFormat("en-IN", {
          hour: "numeric",
          minute: "2-digit",
          day: "numeric",
          month: "short",
        }).format(d);
  }

  return (
    <div className="rounded-3xl border border-[#DCE8E5] bg-white p-6 shadow-sm sm:p-7">
      <div className="flex items-center justify-between border-b border-[#E5EEEB] pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            CASE COMMUNICATION
          </p>
          <h2 className="mt-1 text-xl font-semibold text-[#17332F]">
            Protected Channel
          </h2>
        </div>
        <span className="rounded-full bg-[#EAF5F2] px-3 py-1 text-xs font-semibold text-[#0F766E]">
          🔒 End-to-End Scoped
        </span>
      </div>

      {/* Message Thread */}
      <div className="mt-6 max-h-80 space-y-4 overflow-y-auto pr-1">
        {messages.length === 0 ? (
          <div className="rounded-2xl bg-[#F7FAF9] p-6 text-center text-sm text-[#78908B]">
            No messages exchanged yet. Use this channel to ask questions or provide case updates securely.
          </div>
        ) : (
          messages.map((m) => {
            const isMe = m.senderRole === currentRole;
            return (
              <div
                key={m.id}
                className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}
              >
                <div className="mb-1 flex items-center gap-2">
                  <span className="text-xs font-semibold text-[#52716B]">
                    {m.senderName}
                  </span>
                  <span
                    suppressHydrationWarning
                    className="text-[10px] text-[#A2B5B0]"
                  >
                    {formatTime(m.sentAt)}
                  </span>
                </div>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm ${
                    isMe
                      ? "rounded-br-none bg-[#0F766E] text-white"
                      : "rounded-bl-none bg-[#F1F6F4] text-[#17332F]"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{m.text}</p>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Input Box */}
      <form onSubmit={handleSend} className="mt-6 border-t border-[#E5EEEB] pt-4">
        {error && (
          <p className="mb-2 text-xs font-semibold text-red-600">{error}</p>
        )}
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              currentRole === "staff"
                ? "Send an official update to the student..."
                : "Ask a follow-up or provide additional clarification..."
            }
            className="flex-1 rounded-xl border border-[#C9D9D5] bg-[#F7FAF9] px-4 py-3 text-sm text-[#17332F] outline-none transition focus:border-[#0F766E] focus:bg-white"
          />
          <button
            type="submit"
            disabled={sending || !input.trim()}
            className="rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0B5F59] disabled:opacity-50"
          >
            {sending ? "..." : "Send"}
          </button>
        </div>
      </form>
    </div>
  );
}