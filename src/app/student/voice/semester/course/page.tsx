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

const ratingOptions = [
  "Very poor",
  "Poor",
  "Okay",
  "Good",
  "Very good",
];

function CourseFeedbackForm() {
  const searchParams = useSearchParams();
  const requestedCode = searchParams.get("code");

  const courseCode =
    requestedCode && courseData[requestedCode] ? requestedCode : "EE209";

  const [courseRating, setCourseRating] = useState("");
  const [workload, setWorkload] = useState("");
  const [resources, setResources] = useState("");

  const [teacherRatings, setTeacherRatings] = useState<
    Record<string, string>
  >({});

  const [teacherComments, setTeacherComments] = useState<
    Record<string, string>
  >({});

  const [courseComment, setCourseComment] = useState("");

  const course = courseData[courseCode];

  const setTeacherRating = (teacher: string, rating: string) => {
    setTeacherRatings((current) => ({
      ...current,
      [teacher]: rating,
    }));
  };

  const setTeacherComment = (teacher: string, comment: string) => {
    setTeacherComments((current) => ({
      ...current,
      [teacher]: comment,
    }));
  };

  const canContinue =
    courseRating &&
    workload &&
    resources &&
    course.teachers.every((teacher) => teacherRatings[teacher]);

  return (
    <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
      <section className="mx-auto max-w-5xl px-6 py-8 sm:px-10 lg:px-16">
        {/* Header */}
        <header className="flex items-center justify-between">
          <Link
            href="/student/voice/semester"
            className="text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
          >
            ← Back to semester feedback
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
            SEMESTER FEEDBACK · 1 OF 3
          </p>

          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#DCE8E5]">
            <div className="h-full w-1/3 rounded-full bg-[#0F766E]" />
          </div>
        </section>

        {/* Course heading */}
        <section className="mt-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-lg bg-[#EAF5F2] px-3 py-1 text-xs font-semibold text-[#0F766E]">
              {course.code}
            </span>

            <span className="text-sm text-[#78908B]">
              Required feedback
            </span>
          </div>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            {course.name}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-[#52716B]">
            Tell us about your experience with this course and the teaching.
            Honest feedback helps your institution understand what is working
            and where students need a better experience.
          </p>
        </section>

        {/* Course experience */}
        <section className="mt-12 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              01 · COURSE EXPERIENCE
            </p>

            <h2 className="mt-2 text-2xl font-semibold">
              How was your experience with this course?
            </h2>
          </div>

          {/* Overall course rating */}
          <div className="mt-8">
            <label className="text-sm font-semibold">
              Overall, how would you rate this course?
            </label>

            <div className="mt-4 grid gap-2 sm:grid-cols-5">
              {ratingOptions.map((rating) => (
                <button
                  type="button"
                  key={rating}
                  onClick={() => setCourseRating(rating)}
                  className={`rounded-xl border px-4 py-3 text-sm font-medium transition ${
                    courseRating === rating
                      ? "border-[#0F766E] bg-[#EAF5F2] text-[#0F766E]"
                      : "border-[#DCE8E5] bg-white text-[#52716B] hover:border-[#B8D2CC]"
                  }`}
                >
                  {rating}
                </button>
              ))}
            </div>
          </div>

          {/* Workload */}
          <div className="mt-9">
            <label className="text-sm font-semibold">
              How was the workload?
            </label>

            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              {["Too light", "About right", "Too heavy"].map((option) => (
                <button
                  type="button"
                  key={option}
                  onClick={() => setWorkload(option)}
                  className={`rounded-xl border px-4 py-3 text-sm font-medium transition ${
                    workload === option
                      ? "border-[#0F766E] bg-[#EAF5F2] text-[#0F766E]"
                      : "border-[#DCE8E5] bg-white text-[#52716B] hover:border-[#B8D2CC]"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Resources */}
          <div className="mt-9">
            <label className="text-sm font-semibold">
              How useful were the course resources?
            </label>

            <div className="mt-4 grid gap-2 sm:grid-cols-5">
              {ratingOptions.map((rating) => (
                <button
                  type="button"
                  key={rating}
                  onClick={() => setResources(rating)}
                  className={`rounded-xl border px-4 py-3 text-sm font-medium transition ${
                    resources === rating
                      ? "border-[#0F766E] bg-[#EAF5F2] text-[#0F766E]"
                      : "border-[#DCE8E5] bg-white text-[#52716B] hover:border-[#B8D2CC]"
                  }`}
                >
                  {rating}
                </button>
              ))}
            </div>
          </div>

          {/* Course comment */}
          <div className="mt-9">
            <label
              htmlFor="course-comment"
              className="text-sm font-semibold"
            >
              What could be improved in this course?
              <span className="ml-2 font-normal text-[#78908B]">
                Optional
              </span>
            </label>

            <textarea
              id="course-comment"
              value={courseComment}
              onChange={(event) => setCourseComment(event.target.value)}
              placeholder="Share anything that would help improve the course..."
              rows={5}
              className="mt-3 w-full resize-none rounded-2xl border border-[#DCE8E5] bg-[#FBFDFC] px-4 py-3 text-sm leading-6 outline-none transition placeholder:text-[#9AAEAA] focus:border-[#0F766E] focus:ring-2 focus:ring-[#D9EEEA]"
            />
          </div>
        </section>

        {/* Teaching experience */}
        <section className="mt-6 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              02 · TEACHING EXPERIENCE
            </p>

            <h2 className="mt-2 text-2xl font-semibold">
              How was the teaching?
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#647D78]">
              Each teacher is reviewed separately. Your responses are handled
              according to your institution&apos;s configured feedback privacy
              rules.
            </p>
          </div>

          <div className="mt-8 space-y-10">
            {course.teachers.map((teacher, index) => (
              <div
                key={teacher}
                className={
                  index > 0 ? "border-t border-[#E7EFED] pt-9" : ""
                }
              >
                <h3 className="text-lg font-semibold">{teacher}</h3>

                <div className="mt-6">
                  <label className="text-sm font-semibold">
                    Overall teaching experience
                  </label>

                  <div className="mt-4 grid gap-2 sm:grid-cols-5">
                    {ratingOptions.map((rating) => (
                      <button
                        type="button"
                        key={rating}
                        onClick={() => setTeacherRating(teacher, rating)}
                        className={`rounded-xl border px-4 py-3 text-sm font-medium transition ${
                          teacherRatings[teacher] === rating
                            ? "border-[#0F766E] bg-[#EAF5F2] text-[#0F766E]"
                            : "border-[#DCE8E5] bg-white text-[#52716B] hover:border-[#B8D2CC]"
                        }`}
                      >
                        {rating}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-7">
                  <label
                    htmlFor={`teacher-${index}`}
                    className="text-sm font-semibold"
                  >
                    Anything that could improve the teaching?
                    <span className="ml-2 font-normal text-[#78908B]">
                      Optional
                    </span>
                  </label>

                  <textarea
                    id={`teacher-${index}`}
                    value={teacherComments[teacher] ?? ""}
                    onChange={(event) =>
                      setTeacherComment(teacher, event.target.value)
                    }
                    placeholder="Share constructive feedback..."
                    rows={4}
                    className="mt-3 w-full resize-none rounded-2xl border border-[#DCE8E5] bg-[#FBFDFC] px-4 py-3 text-sm leading-6 outline-none transition placeholder:text-[#9AAEAA] focus:border-[#0F766E] focus:ring-2 focus:ring-[#D9EEEA]"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Privacy */}
        <section className="mt-6 flex gap-4 rounded-3xl border border-[#DCE8E5] bg-white p-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF5F2] text-sm text-[#0F766E]">
            🔒
          </div>

          <div>
            <p className="font-semibold text-[#24443F]">
              Your response is separate from your completion status.
            </p>

            <p className="mt-1 text-sm leading-6 text-[#647D78]">
              The institution can record that you completed this required
              feedback. What you say is handled according to the privacy
              configuration for semester feedback.
            </p>
          </div>
        </section>

        {/* Continue */}
        <section className="mt-8 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/student/voice/semester"
            className="text-center text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
          >
            Save and come back later
          </Link>

          <Link
            href={
              canContinue
                ? `/student/voice/semester/overall?code=${course.code}`
                : "#"
            }
            onClick={(event) => {
              if (!canContinue) {
                event.preventDefault();
              }
            }}
            className={`inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-sm font-semibold transition ${
              canContinue
                ? "bg-[#0F766E] text-white hover:bg-[#0B5F59]"
                : "cursor-not-allowed bg-[#DCE8E5] text-[#8AA19C]"
            }`}
          >
            Continue to overall semester →
          </Link>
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

export default function SemesterCourseFeedbackPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#F7FAF9] px-6 py-20 text-center text-[#17332F]">
          <p className="text-[#647D78]">Loading course feedback...</p>
        </main>
      }
    >
      <CourseFeedbackForm />
    </Suspense>
  );
}