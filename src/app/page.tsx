"use client";

import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-6 py-10 sm:px-10 lg:px-16">
        <header className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F766E] text-lg font-semibold text-white">
            R
          </div>

          <div>
            <p className="text-lg font-semibold tracking-tight">
              Re-Set Life
            </p>
            <p className="text-sm text-[#52716B]">Education</p>
          </div>
        </header>

        <section className="mx-auto mt-20 w-full max-w-3xl text-center sm:mt-28">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
            YOUR WELLBEING. YOUR VOICE. YOUR CAMPUS.
          </p>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
            A better campus starts with being heard.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#647D78]">
            A private space for student wellbeing, a safer way to raise
            concerns, and a better way for institutions to listen and act.
          </p>

          <h2 className="mt-12 text-xl font-semibold">
            How would you like to continue?
          </h2>

          <div className="mt-6 grid gap-5 text-left sm:grid-cols-2">
            <Link
              href="/student/login"
              className="group rounded-2xl border border-[#CFE3DE] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-[#0F766E] hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF5F2] text-xl text-[#0F766E]">
                S
              </div>

              <h3 className="mt-5 text-xl font-semibold">
                I'm a Student
              </h3>

              <p className="mt-3 text-sm leading-6 text-[#647D78]">
                Access your wellbeing tools, Speak Up, Student Voice, and
                campus updates.
              </p>

              <p className="mt-6 text-sm font-semibold text-[#0F766E]">
                Continue as student →
              </p>
            </Link>

            <Link
              href="/institution/login"
              className="group rounded-2xl border border-[#CFE3DE] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-[#0F766E] hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF5F2] text-xl text-[#0F766E]">
                I
              </div>

              <h3 className="mt-5 text-xl font-semibold">
                I'm with an Institution
              </h3>

              <p className="mt-3 text-sm leading-6 text-[#647D78]">
                Access authorized institution tools for case management,
                student feedback, and campus action.
              </p>

              <p className="mt-6 text-sm font-semibold text-[#0F766E]">
                Continue as institution →
              </p>
            </Link>
          </div>

          <p className="mt-8 text-xs leading-5 text-[#78908B]">
            Choosing a role does not grant permissions. Access to student
            records and institution tools must be verified securely.
          </p>
        </section>

        <footer className="mt-auto border-t border-[#DCE8E5] pt-6 text-center sm:mt-20">
          <p className="text-sm font-semibold text-[#52716B]">
            Re-Set Life Education
          </p>
          <p className="mt-1 text-sm text-[#78908B]">
            Your wellbeing. Your voice. Your campus.
          </p>
        </footer>
      </div>
    </main>
  );
}