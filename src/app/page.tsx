export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-16 sm:px-10 lg:px-16">
        <div className="mb-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F766E] text-lg font-semibold text-white">
            R
          </div>

          <div>
            <p className="text-lg font-semibold tracking-tight">
              Re-Set Life
            </p>
            <p className="text-sm text-[#52716B]">Education</p>
          </div>
        </div>

        <div className="max-w-3xl">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.18em] text-[#0F766E]">
            Student Wellbeing &amp; Voice Platform
          </p>

          <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Your wellbeing.
            <br />
            Your voice.
            <br />
            Your campus.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-[#52716B] sm:text-xl">
            A privacy-first platform that helps students feel supported,
            speak safely, and be heard — while helping institutions turn
            student experiences into meaningful action.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <button className="rounded-xl bg-[#0F766E] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0B5F59]">
              Get started
            </button>

            <button className="rounded-xl border border-[#C9D9D5] bg-white px-6 py-3.5 text-sm font-semibold text-[#24443F] transition hover:bg-[#F1F6F4]">
              Learn more
            </button>
          </div>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#DCE8E5] bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-[#0F766E]">RE-SET</p>
            <h2 className="mt-2 text-lg font-semibold">Take care of yourself.</h2>
            <p className="mt-2 text-sm leading-6 text-[#647D78]">
              Reflect, reset, and access support when you need it.
            </p>
          </div>

          <div className="rounded-2xl border border-[#DCE8E5] bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-[#0F766E]">SPEAK UP</p>
            <h2 className="mt-2 text-lg font-semibold">
              Something isn&apos;t right?
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#647D78]">
              Raise concerns safely with privacy built into the process.
            </p>
          </div>

          <div className="rounded-2xl border border-[#DCE8E5] bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-[#0F766E]">STUDENT VOICE</p>
            <h2 className="mt-2 text-lg font-semibold">
              Your experience should count.
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#647D78]">
              Share feedback throughout the year and help shape your campus.
            </p>
          </div>
        </div>

        <p className="mt-12 text-sm text-[#78908B]">
          Your wellbeing. Your voice. Your campus.
        </p>
      </section>
    </main>
  );
}