"use client";

import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-10 sm:px-10 lg:px-16">

        {/* Header */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F766E] text-lg font-semibold text-white">
              R
            </div>

            <div>
              <p className="text-lg font-semibold tracking-tight">
                Re-Set Life
              </p>

              <p className="text-sm text-[#52716B]">
                Education
              </p>
            </div>
          </div>

          <button
            type="button"
            className="rounded-xl border border-[#C9D9D5] bg-white px-4 py-2.5 text-sm font-semibold text-[#24443F] transition hover:bg-[#F1F6F4]"
          >
            Profile
          </button>
        </header>

        {/* Welcome */}
        <section className="mt-14">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#0F766E]">
            YOUR SPACE
          </p>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Good afternoon 👋
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-7 text-[#647D78]">
            How are things going today?
          </p>
        </section>

        {/* Daily Check-in */}
        <section className="mt-10 rounded-2xl border border-[#CFE3DE] bg-[#EAF5F2] p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#0F766E]">
                DAILY CHECK-IN
              </p>

              <h2 className="mt-2 text-2xl font-semibold">
                Take a moment for yourself.
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#52716B]">
                A quick reflection on how you are feeling, your energy,
                and what may be affecting you today.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:shrink-0">
              <Link
                href="/student/mood-analytics"
                className="inline-flex items-center justify-center rounded-xl border border-[#0F766E] bg-transparent px-5 py-3 text-sm font-semibold text-[#0F766E] transition hover:bg-[#0F766E]/10"
              >
                Mood Insights →
              </Link>

              <Link
                href="/student/check-in"
                className="inline-flex items-center justify-center rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0B5F59]"
              >
                Check in
              </Link>
            </div>

          </div>
        </section>

        {/* Main Features */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">

          {/* RE-SET */}
          <Link
            href="/student/reset"
            className="block w-full rounded-2xl border border-[#DCE8E5] bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <p className="text-sm font-semibold text-[#0F766E]">
              RE-SET
            </p>

            <h2 className="mt-2 text-lg font-semibold">
              Take care of yourself.
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#647D78]">
              Reflect, reset, and access support when you need it.
            </p>

            <div className="mt-4 text-sm font-semibold text-[#0F766E]">
              Open Re-Set →
            </div>
          </Link>

          {/* SPEAK UP */}
          <Link
            href="/student/speak-up"
            className="block w-full rounded-2xl border border-[#DCE8E5] bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <p className="text-sm font-semibold text-[#0F766E]">
              SPEAK UP
            </p>

            <h2 className="mt-2 text-lg font-semibold">
              Something isn&apos;t right?
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#647D78]">
              Raise a concern safely with privacy built into the process.
            </p>

            <div className="mt-4 text-sm font-semibold text-[#0F766E]">
              Open Speak Up →
            </div>
          </Link>

          {/* STUDENT VOICE */}
          <Link
            href="/student/voice"
            className="block w-full rounded-2xl border border-[#DCE8E5] bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <p className="text-sm font-semibold text-[#0F766E]">
              STUDENT VOICE
            </p>

            <h2 className="mt-2 text-lg font-semibold">
              Your experience should count.
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#647D78]">
              Share feedback throughout the year and help shape your campus.
            </p>

            <div className="mt-4 text-sm font-semibold text-[#0F766E]">
              Open Student Voice →
            </div>
          </Link>

        </div>

        {/* Campus Loop */}
        <Link
          href="/student/campus-loop"
          className="mt-4 block w-full rounded-2xl border border-[#DCE8E5] bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <p className="text-sm font-semibold text-[#0F766E]">
            CAMPUS LOOP
          </p>

          <h2 className="mt-2 text-lg font-semibold">
            What students share should lead somewhere.
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#647D78]">
            See what your campus is working on and how student experiences
            are turning into meaningful action.
          </p>

          <div className="mt-4 text-sm font-semibold text-[#0F766E]">
            You Shared → We Acted
          </div>
        </Link>

        {/* Need Help */}
        <section className="mt-10 rounded-2xl border border-[#DCE8E5] bg-white p-6 sm:p-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#0F766E]">
                NEED HELP NOW?
              </p>

              <h2 className="mt-2 text-xl font-semibold">
                You don&apos;t have to figure everything out alone.
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#647D78]">
                Access trusted support, campus contacts, and emergency
                resources when you need them.
              </p>
            </div>

            <Link
              href="/student/help"
              className="inline-flex shrink-0 items-center justify-center rounded-xl border border-[#C9D9D5] bg-white px-5 py-3 text-sm font-semibold text-[#24443F] transition hover:bg-[#F1F6F4]"
            >
              Get support
            </Link>

          </div>
        </section>

        {/* Privacy */}
        <section className="mt-6 flex gap-4 rounded-2xl border border-[#DCE8E5] bg-[#F1F6F4] p-5">

          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-[#0F766E]">
            ✓
          </div>

          <div>
            <p className="text-sm font-semibold text-[#24443F]">
              Your privacy matters.
            </p>

            <p className="mt-1 text-sm leading-6 text-[#647D78]">
              Your personal wellbeing information is private and is not
              shared with your institution by default.
            </p>
          </div>

        </section>

        {/* Footer */}
        <footer className="mt-12 border-t border-[#DCE8E5] pt-6">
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