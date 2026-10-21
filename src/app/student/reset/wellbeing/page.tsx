import Link from "next/link";

const recentCheckIns = [
  { day: "Today", feeling: "Doing well", energy: "Good" },
  { day: "Yesterday", feeling: "Okay", energy: "Okay" },
  { day: "Sep 30", feeling: "A little off", energy: "A little low" },
  { day: "Sep 28", feeling: "Okay", energy: "Good" },
  { day: "Sep 26", feeling: "Doing well", energy: "Good" },
];

const factors = [
  { name: "Academics", count: 4 },
  { name: "Sleep", count: 3 },
  { name: "Career", count: 2 },
  { name: "Exams", count: 2 },
];

export default function WellbeingPage() {
  return (
    <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
      <section className="mx-auto max-w-6xl px-6 py-8 sm:px-10 lg:px-16">

        {/* Header */}
        <header className="flex items-center justify-between">
          <Link
            href="/student/reset"
            className="text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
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
        <section className="mt-12">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
            YOUR WELLBEING
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            How have you been doing?
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-[#647D78]">
            A private look at your recent check-ins, patterns, and the
            things that may be affecting how you feel.
          </p>
        </section>

        {/* Gentle summary */}
        <section className="mt-8 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-7 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            A SMALL REFLECTION
          </p>

          <h2 className="mt-3 text-2xl font-semibold">
            You&apos;ve been checking in fairly regularly.
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#52716B]">
            Academic pressure has appeared in several of your recent
            check-ins. Your energy has also been a little lower on some
            of those days.
          </p>

          <p className="mt-4 text-xs text-[#78908B]">
            This is a reflection of your check-ins, not a diagnosis.
          </p>
        </section>

        {/* Recent check-ins */}
        <section className="mt-8 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                RECENT CHECK-INS
              </p>

              <h2 className="mt-2 text-2xl font-semibold">
                Your recent reflections
              </h2>
            </div>

            <span className="hidden text-xs text-[#78908B] sm:block">
              Last 7 days
            </span>
          </div>

          <div className="mt-7 space-y-3">
            {recentCheckIns.map((item) => (
              <div
                key={item.day}
                className="flex flex-col gap-3 rounded-2xl border border-[#E4ECEA] bg-[#FAFCFB] p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-sm font-semibold">
                    {item.day}
                  </p>

                  <p className="mt-1 text-sm text-[#647D78]">
                    {item.feeling}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#EAF5F2] px-3 py-1.5 text-xs font-medium text-[#0F766E]">
                    {item.energy} energy
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Factors */}
        <section className="mt-8 grid gap-4 sm:grid-cols-2">

          <div className="rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              WHAT&apos;S BEEN AFFECTING YOU?
            </p>

            <h2 className="mt-2 text-xl font-semibold">
              Things you&apos;ve mentioned
            </h2>

            <div className="mt-6 space-y-4">
              {factors.map((factor) => (
                <div key={factor.name}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">
                      {factor.name}
                    </span>

                    <span className="text-xs text-[#78908B]">
                      {factor.count} check-ins
                    </span>
                  </div>

                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#EAF0EE]">
                    <div
                      className="h-full rounded-full bg-[#72A9A1]"
                      style={{
                        width: `${Math.min(factor.count * 20, 100)}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Continue checking in */}
          <div className="rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF5F2] text-lg text-[#0F766E]">
              ◌
            </div>

            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              KEEP CHECKING IN
            </p>

            <h2 className="mt-2 text-xl font-semibold">
              Your patterns become clearer over time.
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#647D78]">
              A quick check-in takes less than a minute. There&apos;s no
              pressure to feel a certain way — the goal is simply to notice.
            </p>

            <Link
              href="/student/check-in"
              className="mt-6 inline-flex items-center rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0B5F59]"
            >
              Check in today →
            </Link>
          </div>

        </section>

        {/* Privacy */}
        <section className="mt-8 flex gap-4 rounded-3xl border border-[#CFE3DE] bg-[#F1F6F4] p-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-[#0F766E]">
            ✓
          </div>

          <div>
            <p className="font-semibold text-[#24443F]">
              This space is personal.
            </p>

            <p className="mt-1 text-sm leading-6 text-[#647D78]">
              Your individual wellbeing information is private and is not
              shared with your institution by default.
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