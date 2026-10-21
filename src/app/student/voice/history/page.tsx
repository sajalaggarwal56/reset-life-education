"use client";

import Link from "next/link";

const completedFeedback = [
  {
    type: "15-DAY PULSE",
    title: "Campus Pulse",
    period: "October 2026 · Recent",
    status: "Completed",
    description:
      "Your recent academic and campus experience.",
    href: "/student/voice/pulse",
  },
  {
    type: "MONTHLY PULSE",
    title: "Monthly Experience Review",
    period: "September 2026",
    status: "Completed",
    description:
      "A deeper look at your experience across academics, teaching, support, and campus life.",
    href: "/student/voice/monthly",
  },
  {
    type: "SEMESTER FEEDBACK",
    title: "Professional Communication",
    period: "HS201 · Semester 1 · 2026",
    status: "Completed",
    description:
      "Course, teaching, and overall semester experience.",
    href: "/student/voice/semester?code=HS201",
  },
  {
    type: "SUGGESTION",
    title: "Hostel & Mess",
    period: "Submitted October 2026",
    status: "Submitted",
    description:
      "Suggestion about improving the quality of mess food.",
    href: "/student/voice/suggestions",
  },
];

const remainingFeedback = [
  {
    type: "SEMESTER FEEDBACK",
    title: "Electrical Engineering",
    period: "EE201 · Semester 1 · 2026",
    status: "Required",
    description:
      "Course, teaching, and overall semester experience.",
    href: "/student/voice/semester?code=EE201",
  },
  {
    type: "SEMESTER FEEDBACK",
    title: "Engineering Mathematics",
    period: "MA201 · Semester 1 · 2026",
    status: "Required",
    description:
      "Course, teaching, and overall semester experience.",
    href: "/student/voice/semester?code=MA201",
  },
];

export default function FeedbackHistoryPage() {
  return (
    <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
      <section className="mx-auto max-w-6xl px-6 py-8 sm:px-10 lg:px-16">

        {/* Header */}
        <header className="flex items-center justify-between">
          <Link
            href="/student/voice"
            className="inline-flex items-center text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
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
            FEEDBACK HISTORY
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Your voice over time.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#52716B]">
            See the feedback you have completed, what is still required,
            and the experiences you have shared with your institution.
          </p>
        </section>

        {/* Completion Summary */}
        <section className="mt-10 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-7 sm:p-9">
          <div className="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                SEMESTER FEEDBACK
              </p>

              <h2 className="mt-2 text-2xl font-semibold">
                4 of 6 required feedbacks completed
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#52716B]">
                Your institution can record whether you completed required
                feedback. Your completion status is kept separate from what
                you actually said.
              </p>
            </div>

            <div className="shrink-0 text-left sm:text-right">
              <p className="text-4xl font-semibold text-[#0F766E]">
                67%
              </p>

              <p className="mt-1 text-sm text-[#647D78]">
                completed
              </p>
            </div>

          </div>

          <div className="mt-6 h-2 overflow-hidden rounded-full bg-white">
            <div
              className="h-full rounded-full bg-[#0F766E]"
              style={{ width: "67%" }}
            />
          </div>
        </section>

        {/* Remaining */}
        <section className="mt-10">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                STILL REQUIRED
              </p>

              <h2 className="mt-2 text-2xl font-semibold">
                2 feedbacks remaining
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#647D78]">
                These semester feedbacks are still required for your enrolled
                courses.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4">
            {remainingFeedback.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group block rounded-3xl border border-[#DCE8E5] bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#B8D2CC] hover:shadow-md sm:p-7"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                  <div className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FFF7E8] text-sm font-semibold text-[#9A6B22]">
                      !
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0F766E]">
                        {item.type}
                      </p>

                      <h3 className="mt-1 text-lg font-semibold">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-sm text-[#78908B]">
                        {item.period}
                      </p>

                      <p className="mt-3 text-sm leading-6 text-[#647D78]">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-sm font-semibold text-[#0F766E] transition group-hover:translate-x-1">
                    Complete →
                  </div>

                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Completed */}
        <section className="mt-12">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            COMPLETED & SUBMITTED
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            Your recent feedback
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#647D78]">
            A record of feedback you have already shared.
          </p>

          <div className="mt-6 grid gap-4">
            {completedFeedback.map((item) => (
              <Link
                key={`${item.type}-${item.title}`}
                href={item.href}
                className="group block rounded-3xl border border-[#DCE8E5] bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#B8D2CC] hover:shadow-md sm:p-7"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                  <div className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EAF5F2] text-sm font-semibold text-[#0F766E]">
                      ✓
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0F766E]">
                        {item.type}
                      </p>

                      <h3 className="mt-1 text-lg font-semibold">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-sm text-[#78908B]">
                        {item.period}
                      </p>

                      <p className="mt-3 text-sm leading-6 text-[#647D78]">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-sm font-semibold text-[#52716B]">
                    {item.status}
                  </div>

                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Privacy */}
        <section className="mt-10 flex gap-4 rounded-3xl border border-[#DCE8E5] bg-white p-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF5F2] text-sm text-[#0F766E]">
            🔒
          </div>

          <div>
            <p className="font-semibold text-[#24443F]">
              Completion is separate from your response.
            </p>

            <p className="mt-1 text-sm leading-6 text-[#647D78]">
              Your institution may need to know whether required feedback was
              completed. That does not automatically mean it can see who wrote
              a particular response. Your private journal and individual
              wellbeing information are not part of Student Voice.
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