"use client";

import Link from "next/link";

const concerns = [
  {
    title: "Ragging or bullying",
    description: "Ragging, bullying, intimidation, or repeated harassment.",
    value: "ragging",
  },
  {
    title: "Harassment or misconduct",
    description:
      "Sexual harassment, discrimination, threats, or inappropriate behaviour.",
    value: "harassment",
  },
  {
    title: "Academic concern",
    description:
      "Concerns about teaching, exams, assignments, grading, or academic practices.",
    value: "academic",
  },
  {
    title: "Hostel or campus issue",
    description:
      "Hostel, mess, transport, infrastructure, cleanliness, or safety concerns.",
    value: "campus",
  },
  {
    title: "Faculty or staff concern",
    description:
      "A concern involving a faculty member, staff member, or other campus authority.",
    value: "faculty",
  },
  {
    title: "Something else",
    description:
      "If your concern doesn't fit one of the categories above.",
    value: "other",
  },
];

export default function SpeakUpPage() {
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
            SPEAK UP
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Something isn&apos;t right?
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#52716B]">
            You can raise a concern safely. Tell us what happened,
            choose how your identity should be handled, and we will
            guide you through the next steps.
          </p>
        </section>

        {/* Privacy introduction */}
        <section className="mt-10 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-7 sm:p-9">
          <div className="flex gap-5">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-lg text-[#0F766E]">
              🔒
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                YOUR CHOICE
              </p>

              <h2 className="mt-2 text-xl font-semibold">
                You decide how your report is handled.
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#52716B]">
                Depending on the type of concern, you can choose to report
                anonymously, confidentially, or with your identity attached.
                We will explain these options before you submit anything.
              </p>
            </div>

          </div>
        </section>

        {/* My Reports */}
        <section className="mt-5">
          <Link
            href="/student/speak-up/reports"
            className="group block rounded-3xl border border-[#CFE3DE] bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#B8D2CC] hover:shadow-md sm:p-7"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

              <div className="flex gap-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EAF5F2] text-lg text-[#0F766E]">
                  ✓
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                    MY REPORTS
                  </p>

                  <h2 className="mt-1 text-xl font-semibold">
                    Keep track of what you have raised.
                  </h2>

                  <p className="mt-2 max-w-2xl text-sm leading-6 text-[#647D78]">
                    View your submitted concerns, check their current status,
                    and see any updates available to you.
                  </p>
                </div>

              </div>

              <span className="shrink-0 text-sm font-semibold text-[#0F766E] transition group-hover:translate-x-1">
                View my reports →
              </span>

            </div>
          </Link>
        </section>

        {/* Choose concern */}
        <section className="mt-10">

          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            STEP 1
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            What would you like to report?
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#647D78]">
            Choose the option that feels closest. You will be able to
            explain the situation in your own words next.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">

            {concerns.map((concern) => (
              <Link
                key={concern.value}
                href={`/student/speak-up/describe?concern=${concern.value}`}
                className="group block rounded-3xl border border-[#DCE8E5] bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-[#B8D2CC] hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-4">

                  <div>
                    <h3 className="text-base font-semibold text-[#17332F]">
                      {concern.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[#647D78]">
                      {concern.description}
                    </p>
                  </div>

                  <span className="shrink-0 text-lg font-semibold text-[#0F766E] transition group-hover:translate-x-0.5">
                    →
                  </span>

                </div>
              </Link>
            ))}

          </div>
        </section>

        {/* Important note */}
        <section className="mt-8 rounded-3xl border border-[#DCE8E5] bg-white p-6">

          <div className="flex gap-4">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F1F6F4] text-sm font-semibold text-[#0F766E]">
              i
            </div>

            <div>
              <p className="font-semibold text-[#24443F]">
                You don&apos;t need proof to speak up.
              </p>

              <p className="mt-1 text-sm leading-6 text-[#647D78]">
                Evidence can be helpful for some concerns, but you can still
                report something that happened even if you do not have
                photos, videos, screenshots, or other proof.
              </p>
            </div>

          </div>

        </section>

        {/* Emergency boundary */}
        <section className="mt-4 rounded-3xl border border-[#E8D8D4] bg-[#FFF8F6] p-6">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A5B4D]">
                NEED IMMEDIATE HELP?
              </p>

              <p className="mt-2 text-sm leading-6 text-[#765E58]">
                If you or someone else is in immediate danger, use emergency
                support rather than waiting for a report to be reviewed.
              </p>
            </div>

            <Link
              href="/student/help"
              className="inline-flex shrink-0 items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition hover:opacity-90"
              style={{
                backgroundColor: "#17332F",
                color: "#FFFFFF",
                textDecoration: "none",
                minWidth: "170px",
              }}
            >
              Need Help Now →
            </Link>

          </div>
        </section>

        {/* Privacy */}
        <section className="mt-4 flex gap-4 rounded-3xl border border-[#DCE8E5] bg-white p-6">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF5F2] text-sm font-semibold text-[#0F766E]">
            🔒
          </div>

          <div>
            <p className="font-semibold text-[#24443F]">
              Your report is handled according to the privacy option you choose.
            </p>

            <p className="mt-1 text-sm leading-6 text-[#647D78]">
              Your private journal and individual wellbeing information are
              separate from this reporting process.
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