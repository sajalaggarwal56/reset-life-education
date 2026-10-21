import Link from "next/link";

export default function ResetPage() {
  return (
    <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
      <section className="mx-auto max-w-6xl px-6 py-8 sm:px-10 lg:px-16">

        {/* Header */}
        <header className="flex items-center justify-between">
          <Link
            href="/student"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
          >
            ← Back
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
        <section className="relative mt-12 overflow-hidden rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] px-7 py-10 sm:px-10 sm:py-14">
          <div className="relative z-10 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
              RE-SET
            </p>

            <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Take a moment
              <br />
              for yourself.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-[#52716B]">
              A private space to check in, understand how you’re doing,
              and find something that helps you feel a little more grounded.
            </p>
          </div>

          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-[#BBD9D3] opacity-60" />
          <div className="absolute -right-4 -bottom-24 h-72 w-72 rounded-full border border-[#BBD9D3] opacity-40" />
        </section>

        {/* Daily Check-in */}
        <section className="mt-8">
          <Link
            href="/student/check-in"
            className="group block rounded-3xl border border-[#CFE3DE] bg-white p-7 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-9"
          >
            <div className="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">

              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EAF5F2] text-xl text-[#0F766E]">
                  ◌
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                    DAILY CHECK-IN
                  </p>

                  <h2 className="mt-2 text-2xl font-semibold">
                    How are you doing today?
                  </h2>

                  <p className="mt-2 max-w-xl text-sm leading-6 text-[#647D78]">
                    Take a quick moment to reflect on how you’re feeling,
                    your energy, and what may be affecting you today.
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2 text-sm font-semibold text-[#0F766E]">
                Check in

                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </div>

            </div>
          </Link>
        </section>

        {/* Wellbeing */}
        <section className="mt-8 grid gap-4 sm:grid-cols-2">

          {/* Your Wellbeing */}
          <Link
            href="/student/reset/wellbeing"
            className="group block rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-start justify-between">

              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F1F6F4] text-lg text-[#0F766E]">
                ◔
              </div>

              <span className="rounded-full bg-[#EAF5F2] px-3 py-1 text-xs font-medium text-[#52716B]">
                Explore
              </span>

            </div>

            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              YOUR WELLBEING
            </p>

            <h2 className="mt-2 text-xl font-semibold">
              See your patterns
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#647D78]">
              Understand how your wellbeing has been changing over time
              and notice patterns that may be worth paying attention to.
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#0F766E]">
              View your wellbeing

              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </div>
          </Link>

          {/* SLR */}
          <Link
            href="/student/reset/slr"
            className="group block rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-start justify-between">

              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF5F2] text-lg text-[#0F766E]">
                ✦
              </div>

              <span className="rounded-full bg-[#EAF5F2] px-3 py-1 text-xs font-medium text-[#52716B]">
                Explore
              </span>

            </div>

            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              SLR
            </p>

            <h2 className="mt-2 text-xl font-semibold">
              A space to talk
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#647D78]">
              Talk with SLR — Student Life & Resilience — when you want
              to think something through or simply need someone to listen.
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#0F766E]">
              Talk with SLR

              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </div>
          </Link>

        </section>

        {/* Reset tools */}
        <section className="mt-4 grid gap-4 sm:grid-cols-3">

          {/* Reset Zone */}
          <Link
            href="/student/reset/reset-zone"
            className="group block rounded-3xl border border-[#DCE8E5] bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#BBD9D3] hover:shadow-md"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF5F2] text-[#0F766E]">
              ○
            </div>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              RESET ZONE
            </p>

            <h2 className="mt-2 text-lg font-semibold">
              Find your reset
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#647D78]">
              Breathing, grounding and simple activities to help you pause.
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#0F766E]">
              Open Reset Zone

              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </div>
          </Link>

          {/* Private Journal */}
          <Link
            href="/student/reset/journal"
            className="group block rounded-3xl border border-[#DCE8E5] bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#BBD9D3] hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-4">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1F6F4] text-[#0F766E]">
                ▱
              </div>

              <span className="rounded-full bg-[#EAF5F2] px-3 py-1 text-xs font-medium text-[#52716B]">
                Explore
              </span>

            </div>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              PRIVATE JOURNAL
            </p>

            <h2 className="mt-2 text-lg font-semibold">
              Your thoughts, your space
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#647D78]">
              Write privately about what’s on your mind.
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#0F766E]">
              Open Journal

              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </div>
          </Link>

          {/* Support */}
          <Link
            href="/student/reset/support"
            className="group block rounded-3xl border border-[#DCE8E5] bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#BBD9D3] hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-4">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1F6F4] text-[#0F766E]">
                +
              </div>

              <span className="rounded-full bg-[#EAF5F2] px-3 py-1 text-xs font-medium text-[#52716B]">
                Explore
              </span>

            </div>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              SUPPORT
            </p>

            <h2 className="mt-2 text-lg font-semibold">
              Need a little more help?
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#647D78]">
              Find trusted people and resources when you need more support.
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#0F766E]">
              Open Support

              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </div>
          </Link>

        </section>

        {/* Privacy */}
        <section className="mt-8 flex gap-4 rounded-3xl border border-[#CFE3DE] bg-[#F1F6F4] p-6">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-[#0F766E]">
            ✓
          </div>

          <div>
            <p className="font-semibold text-[#24443F]">
              Your wellbeing is personal.
            </p>

            <p className="mt-1 text-sm leading-6 text-[#647D78]">
              Your journal and personal wellbeing information are private.
              Your institution does not see your individual wellbeing
              information by default.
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