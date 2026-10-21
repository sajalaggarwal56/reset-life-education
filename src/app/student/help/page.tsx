"use client";

import Link from "next/link";

export default function HelpPage() {
  return (
    <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
      <section className="mx-auto max-w-6xl px-6 py-8 sm:px-10 lg:px-16">

        {/* Header */}
        <header className="flex items-center justify-between">
          <Link
            href="/student/reset/support"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
          >
            ← Back to Support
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
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#9A5B4D]">
            NEED HELP NOW
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            You don&apos;t have to
            <br />
            handle this alone.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#52716B]">
            If you are in immediate danger, need urgent medical help,
            or feel that you may not be able to keep yourself safe,
            please contact emergency or human support now.
          </p>
        </section>

        {/* Immediate Danger */}
        <section className="mt-10 rounded-3xl border border-[#E8D8D4] bg-[#FFF8F6] p-7 sm:p-9">

          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A5B4D]">
            IMMEDIATE DANGER
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            If you or someone else is in immediate danger
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#765E58]">
            Do not wait for a response from Re-Set Life. Contact emergency
            services or get to a safe person or place immediately.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">

            {/* Emergency Call */}
            <a
              href="tel:112"
              className="inline-flex items-center justify-center rounded-xl bg-[#17332F] px-6 py-3.5 text-sm font-semibold transition hover:bg-[#24443F]"
              style={{ color: "#FFFFFF" }}
            >
              Call 112 →
            </a>

            <Link
              href="/student/reset/support"
              className="inline-flex items-center justify-center rounded-xl border border-[#C9D9D5] bg-white px-6 py-3.5 text-sm font-semibold text-[#24443F] transition hover:bg-[#F1F6F4]"
            >
              View campus support
            </Link>

          </div>

          <p className="mt-4 text-xs leading-5 text-[#765E58]">
            112 is India&apos;s unified emergency response number for urgent
            police, fire, medical and other emergency assistance.
          </p>

        </section>

        {/* Mental Health Support */}
        <section className="mt-5 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-7 sm:p-9">

          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">

            <div className="max-w-2xl">

              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                MENTAL HEALTH SUPPORT
              </p>

              <h2 className="mt-2 text-2xl font-semibold">
                Talk to someone trained to help.
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#52716B]">
                Tele-MANAS is India&apos;s national tele-mental health service.
                You can call when you need someone to talk to about
                emotional distress, mental health concerns, or difficult
                thoughts.
              </p>

              <p className="mt-4 text-sm font-medium text-[#24443F]">
                Available 24×7
              </p>

            </div>

            {/* Tele-MANAS Call */}
            <a
              href="tel:14416"
              className="inline-flex shrink-0 items-center justify-center rounded-xl bg-[#0F766E] px-6 py-3.5 text-sm font-semibold transition hover:bg-[#0B5F59]"
              style={{ color: "#FFFFFF" }}
            >
              Call 14416 →
            </a>

          </div>

          <div className="mt-6 rounded-2xl border border-[#CFE3DE] bg-white p-5">

            <p className="text-sm font-semibold text-[#24443F]">
              Tele-MANAS
            </p>

            <p className="mt-1 text-sm leading-6 text-[#647D78]">
              National Tele Mental Health Programme of India.
              You can also access the service through 1800-89-14416.
            </p>

          </div>

        </section>

        {/* Campus Support */}
        <section className="mt-5 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">

          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            YOUR CAMPUS
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            People around you can help.
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#647D78]">
            Your institution can provide verified contacts for counselling,
            student affairs, hostel support, security, medical services,
            and other campus support.
          </p>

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
                Institution contact →
              </p>
            </div>

            {/* Campus Security */}
            <div className="rounded-2xl border border-[#E1EBE8] bg-[#F7FAF9] p-5">
              <p className="text-sm font-semibold">
                Campus Security
              </p>

              <p className="mt-1 text-sm text-[#78908B]">
                Emergency campus assistance
              </p>

              <p className="mt-4 text-sm font-semibold text-[#0F766E]">
                Institution contact →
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
                Institution contact →
              </p>
            </div>

            {/* Medical Support */}
            <div className="rounded-2xl border border-[#E1EBE8] bg-[#F7FAF9] p-5">
              <p className="text-sm font-semibold">
                Medical Support
              </p>

              <p className="mt-1 text-sm text-[#78908B]">
                Campus medical centre / hospital
              </p>

              <p className="mt-4 text-sm font-semibold text-[#0F766E]">
                Institution contact →
              </p>
            </div>

          </div>
        </section>

        {/* Trusted Person */}
        <section className="mt-5 rounded-3xl border border-[#DCE8E5] bg-[#F1F6F4] p-7 sm:p-9">

          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            SOMEONE YOU TRUST
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            You can also reach someone close to you.
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#647D78]">
            A friend, family member, roommate, mentor, teacher, resident
            advisor, or another trusted person can stay with you and help
            you reach the right support.
          </p>

          <div className="mt-5 rounded-2xl bg-white p-5">

            <p className="text-sm font-semibold text-[#24443F]">
              You don&apos;t need to explain everything.
            </p>

            <p className="mt-1 text-sm leading-6 text-[#647D78]">
              You can simply say, &quot;I&apos;m having a difficult time and I don&apos;t
              want to be alone right now.&quot;
            </p>

          </div>

        </section>

        {/* SLR Boundary */}
        <section className="mt-5 flex gap-4 rounded-3xl border border-[#DCE8E5] bg-white p-6">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF5F2] text-sm font-semibold text-[#0F766E]">
            ✓
          </div>

          <div>

            <p className="font-semibold text-[#24443F]">
              SLR is not an emergency service.
            </p>

            <p className="mt-1 text-sm leading-6 text-[#647D78]">
              SLR can listen, help you reflect, and guide you toward
              appropriate support. It should never be the only source of
              help during an emergency or crisis.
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
              Re-Set Life does not automatically share your private journal
              or individual wellbeing information with your institution.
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