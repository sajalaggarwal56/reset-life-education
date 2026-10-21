"use client";

import { useState } from "react";
import Link from "next/link";

const actions = [
  {
    id: "library",
    category: "ACADEMIC & FACILITIES",
    title: "Library hours extended during exams",
    shared:
      "Students asked for the library to remain open later during examination periods.",
    action:
      "The library will remain open until 11:00 PM during the current examination period.",
    status: "Completed",
    statusText: "The change is now in place.",
    update: "Updated 2 days ago",
  },
  {
    id: "mess",
    category: "HOSTEL & MESS",
    title: "Mess food quality review underway",
    shared:
      "Students raised recurring concerns about food quality and menu variety.",
    action:
      "The administration has started a monthly mess review with student representatives and the catering team.",
    status: "In progress",
    statusText: "The institution is currently working on this.",
    update: "Updated 5 days ago",
  },
  {
    id: "wifi",
    category: "CAMPUS FACILITIES",
    title: "Wi-Fi coverage being improved",
    shared:
      "Students reported connectivity issues in several academic and hostel areas.",
    action:
      "The IT team has identified low-coverage areas and is working on additional access points.",
    status: "In progress",
    statusText: "Work is currently underway.",
    update: "Updated 1 week ago",
  },
  {
    id: "counselling",
    category: "STUDENT SUPPORT",
    title: "Counselling appointment access reviewed",
    shared:
      "Students said it could be difficult to find suitable counselling appointment times.",
    action:
      "The student support team is reviewing appointment capacity and exploring additional availability.",
    status: "Under review",
    statusText: "The institution is reviewing the concern.",
    update: "Updated 1 week ago",
  },
];

const statusStyles: Record<string, string> = {
  Completed: "bg-[#EAF5F2] text-[#0F766E]",
  "In progress": "bg-[#EEF4F3] text-[#426B64]",
  "Under review": "bg-[#F5F1E8] text-[#8A6A35]",
};

export default function CampusLoopPage() {
  const [feedback, setFeedback] = useState<Record<string, string>>({});

  const handleFeedback = (id: string, value: string) => {
    setFeedback((current) => ({
      ...current,
      [id]: value,
    }));
  };

  return (
    <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
      <section className="mx-auto max-w-6xl px-6 py-8 sm:px-10 lg:px-16">

        {/* Header */}
        <header className="flex items-center justify-between">
          <Link
            href="/student"
            className="inline-flex items-center text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
          >
            ← Back to your space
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
            CAMPUS LOOP
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            What students share should lead somewhere.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#52716B]">
            See how student experiences are being turned into campus actions,
            and whether those actions are actually making a difference.
          </p>
        </section>

        {/* Core message */}
        <section className="mt-10 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-7 sm:p-9">
          <div className="grid gap-7 md:grid-cols-3">

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                01
              </p>

              <h2 className="mt-2 text-lg font-semibold">
                You Shared
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#52716B]">
                Students share experiences, concerns, feedback, and ideas.
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                02
              </p>

              <h2 className="mt-2 text-lg font-semibold">
                We Acted
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#52716B]">
                Institutions can turn recurring needs into visible actions
                and updates.
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                03
              </p>

              <h2 className="mt-2 text-lg font-semibold">
                You Tell Us
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#52716B]">
                Students can say whether the action actually helped.
              </p>
            </div>

          </div>
        </section>

        {/* Summary */}
        <section className="mt-10 grid gap-4 sm:grid-cols-3">

          <div className="rounded-3xl border border-[#DCE8E5] bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0F766E]">
              COMPLETED
            </p>

            <p className="mt-2 text-3xl font-semibold">
              1
            </p>

            <p className="mt-1 text-sm text-[#647D78]">
              action completed
            </p>
          </div>

          <div className="rounded-3xl border border-[#DCE8E5] bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0F766E]">
              IN PROGRESS
            </p>

            <p className="mt-2 text-3xl font-semibold">
              2
            </p>

            <p className="mt-1 text-sm text-[#647D78]">
              actions underway
            </p>
          </div>

          <div className="rounded-3xl border border-[#DCE8E5] bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0F766E]">
              UNDER REVIEW
            </p>

            <p className="mt-2 text-3xl font-semibold">
              1
            </p>

            <p className="mt-1 text-sm text-[#647D78]">
              concern being reviewed
            </p>
          </div>

        </section>

        {/* Actions */}
        <section className="mt-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              CAMPUS ACTIONS
            </p>

            <h2 className="mt-2 text-2xl font-semibold">
              What is happening on campus?
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#647D78]">
              These updates show how recurring student experiences can lead
              to visible institutional action.
            </p>
          </div>

          <div className="mt-6 grid gap-5">

            {actions.map((action) => (
              <article
                key={action.id}
                className="rounded-3xl border border-[#DCE8E5] bg-white p-6 shadow-sm sm:p-7"
              >
                <div className="flex flex-col gap-6">

                  {/* Top */}
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                        {action.category}
                      </p>

                      <h3 className="mt-2 text-xl font-semibold">
                        {action.title}
                      </h3>

                      <p className="mt-2 text-xs text-[#78908B]">
                        {action.update}
                      </p>
                    </div>

                    <span
                      className={`inline-flex w-fit rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[action.status]}`}
                    >
                      {action.status}
                    </span>

                  </div>

                  {/* Shared → Action */}
                  <div className="grid gap-4 md:grid-cols-2">

                    <div className="rounded-2xl bg-[#F7FAF9] p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#52716B]">
                        YOU SHARED
                      </p>

                      <p className="mt-3 text-sm leading-6 text-[#52716B]">
                        {action.shared}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-[#EAF5F2] p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0F766E]">
                        WE ACTED
                      </p>

                      <p className="mt-3 text-sm leading-6 text-[#52716B]">
                        {action.action}
                      </p>
                    </div>

                  </div>

                  {/* Status */}
                  <div className="border-t border-[#E7EFED] pt-5">
                    <p className="text-sm font-medium text-[#24443F]">
                      {action.statusText}
                    </p>
                  </div>

                  {/* Feedback */}
                  <div className="rounded-2xl border border-[#DCE8E5] p-5">

                    <p className="text-sm font-semibold">
                      Has this helped?
                    </p>

                    <p className="mt-1 text-sm text-[#647D78]">
                      Your response helps your institution understand whether
                      the action made a difference.
                    </p>

                    <div className="mt-4 flex flex-wrap gap-3">

                      {["Yes", "Somewhat", "Not yet"].map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() =>
                            handleFeedback(action.id, option)
                          }
                          className={`rounded-xl border px-5 py-2.5 text-sm font-semibold transition ${
                            feedback[action.id] === option
                              ? "border-[#0F766E] bg-[#EAF5F2] text-[#0F766E]"
                              : "border-[#CFE0DC] bg-white text-[#52716B] hover:border-[#9FC3BB] hover:bg-[#F7FAF9]"
                          }`}
                        >
                          {option}
                        </button>
                      ))}

                    </div>

                    {feedback[action.id] && (
                      <p className="mt-4 text-sm font-medium text-[#0F766E]">
                        Thanks. Your response has been noted.
                      </p>
                    )}

                  </div>

                </div>
              </article>
            ))}

          </div>
        </section>

        {/* Privacy */}
        <section className="mt-10 flex gap-4 rounded-3xl border border-[#DCE8E5] bg-white p-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF5F2] text-sm text-[#0F766E]">
            🔒
          </div>

          <div>
            <p className="font-semibold text-[#24443F]">
              Your response is used to understand whether an action helped.
            </p>

            <p className="mt-1 text-sm leading-6 text-[#647D78]">
              Campus Loop is designed to show institutional progress without
              exposing your private journal or individual wellbeing information.
            </p>
          </div>
        </section>

        {/* Closing */}
        <section className="mt-10 rounded-3xl border border-[#DCE8E5] bg-white p-7 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            THE CAMPUS LOOP
          </p>

          <h2 className="mt-3 text-2xl font-semibold">
            Sharing should not be the end of the conversation.
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#647D78]">
            Re-Set Life Education is designed to help institutions move from
            listening to action — and then understand whether that action
            actually improved the student experience.
          </p>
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