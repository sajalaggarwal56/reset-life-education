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

const supportOptions = [
  "Very difficult",
  "Difficult",
  "Okay",
  "Easy",
  "Very easy",
];

const areas = [
  "Academics",
  "Faculty",
  "Exams & assessment",
  "Campus facilities",
  "Hostel",
  "Administration",
  "Student support",
  "Campus safety",
  "Career & placements",
  "Student activities",
];

export default function MonthlyPulsePage() {
  const [overall, setOverall] = useState("");
  const [academicWorkload, setAcademicWorkload] = useState("");
  const [teaching, setTeaching] = useState("");
  const [support, setSupport] = useState("");
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [improving, setImproving] = useState("");
  const [attention, setAttention] = useState("");
  const [suggestion, setSuggestion] = useState("");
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
              MONTHLY PULSE COMPLETE
            </p>

            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Thank you for taking the time.
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[#52716B]">
              Your monthly feedback has been recorded. A deeper view like
              this helps your institution understand patterns in student
              experience and identify where attention may be needed.
            </p>

            <div className="mt-8 rounded-2xl bg-[#EAF5F2] p-5 text-left">
              <p className="font-semibold text-[#24443F]">
                Your response follows the configured privacy rules.
              </p>

              <p className="mt-2 text-sm leading-6 text-[#52716B]">
                Your participation is recorded separately from what you say.
                Your private journal and individual wellbeing information are
                not included in this feedback.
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
              MONTHLY PULSE
            </p>

            <p className="text-xs text-[#78908B]">
              About 5 minutes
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
              Monthly experience review
            </span>
          </div>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Take a deeper look.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#52716B]">
            Think about your experience over the past month — academically,
            on campus, with teaching and support, and in the areas that matter
            most to student life.
          </p>
        </section>

        {/* Overall */}
        <section className="mt-10 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">

          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            01 · OVERALL EXPERIENCE
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            How would you describe your experience this month?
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

        {/* Academic workload */}
        <section className="mt-6 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">

          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            02 · ACADEMIC EXPERIENCE
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            How has your academic workload felt?
          </h2>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {workloadOptions.map((option) => (
              <button
                type="button"
                key={option}
                onClick={() => setAcademicWorkload(option)}
                className={`rounded-xl border px-4 py-4 text-sm font-medium transition ${
                  academicWorkload === option
                    ? "border-[#0F766E] bg-[#EAF5F2] text-[#0F766E]"
                    : "border-[#DCE8E5] bg-white text-[#52716B] hover:bg-[#F7FAF9]"
                }`}
              >
                {option}
              </button>
            ))}
          </div>

        </section>

        {/* Teaching */}
        <section className="mt-6 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">

          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            03 · TEACHING
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            How would you rate the teaching experience recently?
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#647D78]">
            Think about clarity, pace, explanation, engagement, and support
            with doubts.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-5">
            {ratingOptions.map((option) => (
              <button
                type="button"
                key={option}
                onClick={() => setTeaching(option)}
                className={`rounded-xl border px-4 py-4 text-sm font-medium transition ${
                  teaching === option
                    ? "border-[#0F766E] bg-[#EAF5F2] text-[#0F766E]"
                    : "border-[#DCE8E5] bg-white text-[#52716B] hover:bg-[#F7FAF9]"
                }`}
              >
                {option}
              </button>
            ))}
          </div>

        </section>

        {/* Support */}
        <section className="mt-6 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">

          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            04 · STUDENT SUPPORT
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            How easy is it to get the support you need?
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#647D78]">
            Consider academic support, administration, counselling,
            student services, or other support available on campus.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-5">
            {supportOptions.map((option) => (
              <button
                type="button"
                key={option}
                onClick={() => setSupport(option)}
                className={`rounded-xl border px-4 py-4 text-sm font-medium transition ${
                  support === option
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
            05 · AREAS THAT MATTER
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            Which areas have affected your experience this month?
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#647D78]">
            Select anything that feels relevant. You can choose more than one.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {areas.map((area) => (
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

        {/* Improving */}
        <section className="mt-6 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">

          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            06 · WHAT IS WORKING?
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            What has improved or worked well recently?
            <span className="ml-2 text-sm font-normal text-[#78908B]">
              Optional
            </span>
          </h2>

          <textarea
            value={improving}
            onChange={(event) => setImproving(event.target.value)}
            placeholder="Tell us about something your campus is doing well..."
            className="mt-5 min-h-32 w-full resize-y rounded-2xl border border-[#DCE8E5] bg-[#FBFDFC] p-4 text-sm text-[#17332F] outline-none transition placeholder:text-[#9AAEA9] focus:border-[#0F766E] focus:ring-2 focus:ring-[#EAF5F2]"
          />

        </section>

        {/* Attention */}
        <section className="mt-6 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">

          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            07 · WHAT NEEDS ATTENTION?
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            What should your institution understand better?
            <span className="ml-2 text-sm font-normal text-[#78908B]">
              Optional
            </span>
          </h2>

          <textarea
            value={attention}
            onChange={(event) => setAttention(event.target.value)}
            placeholder="Share a recurring problem, concern, or experience that needs attention..."
            className="mt-5 min-h-32 w-full resize-y rounded-2xl border border-[#DCE8E5] bg-[#FBFDFC] p-4 text-sm text-[#17332F] outline-none transition placeholder:text-[#9AAEA9] focus:border-[#0F766E] focus:ring-2 focus:ring-[#EAF5F2]"
          />

        </section>

        {/* Suggestion */}
        <section className="mt-6 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">

          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            08 · YOUR VOICE
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            If you could change one thing, what would it be?
            <span className="ml-2 text-sm font-normal text-[#78908B]">
              Optional
            </span>
          </h2>

          <textarea
            value={suggestion}
            onChange={(event) => setSuggestion(event.target.value)}
            placeholder="What is one change that could make student life better?"
            className="mt-5 min-h-32 w-full resize-y rounded-2xl border border-[#DCE8E5] bg-[#FBFDFC] p-4 text-sm text-[#17332F] outline-none transition placeholder:text-[#9AAEA9] focus:border-[#0F766E] focus:ring-2 focus:ring-[#EAF5F2]"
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
                Participation and response content are handled separately.
                Your private journal and individual wellbeing information
                are not included in this feedback.
              </p>
            </div>

          </div>

        </section>

        {/* Submit */}
        <section className="mt-6 flex flex-col gap-4 border-t border-[#DCE8E5] pt-7 sm:flex-row sm:items-center sm:justify-between">

          <p className="max-w-xl text-sm text-[#78908B]">
            Your monthly response helps your institution see patterns over
            time rather than relying only on end-of-semester feedback.
          </p>

          <button
            type="button"
            disabled={!overall || !academicWorkload || !teaching || !support}
            onClick={() => setSubmitted(true)}
            className={`inline-flex shrink-0 items-center justify-center rounded-xl px-7 py-3.5 text-sm font-semibold transition ${
              overall && academicWorkload && teaching && support
                ? "bg-[#0F766E] text-white hover:bg-[#0B5F59]"
                : "cursor-not-allowed bg-[#DCE8E5] text-[#78908B]"
            }`}
          >
            Submit monthly pulse →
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