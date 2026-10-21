"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";

const courseNames: Record<string, string> = {
  EE209: "Control Systems",
  EE201: "Network Theory",
  EE203: "Electrical Machines",
  EE205: "Signals & Systems",
  EE207: "Power Systems",
  HS201: "Professional Communication",
};

const ratingOptions = [
  "Very poor",
  "Poor",
  "Okay",
  "Good",
  "Very good",
];

function OverallSemesterForm() {
  const searchParams = useSearchParams();
  const requestedCode = searchParams.get("code");

  const courseCode =
    requestedCode && courseNames[requestedCode] ? requestedCode : "EE209";

  const [overallExperience, setOverallExperience] = useState("");
  const [workload, setWorkload] = useState("");
  const [timetable, setTimetable] = useState("");
  const [campus, setCampus] = useState("");
  const [support, setSupport] = useState("");
  const [improvement, setImprovement] = useState("");

  const canContinue =
    overallExperience &&
    workload &&
    timetable &&
    campus &&
    support;

  return (
    <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
      <section className="mx-auto max-w-5xl px-6 py-8 sm:px-10 lg:px-16">
        {/* Header */}
        <header className="flex items-center justify-between">
          <Link
            href={`/student/voice/semester/course?code=${courseCode}`}
            className="text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
          >
            ← Back to course feedback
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

        {/* Progress */}
        <section className="mt-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
            SEMESTER FEEDBACK · 2 OF 3
          </p>

          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#DCE8E5]">
            <div className="h-full w-2/3 rounded-full bg-[#0F766E]" />
          </div>
        </section>

        {/* Hero */}
        <section className="mt-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-lg bg-[#EAF5F2] px-3 py-1 text-xs font-semibold text-[#0F766E]">
              OVERALL SEMESTER
            </span>

            <span className="text-sm text-[#78908B]">
              One final reflection
            </span>
          </div>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            How has your semester been?
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#52716B]">
            Now step back from individual courses and think about your
            overall student experience this semester.
          </p>
        </section>

        {/* Overall experience */}
        <section className="mt-12 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            01 · OVERALL EXPERIENCE
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            Overall, how has your semester been?
          </h2>

          <div className="mt-6 grid gap-2 sm:grid-cols-5">
            {ratingOptions.map((rating) => (
              <button
                type="button"
                key={rating}
                onClick={() => setOverallExperience(rating)}
                className={`rounded-xl border px-4 py-3 text-sm font-medium transition ${
                  overallExperience === rating
                    ? "border-[#0F766E] bg-[#EAF5F2] text-[#0F766E]"
                    : "border-[#DCE8E5] bg-white text-[#52716B] hover:border-[#B8D2CC]"
                }`}
              >
                {rating}
              </button>
            ))}
          </div>
        </section>

        {/* Academic experience */}
        <section className="mt-6 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            02 · ACADEMIC EXPERIENCE
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            How did the academic experience feel?
          </h2>

          {/* Workload */}
          <div className="mt-8">
            <label className="text-sm font-semibold">
              How was your overall academic workload?
            </label>

            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              {["Too light", "About right", "Too heavy"].map((option) => (
                <button
                  type="button"
                  key={option}
                  onClick={() => setWorkload(option)}
                  className={`rounded-xl border px-4 py-3 text-sm font-medium transition ${
                    workload === option
                      ? "border-[#0F766E] bg-[#EAF5F2] text-[#0F766E]"
                      : "border-[#DCE8E5] bg-white text-[#52716B] hover:border-[#B8D2CC]"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Timetable */}
          <div className="mt-9">
            <label className="text-sm font-semibold">
              How would you rate the timetable and scheduling?
            </label>

            <div className="mt-4 grid gap-2 sm:grid-cols-5">
              {ratingOptions.map((rating) => (
                <button
                  type="button"
                  key={rating}
                  onClick={() => setTimetable(rating)}
                  className={`rounded-xl border px-4 py-3 text-sm font-medium transition ${
                    timetable === rating
                      ? "border-[#0F766E] bg-[#EAF5F2] text-[#0F766E]"
                      : "border-[#DCE8E5] bg-white text-[#52716B] hover:border-[#B8D2CC]"
                  }`}
                >
                  {rating}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Campus experience */}
        <section className="mt-6 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            03 · CAMPUS EXPERIENCE
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            How has campus life been?
          </h2>

          {/* Campus */}
          <div className="mt-8">
            <label className="text-sm font-semibold">
              How would you rate your overall campus experience?
            </label>

            <div className="mt-4 grid gap-2 sm:grid-cols-5">
              {ratingOptions.map((rating) => (
                <button
                  type="button"
                  key={rating}
                  onClick={() => setCampus(rating)}
                  className={`rounded-xl border px-4 py-3 text-sm font-medium transition ${
                    campus === rating
                      ? "border-[#0F766E] bg-[#EAF5F2] text-[#0F766E]"
                      : "border-[#DCE8E5] bg-white text-[#52716B] hover:border-[#B8D2CC]"
                  }`}
                >
                  {rating}
                </button>
              ))}
            </div>
          </div>

          {/* Support */}
          <div className="mt-9">
            <label className="text-sm font-semibold">
              How would you rate student support services?
            </label>

            <div className="mt-4 grid gap-2 sm:grid-cols-5">
              {ratingOptions.map((rating) => (
                <button
                  type="button"
                  key={rating}
                  onClick={() => setSupport(rating)}
                  className={`rounded-xl border px-4 py-3 text-sm font-medium transition ${
                    support === rating
                      ? "border-[#0F766E] bg-[#EAF5F2] text-[#0F766E]"
                      : "border-[#DCE8E5] bg-white text-[#52716B] hover:border-[#B8D2CC]"
                  }`}
                >
                  {rating}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Improvement */}
        <section className="mt-6 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            04 · YOUR VOICE
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            What is one thing your institution could improve?
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#647D78]">
            This can be about academics, campus life, facilities, support,
            administration, or anything else that matters to you.
          </p>

          <textarea
            value={improvement}
            onChange={(event) => setImprovement(event.target.value)}
            placeholder="What would make student life better?"
            rows={6}
            className="mt-6 w-full resize-none rounded-2xl border border-[#DCE8E5] bg-[#FBFDFC] px-4 py-3 text-sm leading-6 outline-none transition placeholder:text-[#9AAEAA] focus:border-[#0F766E] focus:ring-2 focus:ring-[#D9EEEA]"
          />
        </section>

        {/* Privacy */}
        <section className="mt-6 flex gap-4 rounded-3xl border border-[#DCE8E5] bg-white p-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF5F2] text-sm text-[#0F766E]">
            🔒
          </div>

          <div>
            <p className="font-semibold text-[#24443F]">
              Your feedback should lead to understanding, not exposure.
            </p>

            <p className="mt-1 text-sm leading-6 text-[#647D78]">
              Your institution receives feedback according to its configured
              privacy rules. Your private journal and individual wellbeing
              information are not part of this submission.
            </p>
          </div>
        </section>

        {/* Continue */}
        <section className="mt-8 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href={`/student/voice/semester/course?code=${courseCode}`}
            className="text-center text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
          >
            ← Back to course feedback
          </Link>

          <Link
            href={
              canContinue
                ? `/student/voice/semester/review?code=${courseCode}`
                : "#"
            }
            onClick={(event) => {
              if (!canContinue) {
                event.preventDefault();
              }
            }}
            className={`inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-sm font-semibold transition ${
              canContinue
                ? "bg-[#0F766E] text-white hover:bg-[#0B5F59]"
                : "cursor-not-allowed bg-[#DCE8E5] text-[#8AA19C]"
            }`}
          >
            Review your feedback →
          </Link>
        </section>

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

export default function OverallSemesterPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#F7FAF9] px-6 py-20 text-center text-[#17332F]">
          <p className="text-[#647D78]">Loading semester feedback...</p>
        </main>
      }
    >
      <OverallSemesterForm />
    </Suspense>
  );
}