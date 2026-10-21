"use client";

import Link from "next/link";

const courses = [
  {
    code: "EE201",
    name: "Network Theory",
    teachers: ["Dr. Anil Sharma"],
    status: "completed",
  },
  {
    code: "EE203",
    name: "Electrical Machines",
    teachers: ["Dr. Priya Mehta", "Prof. Rahul Verma"],
    status: "completed",
  },
  {
    code: "EE205",
    name: "Signals & Systems",
    teachers: ["Dr. Neha Kapoor"],
    status: "completed",
  },
  {
    code: "EE207",
    name: "Power Systems",
    teachers: ["Prof. Amit Singh"],
    status: "completed",
  },
  {
    code: "EE209",
    name: "Control Systems",
    teachers: ["Dr. Rohan Gupta"],
    status: "pending",
  },
  {
    code: "HS201",
    name: "Professional Communication",
    teachers: ["Dr. Simran Kaur"],
    status: "pending",
  },
];

export default function SemesterFeedbackPage() {
  const completed = courses.filter(
    (course) => course.status === "completed"
  ).length;

  const remaining = courses.length - completed;

  return (
    <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
      <section className="mx-auto max-w-6xl px-6 py-8 sm:px-10 lg:px-16">

        {/* Header */}
        <header className="flex items-center justify-between">
          <Link
            href="/student/voice"
            className="text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
          >
            ← Back to Student Voice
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
            SEMESTER FEEDBACK
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Your semester, in your words.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#52716B]">
            Share your experience of your courses, teaching, and overall
            semester. Your feedback helps your institution understand what
            is working and what could be better.
          </p>
        </section>

        {/* Progress */}
        <section className="mt-10 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-7 sm:p-9">
          <div className="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                SEMESTER 2026–27
              </p>

              <h2 className="mt-2 text-2xl font-semibold">
                {completed} of {courses.length} feedbacks completed
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#52716B]">
                {remaining > 0
                  ? `You have ${remaining} feedback${
                      remaining === 1 ? "" : "s"
                    } remaining.`
                  : "You have completed all required feedbacks."}
              </p>
            </div>

            <div className="shrink-0">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-8 border-white bg-[#D7EBE6]">
                <span className="text-lg font-semibold text-[#0F766E]">
                  {Math.round((completed / courses.length) * 100)}%
                </span>
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-7">
            <div className="h-2 overflow-hidden rounded-full bg-white">
              <div
                className="h-full rounded-full bg-[#0F766E] transition-all"
                style={{
                  width: `${(completed / courses.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </section>

        {/* Course list */}
        <section className="mt-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              YOUR REQUIRED FEEDBACK
            </p>

            <h2 className="mt-2 text-2xl font-semibold">
              Courses this semester
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#647D78]">
              Each applicable course requires one semester feedback
              submission. You can complete the remaining ones below.
            </p>
          </div>

          <div className="mt-6 space-y-4">
            {courses.map((course) => (
              <div
                key={course.code}
                className="rounded-3xl border border-[#DCE8E5] bg-white p-6 shadow-sm sm:p-7"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                  <div className="flex gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                        course.status === "completed"
                          ? "bg-[#EAF5F2] text-[#0F766E]"
                          : "bg-[#FFF8F6] text-[#9A5B4D]"
                      }`}
                    >
                      {course.status === "completed" ? "✓" : "!"}
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-semibold">
                          {course.name}
                        </h3>

                        <span className="text-xs font-medium text-[#78908B]">
                          {course.code}
                        </span>
                      </div>

                      <p className="mt-2 text-sm text-[#647D78]">
                        {course.teachers.join(" · ")}
                      </p>

                      <p className="mt-2 text-xs font-medium">
                        {course.status === "completed" ? (
                          <span className="text-[#0F766E]">
                            Feedback completed
                          </span>
                        ) : (
                          <span className="text-[#9A5B4D]">
                            Feedback required
                          </span>
                        )}
                      </p>
                    </div>
                  </div>

                  {course.status === "completed" ? (
                    <button
                      type="button"
                      className="shrink-0 rounded-xl border border-[#C9D9D5] bg-white px-5 py-3 text-sm font-semibold text-[#52716B]"
                    >
                      Completed
                    </button>
                  ) : (
                    <Link
                      href={`/student/voice/semester/course?code=${course.code}`}
                      className="inline-flex shrink-0 items-center justify-center rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0B5F59]"
                    >
                      Give feedback →
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* What the feedback includes */}
        <section className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-[#DCE8E5] bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              01
            </p>

            <h3 className="mt-3 font-semibold">
              Course experience
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#647D78]">
              Content, workload, assignments, assessments, resources, and
              overall course experience.
            </p>
          </div>

          <div className="rounded-3xl border border-[#DCE8E5] bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              02
            </p>

            <h3 className="mt-3 font-semibold">
              Teaching experience
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#647D78]">
              Clarity, pace, explanation, engagement, doubt resolution,
              availability, and teaching experience.
            </p>
          </div>

          <div className="rounded-3xl border border-[#DCE8E5] bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              03
            </p>

            <h3 className="mt-3 font-semibold">
              Overall semester
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#647D78]">
              Workload, timetable, campus experience, support services,
              and what could be improved.
            </p>
          </div>
        </section>

        {/* Privacy */}
        <section className="mt-6 flex gap-4 rounded-3xl border border-[#DCE8E5] bg-white p-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF5F2] text-sm font-semibold text-[#0F766E]">
            🔒
          </div>

          <div>
            <p className="font-semibold text-[#24443F]">
              Your completion is separate from your response.
            </p>

            <p className="mt-1 text-sm leading-6 text-[#647D78]">
              The institution can track whether required feedback has been
              completed. What you say follows the privacy rules configured
              for your institution and this feedback type.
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