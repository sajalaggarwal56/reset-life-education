"use client";

import { useState } from "react";
import Link from "next/link";

type JournalEntry = {
  id: number;
  date: string;
  title: string;
  content: string;
};

const initialEntries: JournalEntry[] = [
  {
    id: 1,
    date: "Today",
    title: "A lot on my mind",
    content:
      "There has been a lot going on with academics lately. I think I need to slow down and focus on one thing at a time.",
  },
  {
    id: 2,
    date: "Yesterday",
    title: "A better day",
    content:
      "Today felt a little easier. I got some work done and had some time to myself in the evening.",
  },
];

export default function JournalPage() {
  const [entries, setEntries] = useState<JournalEntry[]>(initialEntries);
  const [isWriting, setIsWriting] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const saveEntry = () => {
    if (!content.trim()) return;

    const newEntry: JournalEntry = {
      id: Date.now(),
      date: "Just now",
      title: title.trim() || "Untitled reflection",
      content: content.trim(),
    };

    setEntries((current) => [newEntry, ...current]);
    setTitle("");
    setContent("");
    setIsWriting(false);
  };

  return (
    <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
      <section className="mx-auto max-w-6xl px-6 py-8 sm:px-10 lg:px-16">

        {/* Header */}
        <header className="flex items-center justify-between">
          <Link
            href="/student/reset"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
          >
            ← Back to Re-Set
          </Link>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F766E] text-lg font-semibold text-white">
              R
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-semibold">
                Re-Set Life
              </p>
              <p className="text-xs text-[#78908B]">
                Education
              </p>
            </div>
          </div>
        </header>

        {/* Hero */}
        <section className="mt-12">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
            PRIVATE JOURNAL
          </p>

          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Your thoughts,
            <br />
            your space.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#52716B]">
            Write about whatever is on your mind. There is no right way to
            journal, and you do not have to share anything you write here.
          </p>
        </section>

        {/* Privacy message */}
        <section className="mt-8 flex gap-4 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-[#0F766E]">
            ✓
          </div>

          <div>
            <p className="font-semibold text-[#24443F]">
              This journal is private.
            </p>

            <p className="mt-1 text-sm leading-6 text-[#647D78]">
              Your journal is personal and is not visible to your institution.
              SLR cannot access your journal unless you explicitly give it
              permission later.
            </p>
          </div>
        </section>

        {/* New entry */}
        <section className="mt-8">
          {!isWriting ? (
            <button
              type="button"
              onClick={() => setIsWriting(true)}
              className="group block w-full rounded-3xl border border-[#CFE3DE] bg-white p-7 text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-9"
            >
              <div className="flex items-center justify-between gap-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                    NEW ENTRY
                  </p>

                  <h2 className="mt-2 text-2xl font-semibold">
                    What&apos;s on your mind?
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-[#647D78]">
                    Take a few minutes to put your thoughts into words.
                  </p>
                </div>

                <span className="hidden text-sm font-semibold text-[#0F766E] sm:block">
                  Start writing →
                </span>
              </div>
            </button>
          ) : (
            <div className="rounded-3xl border border-[#CFE3DE] bg-white p-7 shadow-sm sm:p-9">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                    NEW ENTRY
                  </p>

                  <h2 className="mt-2 text-2xl font-semibold">
                    Take your time.
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setIsWriting(false);
                    setTitle("");
                    setContent("");
                  }}
                  className="text-sm font-semibold text-[#78908B] transition hover:text-[#0F766E]"
                >
                  Cancel
                </button>
              </div>

              <input
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Give this entry a title (optional)"
                className="mt-7 w-full border-b border-[#DCE8E5] bg-transparent pb-4 text-lg font-semibold outline-none placeholder:text-[#A1B5B0] focus:border-[#0F766E]"
              />

              <textarea
                value={content}
                onChange={(event) => setContent(event.target.value)}
                placeholder="Write whatever feels useful today..."
                rows={10}
                className="mt-6 w-full resize-none rounded-2xl border border-[#DCE8E5] bg-[#F7FAF9] p-5 text-sm leading-7 text-[#17332F] outline-none placeholder:text-[#9AAFAC] focus:border-[#0F766E]"
              />

              <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-5 text-[#78908B]">
                  Your entry stays in your private journal.
                </p>

                <button
                  type="button"
                  onClick={saveEntry}
                  disabled={!content.trim()}
                  className="rounded-xl bg-[#0F766E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0B5F59] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Save entry
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Previous entries */}
        <section className="mt-10">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                YOUR JOURNAL
              </p>

              <h2 className="mt-2 text-2xl font-semibold">
                Previous reflections
              </h2>
            </div>

            <p className="text-sm text-[#78908B]">
              {entries.length} entries
            </p>
          </div>

          <div className="mt-5 space-y-3">
            {entries.map((entry) => (
              <article
                key={entry.id}
                className="rounded-3xl border border-[#DCE8E5] bg-white p-6 shadow-sm"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#78908B]">
                      {entry.date}
                    </p>

                    <h3 className="mt-2 text-lg font-semibold">
                      {entry.title}
                    </h3>
                  </div>

                  <span className="w-fit rounded-full bg-[#F1F6F4] px-3 py-1 text-xs font-medium text-[#52716B]">
                    Private
                  </span>
                </div>

                <p className="mt-4 max-w-3xl text-sm leading-7 text-[#647D78]">
                  {entry.content}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* SLR permission */}
        <section className="mt-10 rounded-3xl border border-[#DCE8E5] bg-white p-7 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F1F6F4] text-[#0F766E]">
              ✦
            </div>

            <div>
              <p className="font-semibold text-[#24443F]">
                SLR access is your choice.
              </p>

              <p className="mt-1 max-w-2xl text-sm leading-6 text-[#647D78]">
                SLR does not automatically read your journal. If you ever want
                help reflecting on something you wrote, you can explicitly
                choose to give SLR access.
              </p>

              <p className="mt-4 text-xs font-medium text-[#78908B]">
                Current status: SLR access is off
              </p>
            </div>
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