"use client";

import Link from "next/link";
import { useState } from "react";

const categories = [
  "Academics",
  "Campus facilities",
  "Hostel & mess",
  "Student support",
  "Campus life",
  "Career & placements",
  "Administration",
  "Something else",
];

export default function SuggestionsPage() {
  const [category, setCategory] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
        <section className="mx-auto flex min-h-screen max-w-4xl items-center justify-center px-6 py-12 sm:px-10">
          <div className="w-full rounded-3xl border border-[#DCE8E5] bg-white px-7 py-12 text-center shadow-sm sm:px-12">
            
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF5F2] text-2xl font-semibold text-[#0F766E]">
              ✓
            </div>

            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
              SUGGESTION RECEIVED
            </p>

            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Thanks for sharing.
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[#52716B]">
              Your suggestion has been recorded. Small ideas from students can
              help make campus life better.
            </p>

            <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-[#CFE3DE] bg-[#EAF5F2] p-5 text-left">
              <p className="font-semibold text-[#24443F]">
                Your suggestion follows the configured privacy rules.
              </p>

              <p className="mt-2 text-sm leading-6 text-[#52716B]">
                Suggestions are handled according to your institution&apos;s
                feedback settings. Your private journal and individual
                wellbeing information are not part of this submission.
              </p>
            </div>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/student/voice"
                className="inline-flex items-center justify-center rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0B5F59]"
              >
                Back to Student Voice
              </Link>

              <Link
                href="/student"
                className="inline-flex items-center justify-center rounded-xl border border-[#C9D9D5] bg-white px-5 py-3 text-sm font-semibold text-[#24443F] transition hover:bg-[#F1F6F4]"
              >
                Back to your space
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
      <section className="mx-auto max-w-5xl px-6 py-8 sm:px-10 lg:px-16">

        {/* Header */}
        <header className="flex items-center justify-between">
          <Link
            href="/student/voice"
            className="text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
          >
            ← Back to Student Voice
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
        <section className="mt-14 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
            SUGGESTIONS
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            What could make student life better?
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#52716B]">
            Have an idea for your campus? Share it here. It could be something
            small, something ambitious, or simply something you think your
            institution should consider.
          </p>
        </section>

        {/* Suggestion form */}
        <section className="mt-10 rounded-3xl border border-[#DCE8E5] bg-white p-6 shadow-sm sm:p-8">

          {/* Category */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              01 · CATEGORY
            </p>

            <h2 className="mt-2 text-xl font-semibold">
              What area does your suggestion relate to?
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#647D78]">
              Choose the area that feels closest.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              {categories.map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`rounded-full border px-4 py-2.5 text-sm font-medium transition ${
                    category === item
                      ? "border-[#0F766E] bg-[#EAF5F2] text-[#0F766E]"
                      : "border-[#DCE8E5] bg-white text-[#52716B] hover:border-[#B8D2CC] hover:bg-[#F1F6F4]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Suggestion */}
          <div className="mt-10">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                  02 · YOUR IDEA
                </p>

                <h2 className="mt-2 text-xl font-semibold">
                  What would you like your institution to consider?
                </h2>
              </div>

              <span className="hidden text-sm text-[#78908B] sm:block">
                Your voice matters
              </span>
            </div>

            <textarea
              value={suggestion}
              onChange={(event) => setSuggestion(event.target.value)}
              placeholder="Share your suggestion in your own words..."
              rows={7}
              maxLength={1000}
              className="mt-5 w-full resize-none rounded-2xl border border-[#CFE3DE] bg-[#FCFEFD] px-5 py-4 text-sm leading-6 text-[#17332F] outline-none transition placeholder:text-[#9AAFA9] focus:border-[#0F766E] focus:ring-2 focus:ring-[#EAF5F2]"
            />

            <div className="mt-2 flex justify-end">
              <span className="text-xs text-[#78908B]">
                {suggestion.length}/1000
              </span>
            </div>
          </div>

          {/* Privacy */}
          <div className="mt-8 flex gap-4 rounded-2xl border border-[#CFE3DE] bg-[#EAF5F2] p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-sm text-[#0F766E]">
              🔒
            </div>

            <div>
              <p className="font-semibold text-[#24443F]">
                Your suggestion follows the configured privacy rules.
              </p>

              <p className="mt-1 text-sm leading-6 text-[#52716B]">
                Participation and suggestion content are handled separately.
                Your private journal and individual wellbeing information are
                not included in this submission.
              </p>
            </div>
          </div>

          {/* Submit */}
          <div className="mt-8 flex flex-col gap-4 border-t border-[#DCE8E5] pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-6 text-[#78908B]">
              You can share one idea at a time. There is no need to have a
              perfect solution.
            </p>

            <button
              type="button"
              disabled={!category || !suggestion.trim()}
              onClick={() => setSubmitted(true)}
              className={`inline-flex shrink-0 items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold transition ${
                category && suggestion.trim()
                  ? "bg-[#0F766E] text-white hover:bg-[#0B5F59]"
                  : "cursor-not-allowed bg-[#DCE8E5] text-[#78908B]"
              }`}
            >
              Submit suggestion →
            </button>
          </div>
        </section>

        {/* What happens next */}
        <section className="mt-6 rounded-3xl border border-[#DCE8E5] bg-white p-6 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            WHAT HAPPENS NEXT?
          </p>

          <h2 className="mt-2 text-xl font-semibold">
            Your idea can become part of the bigger campus picture.
          </h2>

          <p className="mt-2 max-w-3xl text-sm leading-6 text-[#647D78]">
            Suggestions can be reviewed alongside other student feedback to
            help institutions understand recurring needs and decide where
            action may be useful.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-[#F1F6F4] p-5">
              <p className="text-sm font-semibold text-[#0F766E]">
                01
              </p>

              <p className="mt-2 font-semibold">
                You share
              </p>

              <p className="mt-1 text-sm leading-6 text-[#647D78]">
                A student idea or improvement.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F1F6F4] p-5">
              <p className="text-sm font-semibold text-[#0F766E]">
                02
              </p>

              <p className="mt-2 font-semibold">
                Institution understands
              </p>

              <p className="mt-1 text-sm leading-6 text-[#647D78]">
                Patterns can emerge across student experiences.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F1F6F4] p-5">
              <p className="text-sm font-semibold text-[#0F766E]">
                03
              </p>

              <p className="mt-2 font-semibold">
                Action can follow
              </p>

              <p className="mt-1 text-sm leading-6 text-[#647D78]">
                Useful ideas can contribute to campus improvement.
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