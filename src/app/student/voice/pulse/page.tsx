"use client";

import Link from "next/link";
import { useState } from "react";

const ratingOptions = [
  "Very poor",
  "Poor",
  "Okay",
  "Good",
  "Very good",
];

const workloadOptions = [
  "Too light",
  "About right",
  "Too heavy",
];

const campusAreas = [
  "Academics",
  "Faculty",
  "Campus facilities",
  "Hostel",
  "Administration",
  "Student support",
  "Campus safety",
];

export default function PulsePage() {
  const [overall, setOverall] = useState("");
  const [workload, setWorkload] = useState("");
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleArea = (area: string) => {
    setSelectedAreas((current) =>
      current.includes(area)
        ? current.filter((item) => item !== area)
        : [...current, area]
    );
  };

  if (submitted) {
    return (
      <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
        <section className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-12 sm:px-10">

          <div className="rounded-3xl border border-[#CFE3DE] bg-white p-8 text-center shadow-sm sm:p-12">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF5F2] text-2xl font-semibold text-[#0F766E]">
              ✓
            </div>

            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
              PULSE COMPLETE
            </p>

            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Thanks for sharing.
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[#52716B]">
              Your 15-day pulse has been recorded. Small, regular pieces of
              feedback help your institution understand how student experience
              is changing over time.
            </p>

            <div className="mt-8 rounded-2xl bg-[#EAF5F2] p-5 text-left">
              <p className="font-semibold text-[#24443F]">
                Your response follows the configured privacy rules.
              </p>

              <p className="mt-2 text-sm leading-6 text-[#52716B]">
                Your private journal and individual wellbeing information are
                not part of this feedback submission.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/student/voice"
                className="inline-flex items-center justify-center rounded-xl bg-[#0F766E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0B5F59]"
              >
                Back to Student Voice
              </Link>

              <Link
                href="/student"
                className="inline-flex items-center justify-center rounded-xl border border-[#C9D9D5] bg-white px-6 py-3 text-sm font-semibold text-[#52716B] transition hover:bg-[#F1F6F4]"
              >
                Back to your space
              </Link>
            </div>

          </div>

          <p className="mt-8 text-center text-sm text-[#78908B]">
            Re-Set Life Education · Your wellbeing. Your voice. Your campus.
          </p>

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

        {/* Progress */}
        <section className="mt-12">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
              15-DAY PULSE
            </p>

            <p className="text-xs text-[#78908B]">
              About 2–3 minutes
            </p>
          </div>

          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#DCE8E5]">
            <div className="h-full w-1/2 rounded-full bg-[#0F766E]" />
          </div>
        </section>

        {/* Hero */}
        <section className="mt-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-lg bg-[#EAF5F2] px-3 py-1 text-xs font-semibold text-[#0F766E]">
              STUDENT VOICE
            </span>

            <span className="text-sm text-[#78908B]">
              Quick campus pulse
            </span>
          </div>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            How has campus been lately?
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#52716B]">
            A short check-in about your recent academic and campus
            experience. Share what is working, what has been difficult,
            and what may need attention.
          </p>
        </section>

        {/* Overall experience */}
        <section className="mt-10 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">

          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            01 · OVERALL EXPERIENCE
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            How has your recent campus experience been?
          </h2>

          <div className="mt-6 grid gap-3 sm:grid-cols-5">
            {ratingOptions.map((option) => (
              <button
                type="button"
                key={option}
                onClick={() => setOverall(option)}
                className={`rounded-xl border px-4 py-4 text-sm font-medium transition ${
                  overall === option
                    ? "border-[#0F766E] bg-[#EAF5F2] text-[#0F766E]"
                    : "border-[#DCE8E5] bg-white text-[#52716B] hover:bg-[#F7FAF9]"
                }`}
              >
                {option}
              </button>
            ))}
          </div>

        </section>

        {/* Workload */}
        <section className="mt-6 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">

          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            02 · ACADEMIC EXPERIENCE
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            How has your academic workload felt recently?
          </h2>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {workloadOptions.map((option) => (
              <button
                type="button"
                key={option}
                onClick={() => setWorkload(option)}
                className={`rounded-xl border px-4 py-4 text-sm font-medium transition ${
                  workload === option
                    ? "border-[#0F766E] bg-[#EAF5F2] text-[#0F766E]"
                    : "border-[#DCE8E5] bg-white text-[#52716B] hover:bg-[#F7FAF9]"
                }`}
              >
                {option}
              </button>
            ))}
          </div>

        </section>

        {/* Areas */}
        <section className="mt-6 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">

          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            03 · WHAT MATTERS RIGHT NOW?
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            Which areas have stood out recently?
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#647D78]">
            Select anything that feels relevant. You can choose more than one.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {campusAreas.map((area) => (
              <button
                type="button"
                key={area}
                onClick={() => toggleArea(area)}
                className={`rounded-full border px-4 py-2.5 text-sm font-medium transition ${
                  selectedAreas.includes(area)
                    ? "border-[#0F766E] bg-[#EAF5F2] text-[#0F766E]"
                    : "border-[#DCE8E5] bg-white text-[#52716B] hover:bg-[#F7FAF9]"
                }`}
              >
                {area}
              </button>
            ))}
          </div>

        </section>

        {/* Optional comment */}
        <section className="mt-6 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">

          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            04 · YOUR VOICE
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            Anything your campus should know?
            <span className="ml-2 text-sm font-normal text-[#78908B]">
              Optional
            </span>
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#647D78]">
            Tell us about something that has been working well, something
            that could be better, or something you think deserves attention.
          </p>

          <textarea
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            placeholder="Share anything you'd like your institution to understand..."
            className="mt-5 min-h-36 w-full resize-y rounded-2xl border border-[#DCE8E5] bg-[#FBFDFC] p-4 text-sm text-[#17332F] outline-none transition placeholder:text-[#9AAEA9] focus:border-[#0F766E] focus:ring-2 focus:ring-[#EAF5F2]"
          />

        </section>

        {/* Privacy */}
        <section className="mt-6 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-7">

          <div className="flex gap-4">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-sm text-[#0F766E]">
              🔒
            </div>

            <div>
              <p className="font-semibold text-[#24443F]">
                Your feedback follows the configured privacy rules.
              </p>

              <p className="mt-2 text-sm leading-6 text-[#52716B]">
                Participation and feedback content are handled separately.
                Your private journal and individual wellbeing information
                are not included in this pulse.
              </p>
            </div>

          </div>

        </section>

        {/* Submit */}
        <section className="mt-6 flex flex-col gap-4 border-t border-[#DCE8E5] pt-7 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-sm text-[#78908B]">
            Your responses help build a clearer picture of student experience.
          </p>

          <button
            type="button"
            disabled={!overall || !workload}
            onClick={() => setSubmitted(true)}
            className={`inline-flex shrink-0 items-center justify-center rounded-xl px-7 py-3.5 text-sm font-semibold transition ${
              overall && workload
                ? "bg-[#0F766E] text-white hover:bg-[#0B5F59]"
                : "cursor-not-allowed bg-[#DCE8E5] text-[#78908B]"
            }`}
          >
            Submit pulse →
          </button>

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