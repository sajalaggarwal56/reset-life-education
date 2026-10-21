"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const courses = [
  {
    code: "EE201",
    name: "Network Theory",
    department: "Electrical Engineering",
    year: "2nd Year",
    responses: 118,
    experience: 4.2,
    workload: 3.8,
    teaching: 4.3,
  },
  {
    code: "EE203",
    name: "Electrical Machines",
    department: "Electrical Engineering",
    year: "2nd Year",
    responses: 104,
    experience: 3.9,
    workload: 4.1,
    teaching: 4.0,
  },
  {
    code: "EE205",
    name: "Signals & Systems",
    department: "Electrical Engineering",
    year: "2nd Year",
    responses: 121,
    experience: 4.1,
    workload: 3.7,
    teaching: 4.2,
  },
  {
    code: "EE207",
    name: "Power Systems",
    department: "Electrical Engineering",
    year: "3rd Year",
    responses: 96,
    experience: 3.7,
    workload: 4.3,
    teaching: 3.8,
  },
  {
    code: "EE209",
    name: "Control Systems",
    department: "Electrical Engineering",
    year: "3rd Year",
    responses: 87,
    experience: 3.6,
    workload: 4.4,
    teaching: 3.7,
  },
  {
    code: "CS201",
    name: "Data Structures",
    department: "Computer Science",
    year: "2nd Year",
    responses: 132,
    experience: 4.3,
    workload: 3.9,
    teaching: 4.4,
  },
  {
    code: "CS203",
    name: "Database Systems",
    department: "Computer Science",
    year: "2nd Year",
    responses: 109,
    experience: 4.0,
    workload: 3.8,
    teaching: 4.1,
  },
  {
    code: "ME201",
    name: "Engineering Mechanics",
    department: "Mechanical Engineering",
    year: "1st Year",
    responses: 94,
    experience: 3.8,
    workload: 4.0,
    teaching: 3.9,
  },
];

const insights = [
  {
    category: "ACADEMIC EXPERIENCE",
    title: "Academic workload is becoming a concern",
    description:
      "Students are reporting higher assignment density and assessment pressure across recent feedback cycles.",
    detail: "142 responses across 4 feedback cycles",
    status: "Needs attention",
  },
  {
    category: "TEACHING EXPERIENCE",
    title: "Teaching clarity is generally positive",
    description:
      "Most students report that course concepts are explained clearly, with some variation across departments.",
    detail: "4.1 / 5 average teaching clarity",
    status: "Positive",
  },
  {
    category: "CAMPUS EXPERIENCE",
    title: "Hostel connectivity remains a recurring issue",
    description:
      "Wi-Fi concerns continue to appear in student feedback, particularly from hostel residents.",
    detail: "68 mentions across recent feedback",
    status: "In progress",
  },
  {
    category: "STUDENT SUPPORT",
    title: "Students want easier access to counselling",
    description:
      "Students are asking for simpler appointment processes and greater awareness of available support.",
    detail: "41 mentions across 2 feedback cycles",
    status: "Under review",
  },
];

export default function InstitutionStudentVoicePage() {
  const [department, setDepartment] = useState("All departments");
  const [year, setYear] = useState("All years");
  const [course, setCourse] = useState("All courses");
  const [cycle, setCycle] = useState("Current semester");
  const [selectedInsight, setSelectedInsight] = useState<
    (typeof insights)[number] | null
  >(null);

  const filteredCourses = useMemo(() => {
    return courses.filter((item) => {
      const departmentMatch =
        department === "All departments" ||
        item.department === department;

      const yearMatch =
        year === "All years" ||
        item.year === year;

      const courseMatch =
        course === "All courses" ||
        item.code === course;

      return departmentMatch && yearMatch && courseMatch;
    });
  }, [department, year, course]);

  const courseOptions =
    department === "All departments"
      ? courses
      : courses.filter((item) => item.department === department);

  return (
    <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
      <section className="mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-14">

        {/* Header */}
        <header className="flex flex-col gap-5 border-b border-[#DCE8E5] pb-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F766E] text-lg font-semibold text-white">
              R
            </div>

            <div>
              <p className="text-lg font-semibold tracking-tight">
                Re-Set Life
              </p>

              <p className="text-sm text-[#52716B]">
                Education · Institution
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold">
                North Valley University
              </p>

              <p className="text-xs text-[#78908B]">
                Student Affairs
              </p>
            </div>

            <button
              type="button"
              className="rounded-xl border border-[#C9D9D5] bg-white px-4 py-2.5 text-sm font-semibold text-[#24443F]"
            >
              Account
            </button>
          </div>
        </header>

        {/* Back */}
        <div className="mt-8">
          <Link
            href="/institution"
            className="text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
          >
            ← Back to dashboard
          </Link>
        </div>

        {/* Hero */}
        <section className="mt-14">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
                STUDENT VOICE
              </p>

              <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                What are students telling you?
              </h1>

              <p className="mt-5 max-w-3xl text-base leading-7 text-[#52716B]">
                Understand student experience across courses, teaching,
                academics, campus life, and support services through
                continuous feedback.
              </p>
            </div>

            <div className="shrink-0 rounded-2xl border border-[#CFE3DE] bg-[#EAF5F2] px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                CURRENT CYCLE
              </p>

              <p className="mt-2 font-semibold">
                Semester 2026–27
              </p>

              <p className="mt-1 text-sm text-[#52716B]">
                Last updated today · 10:42 AM
              </p>
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="mt-12">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                FEEDBACK OVERVIEW
              </p>

              <h2 className="mt-2 text-2xl font-semibold">
                The campus pulse
              </h2>
            </div>

            <span className="hidden text-sm text-[#78908B] sm:block">
              Aggregate institutional view
            </span>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            <div className="rounded-2xl border border-[#DCE8E5] bg-white p-6 shadow-sm">
              <p className="text-sm text-[#647D78]">
                Feedback participation
              </p>

              <p className="mt-3 text-3xl font-semibold">
                74%
              </p>

              <p className="mt-2 text-sm text-[#52716B]">
                Across recent feedback cycles
              </p>

              <div className="mt-4 h-2 rounded-full bg-[#DCE8E5]">
                <div className="h-full w-[74%] rounded-full bg-[#0F766E]" />
              </div>
            </div>

            <div className="rounded-2xl border border-[#DCE8E5] bg-white p-6 shadow-sm">
              <p className="text-sm text-[#647D78]">
                Overall experience
              </p>

              <p className="mt-3 text-3xl font-semibold">
                3.8<span className="text-lg text-[#78908B]">/5</span>
              </p>

              <p className="mt-2 text-sm text-[#52716B]">
                Recent student rating
              </p>

              <p className="mt-4 text-sm font-semibold text-[#0F766E]">
                ↑ 0.2 from previous cycle
              </p>
            </div>

            <div className="rounded-2xl border border-[#DCE8E5] bg-white p-6 shadow-sm">
              <p className="text-sm text-[#647D78]">
                Semester feedback
              </p>

              <p className="mt-3 text-3xl font-semibold">
                68%
              </p>

              <p className="mt-2 text-sm text-[#52716B]">
                Required submissions completed
              </p>

              <p className="mt-4 text-sm font-semibold text-[#0F766E]">
                1,842 of 2,709 required
              </p>
            </div>

            <div className="rounded-2xl border border-[#DCE8E5] bg-white p-6 shadow-sm">
              <p className="text-sm text-[#647D78]">
                Suggestions received
              </p>

              <p className="mt-3 text-3xl font-semibold">
                126
              </p>

              <p className="mt-2 text-sm text-[#52716B]">
                This semester
              </p>

              <p className="mt-4 text-sm font-semibold text-[#0F766E]">
                18 require review
              </p>
            </div>

          </div>
        </section>

        {/* Filters */}
        <section className="mt-10 rounded-3xl border border-[#DCE8E5] bg-white p-6 shadow-sm sm:p-7">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              FILTER STUDENT EXPERIENCE
            </p>

            <p className="text-sm leading-6 text-[#647D78]">
              Narrow the institutional view by department, year, course,
              or feedback cycle.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {/* Department */}
            <label className="block">
              <span className="text-sm font-semibold text-[#24443F]">
                Department
              </span>

              <select
                value={department}
                onChange={(event) => {
                  setDepartment(event.target.value);
                  setCourse("All courses");
                }}
                className="mt-2 w-full rounded-xl border border-[#C9D9D5] bg-white px-4 py-3 text-sm text-[#24443F] outline-none focus:border-[#0F766E]"
              >
                <option>All departments</option>
                <option>Electrical Engineering</option>
                <option>Computer Science</option>
                <option>Mechanical Engineering</option>
              </select>
            </label>

            {/* Year */}
            <label className="block">
              <span className="text-sm font-semibold text-[#24443F]">
                Year
              </span>

              <select
                value={year}
                onChange={(event) => setYear(event.target.value)}
                className="mt-2 w-full rounded-xl border border-[#C9D9D5] bg-white px-4 py-3 text-sm text-[#24443F] outline-none focus:border-[#0F766E]"
              >
                <option>All years</option>
                <option>1st Year</option>
                <option>2nd Year</option>
                <option>3rd Year</option>
                <option>4th Year</option>
              </select>
            </label>

            {/* Course */}
            <label className="block">
              <span className="text-sm font-semibold text-[#24443F]">
                Course
              </span>

              <select
                value={course}
                onChange={(event) => setCourse(event.target.value)}
                className="mt-2 w-full rounded-xl border border-[#C9D9D5] bg-white px-4 py-3 text-sm text-[#24443F] outline-none focus:border-[#0F766E]"
              >
                <option value="All courses">All courses</option>

                {courseOptions.map((item) => (
                  <option key={item.code} value={item.code}>
                    {item.code} · {item.name}
                  </option>
                ))}
              </select>
            </label>

            {/* Feedback cycle */}
            <label className="block">
              <span className="text-sm font-semibold text-[#24443F]">
                Feedback cycle
              </span>

              <select
                value={cycle}
                onChange={(event) => setCycle(event.target.value)}
                className="mt-2 w-full rounded-xl border border-[#C9D9D5] bg-white px-4 py-3 text-sm text-[#24443F] outline-none focus:border-[#0F766E]"
              >
                <option>Current semester</option>
                <option>15-day pulse</option>
                <option>Monthly pulse</option>
                <option>Semester feedback</option>
                <option>Previous semester</option>
              </select>
            </label>

          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[#E5EEEB] pt-5">
            <p className="text-sm text-[#78908B]">
              Showing {filteredCourses.length} course
              {filteredCourses.length === 1 ? "" : "s"}
              {cycle !== "Current semester" &&
                ` · ${cycle}`}
            </p>

            <button
              type="button"
              onClick={() => {
                setDepartment("All departments");
                setYear("All years");
                setCourse("All courses");
                setCycle("Current semester");
              }}
              className="text-sm font-semibold text-[#0F766E] hover:text-[#0B5F59]"
            >
              Reset filters
            </button>
          </div>
        </section>

        {/* Emerging themes */}
        <section className="mt-12">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                EMERGING THEMES
              </p>

              <h2 className="mt-2 text-2xl font-semibold">
                What needs attention?
              </h2>

              <p className="mt-2 max-w-3xl text-sm leading-6 text-[#647D78]">
                Recurring patterns identified across recent student
                feedback. These are aggregate insights, not individual
                student reports.
              </p>
            </div>

            <Link
              href="/institution"
              className="hidden text-sm font-semibold text-[#0F766E] sm:block"
            >
              View dashboard →
            </Link>
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            {insights.map((insight) => (
              <div
                key={insight.title}
                className="rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                    {insight.category}
                  </p>

                  <span className="shrink-0 rounded-full bg-[#F1F6F4] px-3 py-1.5 text-xs font-semibold text-[#52716B]">
                    {insight.status}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-semibold">
                  {insight.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#647D78]">
                  {insight.description}
                </p>

                <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#E5EEEB] pt-4">
                  <p className="text-xs font-medium text-[#78908B]">
                    {insight.detail}
                  </p>

                  <button
                    type="button"
                    onClick={() => setSelectedInsight(insight)}
                    className="shrink-0 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0B5F59]"
                  >
                    Review insight
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Course experience */}
        <section className="mt-12">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            COURSE EXPERIENCE
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            How are courses performing?
          </h2>

          <p className="mt-2 max-w-3xl text-sm leading-6 text-[#647D78]">
            Aggregate course-level feedback can help institutions identify
            where students are having a stronger or weaker experience.
          </p>

          <div className="mt-6 overflow-hidden rounded-3xl border border-[#DCE8E5] bg-white shadow-sm">
            <div className="hidden grid-cols-[2fr_1fr_1fr_1fr_1fr] bg-[#F1F6F4] px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#52716B] md:grid">
              <span>Course</span>
              <span>Responses</span>
              <span>Experience</span>
              <span>Workload</span>
              <span>Teaching</span>
            </div>

            {filteredCourses.length === 0 ? (
              <div className="p-10 text-center">
                <p className="font-semibold">
                  No courses match these filters.
                </p>

                <p className="mt-2 text-sm text-[#647D78]">
                  Try changing the department, year, or course selection.
                </p>
              </div>
            ) : (
              filteredCourses.map((item) => (
                <div
                  key={item.code}
                  className="grid gap-3 border-t border-[#E5EEEB] px-6 py-5 md:grid-cols-[2fr_1fr_1fr_1fr_1fr] md:items-center"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-lg bg-[#EAF5F2] px-2.5 py-1 text-xs font-semibold text-[#0F766E]">
                        {item.code}
                      </span>

                      <span className="font-semibold">
                        {item.name}
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-[#78908B] md:hidden">
                      {item.department} · {item.year}
                    </p>
                  </div>

                  <div>
                    <span className="text-xs text-[#78908B] md:hidden">
                      Responses
                    </span>
                    <p className="font-semibold">
                      {item.responses}
                    </p>
                  </div>

                  <div>
                    <span className="text-xs text-[#78908B] md:hidden">
                      Experience
                    </span>
                    <p className="font-semibold">
                      {item.experience}/5
                    </p>
                  </div>

                  <div>
                    <span className="text-xs text-[#78908B] md:hidden">
                      Workload
                    </span>
                    <p className="font-semibold">
                      {item.workload}/5
                    </p>
                  </div>

                  <div>
                    <span className="text-xs text-[#78908B] md:hidden">
                      Teaching
                    </span>
                    <p className="font-semibold">
                      {item.teaching}/5
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Privacy */}
        <section className="mt-12 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm">
          <div className="flex gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF5F2]">
              🔒
            </div>

            <div>
              <p className="font-semibold text-[#24443F]">
                Student privacy remains protected.
              </p>

              <p className="mt-1 text-sm leading-6 text-[#647D78]">
                Institutional analytics are designed around aggregate
                student experience. Individual wellbeing information,
                private journals, and protected report identities are not
                exposed through this dashboard by default.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-[#F1F6F4] px-4 py-3 text-sm text-[#52716B]">
                  ✓ Individual student wellbeing is not shown here.
                </div>

                <div className="rounded-xl bg-[#F1F6F4] px-4 py-3 text-sm text-[#52716B]">
                  ✓ Private journals are never included in analytics.
                </div>

                <div className="rounded-xl bg-[#F1F6F4] px-4 py-3 text-sm text-[#52716B]">
                  ✓ Insights require sufficient responses.
                </div>

                <div className="rounded-xl bg-[#F1F6F4] px-4 py-3 text-sm text-[#52716B]">
                  ✓ Feedback is presented in aggregate.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Action Center */}
        <section className="mt-8 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-7 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                FROM FEEDBACK TO ACTION
              </p>

              <h2 className="mt-2 text-2xl font-semibold">
                What will your institution do next?
              </h2>

              <p className="mt-2 max-w-3xl text-sm leading-6 text-[#52716B]">
                Turn recurring student experiences into reviewed
                institutional actions and follow up with students to see
                whether the change actually helped.
              </p>
            </div>

            <Link
              href="/institution/actions"
              className="inline-flex shrink-0 items-center justify-center rounded-xl bg-[#0F766E] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0B5F59]"
            >
              Open Action Center →
            </Link>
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

      {/* Insight Modal */}
      {selectedInsight && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#17332F]/40 px-5">
          <div className="w-full max-w-2xl rounded-3xl bg-white p-7 shadow-2xl sm:p-9">

            <div className="flex items-start justify-between gap-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                  SLR INSTITUTIONAL INSIGHT
                </p>

                <h2 className="mt-3 text-2xl font-semibold">
                  {selectedInsight.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedInsight(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F1F6F4] text-[#52716B]"
              >
                ×
              </button>
            </div>

            <div className="mt-6 rounded-2xl border border-[#CFE3DE] bg-[#EAF5F2] p-5">
              <p className="text-sm leading-6 text-[#52716B]">
                {selectedInsight.description}
              </p>

              <p className="mt-4 text-sm font-semibold text-[#24443F]">
                Evidence: {selectedInsight.detail}
              </p>
            </div>

            <div className="mt-6">
              <p className="text-sm font-semibold">
                Recommended institutional review
              </p>

              <p className="mt-2 text-sm leading-6 text-[#647D78]">
                Review the underlying aggregate feedback, identify the
                relevant institutional owner, and decide whether an action
                should be created. SLR only suggests; an authorized
                institutional user must review and approve any action.
              </p>
            </div>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setSelectedInsight(null)}
                className="rounded-xl border border-[#C9D9D5] bg-white px-5 py-3 text-sm font-semibold text-[#52716B]"
              >
                Close
              </button>

              <Link
                href="/institution/actions"
                className="rounded-xl bg-[#0F766E] px-5 py-3 text-center text-sm font-semibold text-white"
              >
                Review in Action Center →
              </Link>
            </div>

          </div>
        </div>
      )}
    </main>
  );
}