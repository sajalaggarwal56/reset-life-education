"use client";

import Link from "next/link";

const actions = [
  {
    title: "Library hours extended during exams",
    category: "Academic & Facilities",
    status: "Completed",
    statusStyle: "bg-[#EAF5F2] text-[#0F766E]",
    description:
      "Library access has been extended until 11:00 PM during the examination period.",
    source: "Student feedback",
    impact: "78% of responding students said the change helped.",
    owner: "Library Administration",
  },
  {
    title: "Mess food quality review",
    category: "Hostel & Mess",
    status: "In progress",
    statusStyle: "bg-[#F1F6F4] text-[#52716B]",
    description:
      "The catering team is reviewing recurring student feedback about food quality and variety.",
    source: "Student Voice",
    impact: "Student follow-up pending",
    owner: "Hostel Administration",
  },
  {
    title: "Wi-Fi coverage improvement",
    category: "Campus Facilities",
    status: "In progress",
    statusStyle: "bg-[#F1F6F4] text-[#52716B]",
    description:
      "IT has identified low-coverage areas and is working on additional access points.",
    source: "Student feedback",
    impact: "Student feedback being collected",
    owner: "IT Services",
  },
  {
    title: "Counselling appointment access",
    category: "Student Support",
    status: "Under review",
    statusStyle: "bg-[#FFF8F6] text-[#9A5B4D]",
    description:
      "Students have asked for simpler appointment processes and clearer information about available support.",
    source: "Student Voice + SLR insight",
    impact: "Institutional review pending",
    owner: "Student Affairs",
  },
];

export default function ActionCenterPage() {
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

          <div className="text-right">
            <p className="text-sm font-semibold">
              North Valley University
            </p>

            <p className="text-xs text-[#78908B]">
              Student Affairs
            </p>
          </div>
        </header>

        {/* Back */}
        <div className="mt-8">
          <Link
            href="/institution"
            className="text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
          >
            ← Back to dashboard
          </Link>
        </div>

        {/* Hero */}
        <section className="mt-14">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
            ACTION CENTER
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            From student experience to action.
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-7 text-[#52716B]">
            Track what your institution is doing in response to recurring
            student experiences, assign responsibility, and follow up to see
            whether the change actually helped.
          </p>
        </section>

        {/* Summary */}
        <section className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl border border-[#DCE8E5] bg-white p-6 shadow-sm">
            <p className="text-sm text-[#647D78]">
              Total actions
            </p>

            <p className="mt-3 text-3xl font-semibold">
              7
            </p>

            <p className="mt-2 text-sm text-[#52716B]">
              This semester
            </p>
          </div>

          <div className="rounded-2xl border border-[#DCE8E5] bg-white p-6 shadow-sm">
            <p className="text-sm text-[#647D78]">
              In progress
            </p>

            <p className="mt-3 text-3xl font-semibold">
              3
            </p>

            <p className="mt-2 text-sm text-[#52716B]">
              Currently being worked on
            </p>
          </div>

          <div className="rounded-2xl border border-[#DCE8E5] bg-white p-6 shadow-sm">
            <p className="text-sm text-[#647D78]">
              Completed
            </p>

            <p className="mt-3 text-3xl font-semibold">
              2
            </p>

            <p className="mt-2 text-sm text-[#52716B]">
              Recently completed
            </p>
          </div>

          <div className="rounded-2xl border border-[#DCE8E5] bg-white p-6 shadow-sm">
            <p className="text-sm text-[#647D78]">
              Follow-up due
            </p>

            <p className="mt-3 text-3xl font-semibold">
              2
            </p>

            <p className="mt-2 text-sm text-[#52716B]">
              Student response pending
            </p>
          </div>

        </section>

        {/* Action list */}
        <section className="mt-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              CURRENT ACTIONS
            </p>

            <h2 className="mt-2 text-2xl font-semibold">
              What is your institution doing?
            </h2>
          </div>

          <div className="mt-6 space-y-5">
            {actions.map((action) => (
              <article
                key={action.title}
                className="rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">

                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                        {action.category}
                      </p>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${action.statusStyle}`}
                      >
                        {action.status}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-semibold">
                      {action.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-[#647D78]">
                      {action.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    className="shrink-0 rounded-xl border border-[#C9D9D5] bg-white px-5 py-3 text-sm font-semibold text-[#52716B]"
                  >
                    View action
                  </button>

                </div>

                <div className="mt-6 grid gap-4 border-t border-[#E5EEEB] pt-5 sm:grid-cols-3">

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#78908B]">
                      SOURCE
                    </p>

                    <p className="mt-1 text-sm text-[#52716B]">
                      {action.source}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#78908B]">
                      OWNER
                    </p>

                    <p className="mt-1 text-sm text-[#52716B]">
                      {action.owner}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#78908B]">
                      EFFECTIVENESS
                    </p>

                    <p className="mt-1 text-sm text-[#52716B]">
                      {action.impact}
                    </p>
                  </div>

                </div>
              </article>
            ))}
          </div>
        </section>

        {/* You Shared → We Acted */}
        <section className="mt-12 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-7 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            CAMPUS LOOP
          </p>

          <h2 className="mt-3 text-2xl font-semibold">
            You Shared → We Acted
          </h2>

          <p className="mt-3 max-w-3xl text-sm leading-6 text-[#52716B]">
            Once an action is completed, the institution can publish the
            change to students and ask whether it actually helped.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0F766E]">
                01
              </p>

              <p className="mt-2 font-semibold">
                Students shared
              </p>

              <p className="mt-2 text-sm text-[#647D78]">
                A recurring experience or concern becomes visible.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0F766E]">
                02
              </p>

              <p className="mt-2 font-semibold">
                Institution acted
              </p>

              <p className="mt-2 text-sm text-[#647D78]">
                An authorized team reviews and implements a response.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0F766E]">
                03
              </p>

              <p className="mt-2 font-semibold">
                Students respond
              </p>

              <p className="mt-2 text-sm text-[#647D78]">
                Students can indicate whether the change helped.
              </p>
            </div>
          </div>
        </section>

        {/* Privacy */}
        <section className="mt-10 rounded-3xl border border-[#DCE8E5] bg-[#F1F6F4] p-6">
          <div className="flex gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white">
              🔒
            </div>

            <div>
              <p className="font-semibold text-[#24443F]">
                Student privacy remains protected.
              </p>

              <p className="mt-1 max-w-4xl text-sm leading-6 text-[#647D78]">
                Actions are based on aggregate student experience by default.
                Individual journals, personal wellbeing information, and
                protected report identities are not exposed through the
                Action Center.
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