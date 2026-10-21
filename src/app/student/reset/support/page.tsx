"use client";

import Link from "next/link";

export default function SupportPage() {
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
        <section className="mt-14 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
            SUPPORT
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            You don&apos;t have to
            <br />
            handle everything alone.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#52716B]">
            Re-Set Life can help you find the right kind of support —
            whether you simply want someone to talk to, need help from
            your campus, or need immediate assistance.
          </p>
        </section>

        {/* Start Here */}
        <section className="mt-10 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-7 sm:p-9">
          <div className="flex items-start gap-5">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-xl text-[#0F766E]">
              +
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                START HERE
              </p>

              <h2 className="mt-2 text-2xl font-semibold">
                What kind of support do you need?
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#52716B]">
                You don&apos;t need to know exactly what you need before asking
                for help. Choose the option that feels closest.
              </p>
            </div>

          </div>
        </section>

        {/* Main Support Options */}
        <section className="mt-8 grid gap-4 sm:grid-cols-2">

          {/* Counsellor */}
          <div className="rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF5F2] text-lg text-[#0F766E]">
              ○
            </div>

            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              CAMPUS SUPPORT
            </p>

            <h2 className="mt-2 text-xl font-semibold">
              Talk to a counsellor
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#647D78]">
              Connect with your institution&apos;s counselling or wellbeing
              support when you would like to speak with a trained person.
            </p>

            <button
              type="button"
              className="mt-6 rounded-xl border border-[#C9D9D5] bg-white px-5 py-3 text-sm font-semibold text-[#24443F] transition hover:bg-[#F1F6F4]"
            >
              View counsellor support →
            </button>

          </div>

          {/* Trusted Person */}
          <div className="rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F1F6F4] text-lg text-[#0F766E]">
              +
            </div>

            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              SOMEONE YOU TRUST
            </p>

            <h2 className="mt-2 text-xl font-semibold">
              Reach someone close to you
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#647D78]">
              Sometimes the right first step is talking to a friend,
              family member, mentor, teacher, or another person you trust.
            </p>

            <p className="mt-6 text-sm font-medium text-[#52716B]">
              You don&apos;t have to explain everything at once.
            </p>

          </div>

        </section>

        {/* Campus Contacts */}
        <section className="mt-4 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">

          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">

            <div className="max-w-2xl">

              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                CAMPUS CONTACTS
              </p>

              <h2 className="mt-2 text-2xl font-semibold">
                People who can help
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#647D78]">
                Your institution can provide verified contacts for
                counselling, student affairs, hostel support, grievance
                support, and other services.
              </p>

            </div>

            <span className="rounded-full bg-[#F1F6F4] px-3 py-1.5 text-xs font-medium text-[#52716B]">
              Institution provided
            </span>

          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">

            {/* Student Counselling */}
            <div className="rounded-2xl border border-[#E1EBE8] bg-[#F7FAF9] p-5">

              <p className="text-sm font-semibold">
                Student Counselling
              </p>

              <p className="mt-1 text-sm text-[#78908B]">
                Counsellor / Wellbeing Officer
              </p>

              <p className="mt-4 text-sm font-semibold text-[#0F766E]">
                Contact →
              </p>

            </div>

            {/* Student Affairs */}
            <div className="rounded-2xl border border-[#E1EBE8] bg-[#F7FAF9] p-5">

              <p className="text-sm font-semibold">
                Student Affairs
              </p>

              <p className="mt-1 text-sm text-[#78908B]">
                Student support office
              </p>

              <p className="mt-4 text-sm font-semibold text-[#0F766E]">
                Contact →
              </p>

            </div>

          </div>
        </section>

        {/* Emergency Support */}
        <section className="mt-4 rounded-3xl border border-[#E8D8D4] bg-[#FFF8F6] p-7 shadow-sm sm:p-9">

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

            <div className="max-w-2xl">

              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A5B4D]">
                NEED HELP NOW?
              </p>

              <h2 className="mt-2 text-2xl font-semibold">
                If you are in immediate danger or need urgent help
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#765E58]">
                Please use appropriate emergency or urgent support rather
                than waiting for an app response. Re-Set Life is not an
                emergency service.
              </p>

            </div>

            {/* Connected to the single Need Help Now page */}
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

        {/* SLR Boundary */}
        <section className="mt-8 flex gap-4 rounded-3xl border border-[#CFE3DE] bg-[#F1F6F4] p-6">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-[#0F766E]">
            ✓
          </div>

          <div>

            <p className="font-semibold text-[#24443F]">
              SLR is here to support you — not replace people.
            </p>

            <p className="mt-1 text-sm leading-6 text-[#647D78]">
              SLR can help you reflect, slow down, and think through
              something. When you need professional, human, or emergency
              support, the right people and services should remain available.
            </p>

          </div>
        </section>

        {/* Privacy */}
        <section className="mt-4 flex gap-4 rounded-3xl border border-[#DCE8E5] bg-white p-6">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF5F2] text-sm font-semibold text-[#0F766E]">
            🔒
          </div>

          <div>

            <p className="font-semibold text-[#24443F]">
              Your wellbeing information is personal.
            </p>

            <p className="mt-1 text-sm leading-6 text-[#647D78]">
              Your individual wellbeing information and private journal
              remain private by default. Support access is designed around
              the minimum information needed to help you.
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