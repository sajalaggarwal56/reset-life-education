"use client";

import Link from "next/link";

const insights = [
  {
    category: "ACADEMIC EXPERIENCE",
    title: "Academic workload concerns are increasing",
    description:
      "More students are reporting heavy assignment and assessment pressure in recent feedback cycles.",
    detail: "142 responses across 4 feedback cycles",
    priority: "Needs attention",
  },
  {
    category: "CAMPUS FACILITIES",
    title: "Wi-Fi concerns remain concentrated in hostel areas",
    description:
      "Students continue to report connectivity issues in several hostel and academic locations.",
    detail: "68 mentions across recent feedback",
    priority: "In progress",
  },
  {
    category: "STUDENT SUPPORT",
    title: "Counselling access is being discussed more often",
    description:
      "Students are asking for easier access to counselling appointments and support services.",
    detail: "41 mentions across 2 feedback cycles",
    priority: "Under review",
  },
];

const actions = [
  {
    title: "Library hours extended during exams",
    category: "Academic & Facilities",
    status: "Completed",
    statusStyle: "bg-[#EAF5F2] text-[#0F766E]",
    description:
      "Library access has been extended until 11:00 PM during the examination period.",
    impact: "78% of responding students said the change helped.",
  },
  {
    title: "Mess food quality review underway",
    category: "Hostel & Mess",
    status: "In progress",
    statusStyle: "bg-[#F1F6F4] text-[#52716B]",
    description:
      "The catering team is reviewing recurring student feedback about food quality and variety.",
    impact: "Student follow-up pending",
  },
  {
    title: "Wi-Fi coverage improvement",
    category: "Campus Facilities",
    status: "In progress",
    statusStyle: "bg-[#F1F6F4] text-[#52716B]",
    description:
      "IT has identified low-coverage areas and is working on additional access points.",
    impact: "Student feedback being collected",
  },
];

export default function InstitutionDashboard() {
  return (
    <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
      <section className="mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-14">

        {/* Header */}
        <header className="flex flex-col gap-5 border-b border-[#DCE8E5] pb-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F766E] text-lg font-semibold text-white">
              R
            </div>

            <div>
              <p className="text-lg font-semibold tracking-tight">
                Re-Set Life
              </p>

              <p className="text-sm text-[#52716B]">
                Education · Institution
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold">
                North Valley University
              </p>

              <p className="text-xs text-[#78908B]">
                Student Affairs
              </p>
            </div>

            <button
              type="button"
              className="rounded-xl border border-[#C9D9D5] bg-white px-4 py-2.5 text-sm font-semibold text-[#24443F] transition hover:bg-[#F1F6F4]"
            >
              Account
            </button>
          </div>
        </header>

        {/* Welcome */}
        <section className="mt-10">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
            INSTITUTION DASHBOARD
          </p>

          <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Here&apos;s what your students are telling you.
              </h1>

              <p className="mt-3 max-w-3xl text-base leading-7 text-[#647D78]">
                Understand student experience, identify emerging concerns,
                and see what your institution is doing about them.
              </p>
            </div>

            <div className="shrink-0 rounded-xl border border-[#CFE3DE] bg-[#EAF5F2] px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0F766E]">
                LAST UPDATED
              </p>

              <p className="mt-1 text-sm font-semibold text-[#24443F]">
                Today · 10:42 AM
              </p>
            </div>
          </div>
        </section>

        {/* Campus Pulse */}
        <section className="mt-10">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                CAMPUS PULSE
              </p>

              <h2 className="mt-2 text-2xl font-semibold">
                How are students doing?
              </h2>
            </div>

            {/* CHANGED: Student Voice analytics link */}
            <Link
              href="/institution/student-voice"
              className="text-sm font-semibold text-[#0F766E] transition hover:text-[#0B5F59]"
            >
              Student Voice analytics →
            </Link>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            <div className="rounded-2xl border border-[#DCE8E5] bg-white p-6 shadow-sm">
              <p className="text-sm text-[#647D78]">
                Student participation
              </p>

              <p className="mt-3 text-3xl font-semibold">
                74%
              </p>

              <p className="mt-2 text-sm text-[#52716B]">
                Across recent feedback
              </p>
            </div>

            <div className="rounded-2xl border border-[#DCE8E5] bg-white p-6 shadow-sm">
              <p className="text-sm text-[#647D78]">
                Campus experience
              </p>

              <p className="mt-3 text-3xl font-semibold">
                3.8<span className="text-lg text-[#78908B]">/5</span>
              </p>

              <p className="mt-2 text-sm text-[#52716B]">
                Recent student rating
              </p>
            </div>

            <div className="rounded-2xl border border-[#DCE8E5] bg-white p-6 shadow-sm">
              <p className="text-sm text-[#647D78]">
                Open concerns
              </p>

              <p className="mt-3 text-3xl font-semibold">
                18
              </p>

              <p className="mt-2 text-sm text-[#52716B]">
                4 need attention
              </p>
            </div>

            <div className="rounded-2xl border border-[#DCE8E5] bg-white p-6 shadow-sm">
              <p className="text-sm text-[#647D78]">
                Actions underway
              </p>

              <p className="mt-3 text-3xl font-semibold">
                7
              </p>

              <p className="mt-2 text-sm text-[#52716B]">
                2 completed recently
              </p>
            </div>

          </div>
        </section>

        {/* Main dashboard grid */}
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.45fr_0.85fr]">

          {/* Emerging themes */}
          <section className="rounded-3xl border border-[#DCE8E5] bg-white p-6 shadow-sm sm:p-7">

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                  EMERGING THEMES
                </p>

                <h2 className="mt-2 text-2xl font-semibold">
                  What needs attention?
                </h2>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-[#647D78]">
                  These are recurring patterns identified across recent
                  student feedback.
                </p>
              </div>

              <div className="hidden rounded-xl bg-[#F1F6F4] px-3 py-2 text-xs font-semibold text-[#52716B] sm:block">
                Aggregate insights
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {insights.map((insight) => (
                <div
                  key={insight.title}
                  className="rounded-2xl border border-[#E2ECE9] bg-[#FBFDFC] p-5"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0F766E]">
                        {insight.category}
                      </p>

                      <h3 className="mt-2 text-lg font-semibold">
                        {insight.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-[#647D78]">
                        {insight.description}
                      </p>

                      <p className="mt-3 text-xs font-medium text-[#78908B]">
                        {insight.detail}
                      </p>
                    </div>

                    <span className="shrink-0 self-start rounded-full bg-[#F1F6F4] px-3 py-1.5 text-xs font-semibold text-[#52716B]">
                      {insight.priority}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-[#CFE3DE] bg-[#EAF5F2] p-5">
              <p className="text-sm font-semibold text-[#24443F]">
                SLR institutional insight
              </p>

              <p className="mt-2 text-sm leading-6 text-[#52716B]">
                Academic workload concerns have appeared across multiple
                feedback cycles. Consider reviewing assignment density,
                assessment scheduling, and exam-period workload together.
              </p>

              <p className="mt-3 text-xs font-medium text-[#78908B]">
                Based on aggregate student feedback · Human review required
              </p>
            </div>

          </section>

          {/* Attention */}
          <section className="rounded-3xl border border-[#DCE8E5] bg-white p-6 shadow-sm sm:p-7">

            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              TODAY&apos;S ATTENTION
            </p>

            <h2 className="mt-2 text-2xl font-semibold">
              What needs action?
            </h2>

            <div className="mt-6 space-y-4">

              <div className="rounded-2xl border border-[#E8D8D4] bg-[#FFF8F6] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9A5B4D]">
                  4 OVERDUE
                </p>

                <h3 className="mt-2 font-semibold">
                  Cases need follow-up
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#765E58]">
                  Four open concerns have passed their configured review
                  deadline.
                </p>

                <Link
                  href="/institution/cases"
                  className="mt-4 inline-block text-sm font-semibold text-[#9A5B4D]"
                >
                  Review cases →
                </Link>
              </div>

              <div className="rounded-2xl border border-[#DCE8E5] bg-[#F1F6F4] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#52716B]">
                  2 ACTIONS
                </p>

                <h3 className="mt-2 font-semibold">
                  Student follow-up is due
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#647D78]">
                  Students have not yet confirmed whether recent campus
                  changes helped.
                </p>

                <Link
                  href="/institution/actions"
                  className="mt-4 inline-block text-sm font-semibold text-[#0F766E]"
                >
                  View actions →
                </Link>
              </div>

            </div>
          </section>

        </div>

        {/* Action Center */}
        <section className="mt-10">

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                ACTION CENTER
              </p>

              <h2 className="mt-2 text-2xl font-semibold">
                From student experience to action.
              </h2>

              <p className="mt-2 max-w-3xl text-sm leading-6 text-[#647D78]">
                Track what your institution is doing in response to recurring
                student experiences.
              </p>
            </div>

            <Link
              href="/institution/actions"
              className="text-sm font-semibold text-[#0F766E]"
            >
              Open Action Center →
            </Link>
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            {actions.map((action) => (
              <div
                key={action.title}
                className="rounded-2xl border border-[#DCE8E5] bg-white p-6 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">

                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0F766E]">
                    {action.category}
                  </p>

                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${action.statusStyle}`}
                  >
                    {action.status}
                  </span>

                </div>

                <h3 className="mt-3 text-lg font-semibold">
                  {action.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#647D78]">
                  {action.description}
                </p>

                <div className="mt-5 border-t border-[#E5EEEB] pt-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#78908B]">
                    EFFECTIVENESS
                  </p>

                  <p className="mt-1 text-sm text-[#52716B]">
                    {action.impact}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </section>

        {/* Privacy note */}
        <section className="mt-10 rounded-3xl border border-[#DCE8E5] bg-[#F1F6F4] p-6">
          <div className="flex gap-4">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-[#0F766E]">
              🔒
            </div>

            <div>
              <p className="font-semibold text-[#24443F]">
                Student privacy remains protected.
              </p>

              <p className="mt-1 max-w-4xl text-sm leading-6 text-[#647D78]">
                This dashboard is designed around aggregate student
                experience. Individual journals, personal wellbeing
                information, and protected report identities are not exposed
                through institutional analytics by default.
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