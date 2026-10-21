"use client";

import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useState } from "react";

const concernNames: Record<string, string> = {
  ragging: "Ragging or bullying",
  harassment: "Harassment or misconduct",
  academic: "Academic concern",
  campus: "Hostel or campus issue",
  faculty: "Faculty or staff concern",
  other: "Something else",
};

function DescribeContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const concern = searchParams.get("concern") || "other";
  const concernName = concernNames[concern] || "Something else";

  const [description, setDescription] = useState("");

  const handleContinue = () => {
    if (description.trim().length < 20) {
      return;
    }

    sessionStorage.setItem(
      "speakUpDraft",
      JSON.stringify({
        concern,
        concernName,
        description: description.trim(),
      })
    );

    router.push("/student/speak-up/privacy");
  };

  return (
    <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
      <section className="mx-auto max-w-6xl px-6 py-8 sm:px-10 lg:px-16">

        {/* Header */}
        <header className="flex items-center justify-between">

          <Link
            href="/student/speak-up"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
          >
            ← Back to Speak Up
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
        <section className="mt-14">

          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
            STEP 2 OF 5
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Tell us what happened.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#52716B]">
            Describe the situation in your own words. Share only what
            you are comfortable sharing at this stage.
          </p>

        </section>

        {/* Selected concern */}
        <section className="mt-10 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-7 sm:p-9">

          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            YOUR CONCERN
          </p>

          <div className="mt-3 flex items-center justify-between gap-4">

            <h2 className="text-xl font-semibold">
              {concernName}
            </h2>

            <Link
              href="/student/speak-up"
              className="shrink-0 text-sm font-semibold text-[#0F766E] hover:underline"
            >
              Change
            </Link>

          </div>

        </section>

        {/* Description */}
        <section className="mt-8 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">

          <label
            htmlFor="description"
            className="block text-lg font-semibold"
          >
            What happened?
          </label>

          <p className="mt-2 text-sm leading-6 text-[#647D78]">
            You can tell us what happened, when it happened, where it
            happened, and anything else you think is important.
          </p>

          <textarea
            id="description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Start writing here..."
            className="mt-6 min-h-[220px] w-full resize-y rounded-2xl border border-[#C9D9D5] bg-[#FBFDFC] px-5 py-4 text-sm leading-6 text-[#17332F] outline-none transition placeholder:text-[#9AAEAA] focus:border-[#0F766E] focus:ring-2 focus:ring-[#D9EEEA]"
          />

          <div className="mt-3 flex items-center justify-between gap-4">

            <p className="text-xs text-[#78908B]">
              Please avoid sharing passwords or other unnecessary private information.
            </p>

            <p className="shrink-0 text-xs text-[#78908B]">
              {description.length} characters
            </p>

          </div>

        </section>

        {/* Helpful prompts */}
        <section className="mt-4 rounded-3xl border border-[#DCE8E5] bg-white p-6">

          <p className="font-semibold text-[#24443F]">
            If it helps, you can include:
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">

            <div className="rounded-2xl bg-[#F7FAF9] p-4">
              <p className="text-sm font-semibold">
                When?
              </p>

              <p className="mt-1 text-sm text-[#78908B]">
                Date, time, or approximate period.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F7FAF9] p-4">
              <p className="text-sm font-semibold">
                Where?
              </p>

              <p className="mt-1 text-sm text-[#78908B]">
                Campus, hostel, classroom, online, or elsewhere.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F7FAF9] p-4">
              <p className="text-sm font-semibold">
                Who was involved?
              </p>

              <p className="mt-1 text-sm text-[#78908B]">
                Only if you know and feel comfortable sharing.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F7FAF9] p-4">
              <p className="text-sm font-semibold">
                What would help?
              </p>

              <p className="mt-1 text-sm text-[#78908B]">
                Tell us what outcome or support you are looking for.
              </p>
            </div>

          </div>

        </section>

        {/* Privacy explanation */}
        <section className="mt-4 flex gap-4 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-6">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-[#0F766E]">
            🔒
          </div>

          <div>

            <p className="font-semibold text-[#24443F]">
              You are not choosing your privacy setting yet.
            </p>

            <p className="mt-1 text-sm leading-6 text-[#52716B]">
              Before submitting your report, we will clearly explain
              anonymous, confidential, and identified reporting so you
              can make an informed choice.
            </p>

          </div>

        </section>

        {/* Emergency */}
        <section className="mt-4 rounded-3xl border border-[#E8D8D4] bg-[#FFF8F6] p-6">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A5B4D]">
                NEED IMMEDIATE HELP?
              </p>

              <p className="mt-2 text-sm leading-6 text-[#765E58]">
                If you or someone else is in immediate danger, use emergency
                support rather than waiting for this report to be reviewed.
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

        {/* Continue */}
        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">

          <Link
            href="/student/speak-up"
            className="inline-flex items-center justify-center rounded-xl border border-[#C9D9D5] bg-white px-6 py-3.5 text-sm font-semibold text-[#24443F] transition hover:bg-[#F1F6F4]"
          >
            ← Back
          </Link>

          <button
            type="button"
            onClick={handleContinue}
            disabled={description.trim().length < 20}
            className="inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40"
            style={{
              backgroundColor: "#0F766E",
              color: "#FFFFFF",
            }}
          >
            Continue →
          </button>

        </div>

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

export default function DescribePage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
          <div className="mx-auto max-w-6xl px-6 py-20 text-center">
            <p className="text-sm text-[#647D78]">
              Loading...
            </p>
          </div>
        </main>
      }
    >
      <DescribeContent />
    </Suspense>
  );
}