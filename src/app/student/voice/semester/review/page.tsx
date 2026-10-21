"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";

const courseData: Record<
  string,
  {
    code: string;
    name: string;
    teachers: string[];
  }
> = {
  EE209: {
    code: "EE209",
    name: "Control Systems",
    teachers: ["Dr. Rohan Gupta"],
  },
  EE201: {
    code: "EE201",
    name: "Network Theory",
    teachers: ["Dr. Anil Sharma"],
  },
  EE203: {
    code: "EE203",
    name: "Electrical Machines",
    teachers: ["Dr. Priya Mehta", "Prof. Rahul Verma"],
  },
  EE205: {
    code: "EE205",
    name: "Signals & Systems",
    teachers: ["Dr. Neha Kapoor"],
  },
  EE207: {
    code: "EE207",
    name: "Power Systems",
    teachers: ["Prof. Amit Singh"],
  },
  HS201: {
    code: "HS201",
    name: "Professional Communication",
    teachers: ["Dr. Simran Kaur"],
  },
};

function SemesterReviewForm() {
  const searchParams = useSearchParams();
  const requestedCode = searchParams.get("code");

  const courseCode =
    requestedCode && courseData[requestedCode] ? requestedCode : "HS201";

  const [submitted, setSubmitted] = useState(false);
  const course = courseData[courseCode];

  if (submitted) {
    return (
      <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
        <section className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-12 sm:px-10">
          <div className="rounded-3xl border border-[#CFE3DE] bg-white p-8 text-center shadow-sm sm:p-12">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF5F2] text-2xl font-semibold text-[#0F766E]">
              ✓
            </div>

            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
              FEEDBACK SUBMITTED
            </p>

            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Thank you for sharing your experience.
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[#52716B]">
              Your semester feedback for <strong>{course.name}</strong> has
              been recorded. Your experience helps your institution understand
              what is working and what could be better.
            </p>

            <div className="mt-8 rounded-2xl bg-[#EAF5F2] p-5 text-left">
              <p className="text-sm font-semibold text-[#24443F]">
                Your completion has been recorded.
              </p>

              <p className="mt-2 text-sm leading-6 text-[#52716B]">
                Your completion status and your actual feedback response are
                handled separately according to the configured privacy rules.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/student/voice/semester"
                className="inline-flex items-center justify-center rounded-xl bg-[#0F766E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0B5F59]"
              >
                Back to semester feedback
              </Link>

              <Link
                href="/student/voice"
                className="inline-flex items-center justify-center rounded-xl border border-[#C9D9D5] bg-white px-6 py-3 text-sm font-semibold text-[#52716B] transition hover:bg-[#F1F6F4]"
              >
                Back to Student Voice
              </Link>
            </div>
          </div>

          <p className="mt-8 text-center text-sm text-[#78908B]">
            Re-Set Life Education · Your wellbeing. Your voice. Your campus.
          </p>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
      <section className="mx-auto max-w-5xl px-6 py-8 sm:px-10 lg:px-16">
        {/* Header */}
        <header className="flex items-center justify-between">
          <Link
            href={`/student/voice/semester/overall?code=${courseCode}`}
            className="text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
          >
            ← Back to overall semester
          </Link>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F766E] text-lg font-semibold text-white">
              R
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-semibold">Re-Set Life</p>
              <p className="text-xs text-[#78908B]">Education</p>
            </div>
          </div>
        </header>

        {/* Progress */}
        <section className="mt-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
            SEMESTER FEEDBACK · 3 OF 3
          </p>

          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#DCE8E5]">
            <div className="h-full w-full rounded-full bg-[#0F766E]" />
          </div>
        </section>

        {/* Hero */}
        <section className="mt-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-lg bg-[#EAF5F2] px-3 py-1 text-xs font-semibold text-[#0F766E]">
              REVIEW & SUBMIT
            </span>

            <span className="text-sm text-[#78908B]">Final step</span>
          </div>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Take one last look.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#52716B]">
            Review your semester feedback before completing this required
            submission.
          </p>
        </section>

        {/* Course */}
        <section className="mt-10 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                COURSE
              </p>

              <h2 className="mt-2 text-2xl font-semibold">{course.name}</h2>

              <p className="mt-1 text-sm text-[#78908B]">
                {course.code} · {course.teachers.join(" · ")}
              </p>
            </div>

            <Link
              href={`/student/voice/semester/course?code=${courseCode}`}
              className="text-sm font-semibold text-[#0F766E]"
            >
              Edit →
            </Link>
          </div>
        </section>

        {/* Submission summary */}
        <section className="mt-6 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            YOUR FEEDBACK
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            Course, teaching, and semester experience
          </h2>

          <div className="mt-7 space-y-4">
            {/* Course */}
            <div className="rounded-2xl border border-[#E7EFED] bg-[#FBFDFC] p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF5F2] text-sm font-semibold text-[#0F766E]">
                  01
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold">Course experience</h3>

                  <p className="mt-1 text-sm leading-6 text-[#647D78]">
                    Overall course rating, academic workload, course
                    resources, and optional improvement feedback.
                  </p>
                </div>

                <Link
                  href={`/student/voice/semester/course?code=${courseCode}`}
                  className="hidden text-sm font-semibold text-[#0F766E] sm:block"
                >
                  Edit
                </Link>
              </div>
            </div>

            {/* Teaching */}
            <div className="rounded-2xl border border-[#E7EFED] bg-[#FBFDFC] p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF5F2] text-sm font-semibold text-[#0F766E]">
                  02
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold">Teaching experience</h3>

                  <p className="mt-1 text-sm leading-6 text-[#647D78]">
                    Teaching feedback for {course.teachers.join(" and ")}.
                  </p>
                </div>

                <Link
                  href={`/student/voice/semester/course?code=${courseCode}`}
                  className="hidden text-sm font-semibold text-[#0F766E] sm:block"
                >
                  Edit
                </Link>
              </div>
            </div>

            {/* Overall */}
            <div className="rounded-2xl border border-[#E7EFED] bg-[#FBFDFC] p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF5F2] text-sm font-semibold text-[#0F766E]">
                  03
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold">
                    Overall semester experience
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-[#647D78]">
                    Your overall academic experience, timetable, campus
                    experience, support services, and improvement feedback.
                  </p>
                </div>

                <Link
                  href={`/student/voice/semester/overall?code=${courseCode}`}
                  className="hidden text-sm font-semibold text-[#0F766E] sm:block"
                >
                  Edit
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Privacy */}
        <section className="mt-6 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-7">
          <div className="flex gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-sm text-[#0F766E]">
              🔒
            </div>

            <div>
              <p className="font-semibold text-[#24443F]">
                Your completion is separate from your response.
              </p>

              <p className="mt-2 text-sm leading-6 text-[#52716B]">
                Your institution can record that you completed this required
                feedback. What you said is handled according to the configured
                privacy rules. Your private journal and individual wellbeing
                information are not included.
              </p>
            </div>
          </div>
        </section>

        {/* Final confirmation */}
        <section className="mt-6 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">
          <h2 className="text-xl font-semibold">Ready to submit?</h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#647D78]">
            By submitting, you confirm that you have reviewed your feedback and
            are ready to complete this required semester feedback.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-end">
            <Link
              href={`/student/voice/semester/overall?code=${courseCode}`}
              className="inline-flex items-center justify-center rounded-xl border border-[#C9D9D5] bg-white px-6 py-3.5 text-sm font-semibold text-[#52716B] transition hover:bg-[#F1F6F4]"
            >
              Go back
            </Link>

            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className="inline-flex items-center justify-center rounded-xl bg-[#0F766E] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0B5F59]"
            >
              Submit semester feedback →
            </button>
          </div>
        </section>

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

export default function SemesterReviewPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#F7FAF9] px-6 py-20 text-center text-[#17332F]">
          <p className="text-[#647D78]">Loading semester review...</p>
        </main>
      }
    >
      <SemesterReviewForm />
    </Suspense>
  );
}