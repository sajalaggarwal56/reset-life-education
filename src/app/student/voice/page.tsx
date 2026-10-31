"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export interface CampusIssue {
  id: string;
  category: string;
  title: string;
  description: string;
  initialCount: number;
  status: "Completed" | "In progress" | "Under review" | "Needs Attention";
}

const defaultIssues: CampusIssue[] = [
  {
    id: "issue-mess",
    category: "HOSTEL & MESS",
    title: "The food of the mess is of very poor quality.",
    description: "Recurring feedback on hygiene, ingredient freshness, and dinner variety across campus hostels.",
    initialCount: 65,
    status: "Under review",
  },
  {
    id: "issue-workload",
    category: "ACADEMIC EXPERIENCE",
    title: "Academic workload and assessment pressure is compounding",
    description: "Multiple departments have overlapping mid-term assessments and lab submissions in the same 48-hour window.",
    initialCount: 142,
    status: "Needs Attention",
  },
  {
    id: "issue-wifi",
    category: "CAMPUS FACILITIES",
    title: "Hostel Wi-Fi latency and dead zones in residential blocks",
    description: "Intermittent connection drops during evening hours impacting online coursework and project submissions.",
    initialCount: 88,
    status: "In progress",
  },
  {
    id: "issue-counselling",
    category: "STUDENT SUPPORT",
    title: "Need for flexible campus counselling booking slots",
    description: "Demand for confidential, off-hours appointments to fit around dense laboratory and lecture schedules.",
    initialCount: 41,
    status: "Under review",
  },
];

const voiceOptions = [
  {
    label: "15-DAY PULSE",
    title: "How has campus been lately?",
    description: "A quick pulse to share what's been working, what's been difficult, and what needs attention.",
    meta: "About 2–3 minutes",
    href: "/student/voice/pulse",
    accent: "teal",
  },
  {
    label: "MONTHLY PULSE",
    title: "Take a deeper look.",
    description: "Share a little more about your recent academic, campus, and student experience.",
    meta: "About 5 minutes",
    href: "/student/voice/monthly",
    accent: "teal",
  },
  {
    label: "SEMESTER FEEDBACK",
    title: "Your course and teaching feedback.",
    description: "Complete your required semester feedback for courses, teachers, and your overall semester experience.",
    meta: "Required",
    href: "/student/voice/semester",
    accent: "warm",
  },
  {
    label: "SUGGESTIONS",
    title: "Have an idea?",
    description: "Share a suggestion whenever you see something that could make student life or campus better.",
    meta: "Anytime",
    href: "/student/voice/suggestions",
    accent: "teal",
  },
];

export default function StudentVoicePage() {
  const [topics, setTopics] = useState<CampusIssue[]>(defaultIssues);
  const [supportedTopics, setSupportedTopics] = useState<string[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});

  const loadIssues = () => {
    // 1. Load user upvotes
    const savedVotes = localStorage.getItem("rsl_supported_topics");
    if (savedVotes) {
      try {
        setSupportedTopics(JSON.parse(savedVotes));
      } catch {
        setSupportedTopics([]);
      }
    }

    // 2. Load synced issues from shared storage
    const storedIssues = localStorage.getItem("rsl_shared_campus_issues");
    let activeList: CampusIssue[] = defaultIssues;

    if (storedIssues) {
      try {
        const parsed = JSON.parse(storedIssues);
        if (Array.isArray(parsed) && parsed.length > 0) {
          activeList = parsed;
        }
      } catch (e) {
        console.error(e);
      }
    } else {
      localStorage.setItem("rsl_shared_campus_issues", JSON.stringify(defaultIssues));
    }

    // Deduplicate items strictly by normalized title
    const seenTitles = new Set<string>();
    const uniqueList: CampusIssue[] = [];

    for (const item of activeList) {
      const normalized = (item.title || "").toLowerCase().trim();
      if (!seenTitles.has(normalized)) {
        seenTitles.add(normalized);
        uniqueList.push(item);
      }
    }

    setTopics(uniqueList);

    const initialMap: Record<string, number> = {};
    uniqueList.forEach((t) => {
      initialMap[t.id] = t.initialCount || 1;
    });
    setCounts((prev) => ({ ...initialMap, ...prev }));
  };

  useEffect(() => {
    loadIssues();

    const handleStorageChange = () => {
      loadIssues();
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("focus", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("focus", handleStorageChange);
    };
  }, []);

  const toggleSupport = (topicId: string) => {
    const isSupported = supportedTopics.includes(topicId);
    let updated: string[];

    if (isSupported) {
      updated = supportedTopics.filter((id) => id !== topicId);
      setCounts((prev) => ({ ...prev, [topicId]: (prev[topicId] || 1) - 1 }));
    } else {
      updated = [...supportedTopics, topicId];
      setCounts((prev) => ({ ...prev, [topicId]: (prev[topicId] || 0) + 1 }));
    }

    setSupportedTopics(updated);
    localStorage.setItem("rsl_supported_topics", JSON.stringify(updated));
  };

  const getStatusBadgeClass = (status: string) => {
    const s = (status || "").toLowerCase().trim();
    if (s === "completed") {
      return "bg-[#EAF5F2] text-[#0F766E] border border-[#CFE3DE]";
    }
    if (s === "in progress") {
      return "bg-blue-50 text-blue-700 border border-blue-200";
    }
    if (s === "needs attention") {
      return "bg-amber-50 text-amber-800 border border-amber-200";
    }
    // "under review" or default
    return "bg-purple-50 text-purple-700 border border-purple-200";
  };

  return (
    <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
      <section className="mx-auto max-w-6xl px-6 py-8 sm:px-10 lg:px-16">

        {/* Header */}
        <header className="flex items-center justify-between">
          <Link
            href="/student"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
          >
            ← Back to your space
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

        {/* Hero */}
        <section className="mt-14 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
            STUDENT VOICE
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Your experience
            <br />
            should count.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#52716B]">
            Share what&apos;s working, what could be better, and what your
            campus should know. Track ongoing institutional responses below in real time.
          </p>
        </section>

        {/* Community Pulse: Shared Issues with Live Institution Sync */}
        <section className="mt-12 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#E7EFED] pb-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#0F766E] animate-pulse" />
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                  COMMUNITY PULSE
                </p>
              </div>
              <h2 className="mt-1.5 text-2xl font-semibold text-[#17332F]">
                Active Campus Concerns
              </h2>
              <p className="mt-1 text-sm text-[#647D78]">
                Issues raised by fellow students and their live resolution status from campus administration.
              </p>
            </div>

            <Link
              href="/student/voice/suggestions"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#CFE3DE] bg-[#FAFCFB] px-4 py-2.5 text-xs font-semibold text-[#0F766E] transition hover:bg-[#EAF5F2]"
            >
              + Raise New Issue
            </Link>
          </div>

          <div className="mt-6 space-y-4">
            {topics.map((topic) => {
              const hasSupported = supportedTopics.includes(topic.id);
              const currentTotal = counts[topic.id] ?? topic.initialCount;

              return (
                <div
                  key={topic.id}
                  className="flex flex-col gap-4 rounded-2xl border border-[#E7EFED] bg-[#FAFCFB] p-5 sm:flex-row sm:items-center sm:justify-between transition hover:border-[#CFE3DE]"
                >
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] font-semibold tracking-wider text-[#78908B] uppercase">
                        {topic.category}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase ${getStatusBadgeClass(topic.status)}`}
                      >
                        {topic.status}
                      </span>
                    </div>

                    <h3 className="mt-2 text-base font-semibold text-[#17332F]">
                      {topic.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-[#647D78]">
                      {topic.description}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end">
                    <span className="text-xs font-medium text-[#78908B]">
                      <strong className="text-[#17332F]">{currentTotal}</strong> students experiencing this
                    </span>

                    <button
                      type="button"
                      onClick={() => toggleSupport(topic.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                        hasSupported
                          ? "bg-[#0F766E] text-white shadow-sm"
                          : "border border-[#CFE3DE] bg-white text-[#24443F] hover:bg-[#EAF5F2] hover:border-[#0F766E]"
                      }`}
                    >
                      {hasSupported ? "Supported ✓" : "I'm facing this too (+1)"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Feedback Options */}
        <section className="mt-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              SHARE YOUR EXPERIENCE
            </p>
            <h2 className="mt-2 text-2xl font-semibold">
              What would you like to share?
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#647D78]">
              Choose the type of feedback you want to give. You can return here whenever another feedback cycle becomes available.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {voiceOptions.map((option) => (
              <Link
                key={option.title}
                href={option.href}
                className="group block rounded-3xl border border-[#DCE8E5] bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#B8D2CC] hover:shadow-md sm:p-7"
              >
                <div className="flex items-start justify-between gap-5">
                  <div className="flex min-w-0 gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                        option.accent === "warm"
                          ? "bg-[#FFF3EF] text-[#9A5B4D]"
                          : "bg-[#EAF5F2] text-[#0F766E]"
                      }`}
                    >
                      {option.accent === "warm" ? "✓" : "•"}
                    </div>

                    <div>
                      <p
                        className={`text-xs font-semibold uppercase tracking-[0.14em] ${
                          option.accent === "warm"
                            ? "text-[#9A5B4D]"
                            : "text-[#0F766E]"
                        }`}
                      >
                        {option.label}
                      </p>

                      <h3 className="mt-2 text-lg font-semibold text-[#17332F]">
                        {option.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-[#647D78]">
                        {option.description}
                      </p>

                      <p className="mt-4 text-xs font-medium text-[#78908B]">
                        {option.meta}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 text-lg font-semibold text-[#0F766E] transition group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </Link>
            ))}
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