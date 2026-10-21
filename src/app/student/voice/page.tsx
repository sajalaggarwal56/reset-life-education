"use client";

import Link from "next/link";

const voiceOptions = [
  {
    label: "15-DAY PULSE",
    title: "How has campus been lately?",
    description:
      "A quick pulse to share what's been working, what's been difficult, and what needs attention.",
    meta: "About 2–3 minutes",
    href: "/student/voice/pulse",
    accent: "teal",
  },
  {
    label: "MONTHLY PULSE",
    title: "Take a deeper look.",
    description:
      "Share a little more about your recent academic, campus, and student experience.",
    meta: "About 5 minutes",
    href: "/student/voice/monthly",
    accent: "teal",
  },
  {
    label: "SEMESTER FEEDBACK",
    title: "Your course and teaching feedback.",
    description:
      "Complete your required semester feedback for courses, teachers, and your overall semester experience.",
    meta: "Required",
    href: "/student/voice/semester",
    accent: "warm",
  },
  {
    label: "SUGGESTIONS",
    title: "Have an idea?",
    description:
      "Share a suggestion whenever you see something that could make student life or campus better.",
    meta: "Anytime",
    href: "/student/voice/suggestions",
    accent: "teal",
  },
];

export default function StudentVoicePage() {
  return (
    <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
      <section className="mx-auto max-w-6xl px-6 py-8 sm:px-10 lg:px-16">

        {/* Header */}
        <header className="flex items-center justify-between">
          <Link
            href="/student"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
          >
            ← Back to your space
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
            STUDENT VOICE
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Your experience
            <br />
            should count.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#52716B]">
            Share what&apos;s working, what could be better, and what your
            campus should know. Your feedback helps institutions understand
            student experience throughout the year.
          </p>
        </section>

        {/* Intro / privacy */}
        <section className="mt-10 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-7 sm:p-9">
          <div className="flex gap-5">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-lg text-[#0F766E]">
              💬
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                YOUR VOICE
              </p>

              <h2 className="mt-2 text-xl font-semibold">
                Feedback throughout the year.
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#52716B]">
                Some feedback is quick and recurring. Some is more detailed.
                Some can be shared whenever you have an idea. Each type helps
                build a clearer picture of student experience.
              </p>
            </div>

          </div>
        </section>

        {/* Feedback options */}
        <section className="mt-10">

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              SHARE YOUR EXPERIENCE
            </p>

            <h2 className="mt-2 text-2xl font-semibold">
              What would you like to share?
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#647D78]">
              Choose the type of feedback you want to give. You can return
              here whenever another feedback cycle becomes available.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">

            {voiceOptions.map((option) => (
              <Link
                key={option.title}
                href={option.href}
                className="group block rounded-3xl border border-[#DCE8E5] bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#B8D2CC] hover:shadow-md sm:p-7"
              >
                <div className="flex items-start justify-between gap-5">

                  <div className="flex min-w-0 gap-4">

                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                        option.accent === "warm"
                          ? "bg-[#FFF3EF] text-[#9A5B4D]"
                          : "bg-[#EAF5F2] text-[#0F766E]"
                      }`}
                    >
                      {option.accent === "warm" ? "✓" : "•"}
                    </div>

                    <div>
                      <p
                        className={`text-xs font-semibold uppercase tracking-[0.14em] ${
                          option.accent === "warm"
                            ? "text-[#9A5B4D]"
                            : "text-[#0F766E]"
                        }`}
                      >
                        {option.label}
                      </p>

                      <h3 className="mt-2 text-lg font-semibold text-[#17332F]">
                        {option.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-[#647D78]">
                        {option.description}
                      </p>

                      <p className="mt-4 text-xs font-medium text-[#78908B]">
                        {option.meta}
                      </p>
                    </div>

                  </div>

                  <span className="shrink-0 text-lg font-semibold text-[#0F766E] transition group-hover:translate-x-1">
                    →
                  </span>

                </div>
              </Link>
            ))}

          </div>
        </section>

        {/* Participation / privacy explanation */}
        <section className="mt-8 grid gap-4 sm:grid-cols-2">

          <div className="rounded-3xl border border-[#DCE8E5] bg-white p-6">
            <div className="flex gap-4">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F1F6F4] text-sm font-semibold text-[#0F766E]">
                ✓
              </div>

              <div>
                <p className="font-semibold text-[#24443F]">
                  Your participation is separate from your response.
                </p>

                <p className="mt-1 text-sm leading-6 text-[#647D78]">
                  When a feedback cycle is required, the system can record
                  whether you completed it without automatically exposing
                  what you said.
                </p>
              </div>

            </div>
          </div>

          <div className="rounded-3xl border border-[#DCE8E5] bg-white p-6">
            <div className="flex gap-4">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF5F2] text-sm font-semibold text-[#0F766E]">
                🔒
              </div>

              <div>
                <p className="font-semibold text-[#24443F]">
                  Your feedback follows the configured privacy rules.
                </p>

                <p className="mt-1 text-sm leading-6 text-[#647D78]">
                  Feedback visibility depends on the type of feedback and
                  your institution&apos;s configured privacy settings.
                </p>
              </div>

            </div>
          </div>

        </section>

        {/* Feedback history */}
        <section className="mt-5">
          <Link
            href="/student/voice/history"
            className="group block rounded-3xl border border-[#DCE8E5] bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#B8D2CC] hover:shadow-md"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                  YOUR ACTIVITY
                </p>

                <h2 className="mt-1 text-lg font-semibold">
                  Feedback history
                </h2>

                <p className="mt-1 text-sm leading-6 text-[#647D78]">
                  See feedback cycles you have completed and suggestions
                  you have shared.
                </p>
              </div>

              <span className="shrink-0 text-sm font-semibold text-[#0F766E] transition group-hover:translate-x-1">
                View history →
              </span>

            </div>
          </Link>
        </section>

        {/* Campus Loop connection */}
        <section className="mt-8 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-7 sm:p-9">

          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            WHAT HAPPENS NEXT?
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            Your feedback should lead somewhere.
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#52716B]">
            Re-Set Life helps institutions identify recurring themes,
            understand student experience, and turn meaningful feedback
            into action.
          </p>

          <div className="mt-5 rounded-2xl bg-white p-5">
            <p className="text-sm font-semibold text-[#24443F]">
              You Shared → We Acted
            </p>

            <p className="mt-1 text-sm leading-6 text-[#647D78]">
              When your institution responds to student feedback, you can
              see what changed and whether the change actually helped.
            </p>
          </div>

        </section>

        {/* Privacy */}
        <section className="mt-5 flex gap-4 rounded-3xl border border-[#DCE8E5] bg-white p-6">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF5F2] text-sm font-semibold text-[#0F766E]">
            🔒
          </div>

          <div>
            <p className="font-semibold text-[#24443F]">
              Your private journal stays separate.
            </p>

            <p className="mt-1 text-sm leading-6 text-[#647D78]">
              Student Voice does not give your institution access to your
              private journal or individual wellbeing information.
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