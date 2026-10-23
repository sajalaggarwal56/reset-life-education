"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { Client, Databases, ID, Query, Account } from "appwrite";

const client = new Client()
  .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT || "https://sgp.cloud.appwrite.io/v1")
  .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID || "");

const databases = new Databases(client);
const account = new Account(client);

const DATABASE_ID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID || "reset-life-dev-db";
const COLLECTION_ID = "reset_sessions";

interface ActivityConfig {
  id: string;
  icon: string;
  title: string;
  description: string;
  duration: string;
  minutes: number;
  type: "breathing" | "grounding" | "mental";
  steps: string[];
}

const activities: ActivityConfig[] = [
  {
    id: "calm",
    icon: "◌",
    title: "Calm my mind",
    description: "Box breathing to reduce acute stress and slow down heart rate.",
    duration: "2 minutes",
    minutes: 2,
    type: "breathing",
    steps: [
      "Inhale slowly through your nose (4 seconds)",
      "Hold your breath gently (4 seconds)",
      "Exhale smoothly through your mouth (4 seconds)",
      "Pause and rest empty (4 seconds)",
    ],
  },
  {
    id: "focus",
    icon: "○",
    title: "Help me focus",
    description: "A mental clearing reset to pull scattered thoughts back into one line.",
    duration: "2 minutes",
    minutes: 2,
    type: "mental",
    steps: [
      "Drop your shoulders and unclench your jaw.",
      "Acknowledge the most urgent thought crowding your mind.",
      "Park it mentally on paper — it does not need solving right this second.",
      "Pick just ONE next tiny action to take after this timer ends.",
    ],
  },
  {
    id: "ground",
    icon: "✦",
    title: "Feel more grounded",
    description: "5-4-3-2-1 sensory exercise to bring your body out of fight-or-flight.",
    duration: "3 minutes",
    minutes: 3,
    type: "grounding",
    steps: [
      "Notice 5 things you can see around your room right now.",
      "Touch 4 things (desk texture, clothes, cool surface).",
      "Listen for 3 distinct sounds in the background.",
      "Identify 2 things you can smell or like the scent of.",
      "Notice 1 thing you are grateful for in this exact minute.",
    ],
  },
  {
    id: "sleep",
    icon: "◐",
    title: "Slow down before sleep",
    description: "Progressive relaxation to release built-up physical tension.",
    duration: "3 minutes",
    minutes: 3,
    type: "mental",
    steps: [
      "Tense your toes and feet tightly for 5s... then completely release.",
      "Tense your thighs and stomach for 5s... then let them sink.",
      "Roll your shoulders back, let your arms go heavy.",
      "Relax your facial muscles and let your breathing settle naturally.",
    ],
  },
  {
    id: "quick",
    icon: "↻",
    title: "I need a quick reset",
    description: "A 60-second micro-pause to step back from overwhelming noise.",
    duration: "1 minute",
    minutes: 1,
    type: "breathing",
    steps: [
      "Close your eyes or soften your gaze on one still object.",
      "Take two quick sniffs in through your nose.",
      "Release one long, continuous sigh out of your mouth.",
      "Let yourself be completely idle for the next 40 seconds.",
    ],
  },
];

export default function ResetZonePage() {
  const [selectedActivity, setSelectedActivity] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(120);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [currentSessionDocId, setCurrentSessionDocId] = useState<string | null>(null);
  const [postFeedback, setPostFeedback] = useState<string | null>(null);

  // Single-fire guard
  const sessionLoggedRef = useRef(false);

  // User lifetime sessions
  const [totalSessions, setTotalSessions] = useState(0);

  const selected = activities.find((a) => a.id === selectedActivity);

  const getUserId = async () => {
    try {
      const user = await account.get();
      return user.$id;
    } catch {
      let storedId = typeof window !== "undefined" ? localStorage.getItem("rsl_user_id") : null;
      if (!storedId) {
        storedId = "guest_" + Math.random().toString(36).substring(2, 9);
        localStorage.setItem("rsl_user_id", storedId);
      }
      return storedId;
    }
  };

  const fetchUserStats = async () => {
    try {
      const userId = await getUserId();
      if (!userId) return;

      const res = await databases.listDocuments(DATABASE_ID, COLLECTION_ID, [
        Query.equal("userId", userId),
      ]);

      setTotalSessions(res.total);
    } catch (err) {
      console.warn("Could not load reset stats:", err);
    }
  };

  useEffect(() => {
    fetchUserStats();
  }, []);

  // Timer countdown
  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setRunning(false);
          setCompleted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [running]);

  // Single-fire write on completion
  useEffect(() => {
    if (!completed || !selected || sessionLoggedRef.current) return;

    sessionLoggedRef.current = true;

    async function saveSession() {
      try {
        const userId = await getUserId();
        const doc = await databases.createDocument(
          DATABASE_ID,
          COLLECTION_ID,
          ID.unique(),
          {
            userId,
            activityId: selected!.id,
            activityTitle: selected!.title,
            durationMinutes: selected!.minutes,
          }
        );
        setCurrentSessionDocId(doc.$id);
        fetchUserStats();
      } catch (err) {
        console.error("Failed to log reset session:", err);
      }
    }

    saveSession();
  }, [completed, selected]);

  const startActivity = (id: string) => {
    setSelectedActivity(id);
    setRunning(false);
    setCompleted(false);
    setPostFeedback(null);
    setCurrentSessionDocId(null);
    sessionLoggedRef.current = false;

    const target = activities.find((a) => a.id === id);
    setSecondsLeft(target ? target.minutes * 60 : 120);
  };

  const resetActivity = () => {
    if (!selectedActivity) return;
    startActivity(selectedActivity);
  };

  const handleFeedback = async (feedback: string) => {
    setPostFeedback(feedback);
    if (!currentSessionDocId) return;

    try {
      await databases.updateDocument(
        DATABASE_ID,
        COLLECTION_ID,
        currentSessionDocId,
        { postReflection: feedback }
      );
    } catch (err) {
      console.error("Failed to update feedback:", err);
    }
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const getBreathingPaceCue = () => {
    const cycle = secondsLeft % 16;
    if (cycle >= 12) return { text: "Inhale slowly...", scale: "scale-110", color: "#0F766E" };
    if (cycle >= 8) return { text: "Hold gently...", scale: "scale-105", color: "#115E59" };
    if (cycle >= 4) return { text: "Exhale smoothly...", scale: "scale-95", color: "#047857" };
    return { text: "Pause & relax...", scale: "scale-100", color: "#475569" };
  };

  const paceCue = getBreathingPaceCue();

  if (selected) {
    return (
      <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
        <section className="mx-auto flex min-h-screen max-w-4xl flex-col px-6 py-8 sm:px-10 lg:px-16">

          {/* Header */}
          <header className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setSelectedActivity(null);
                setRunning(false);
                setCompleted(false);
                setPostFeedback(null);
                sessionLoggedRef.current = false;
              }}
              className="text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
            >
              ← Back to Reset Zone
            </button>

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

          {/* Exercise Details */}
          <section className="mt-12 flex flex-1 flex-col items-center text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
              RESET ZONE • {selected.duration.toUpperCase()}
            </p>

            <div className="mt-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-[#EAF5F2] text-2xl text-[#0F766E]">
              {selected.icon}
            </div>

            <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
              {selected.title}
            </h1>

            <p className="mt-3 max-w-xl text-base leading-7 text-[#647D78]">
              {selected.description}
            </p>

            {/* Exercise Card */}
            <div className="mt-8 w-full max-w-2xl rounded-3xl border border-[#CFE3DE] bg-white p-7 shadow-sm sm:p-10">
              {completed ? (
                <div className="py-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF5F2] text-xl font-semibold text-[#0F766E]">
                    ✓
                  </div>

                  <h2 className="mt-6 text-2xl font-semibold">
                    That&apos;s enough for now.
                  </h2>

                  <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#647D78]">
                    You paused and gave your nervous system room to breathe.
                  </p>

                  {/* 1-Click Reflection */}
                  <div className="mt-7 rounded-2xl bg-[#F7FAF9] p-5 border border-[#E4ECEA]">
                    <p className="text-sm font-semibold text-[#17332F]">
                      How do you feel after this pause?
                    </p>
                    <div className="mt-3 flex flex-wrap justify-center gap-2">
                      {["Calmer", "A bit lighter", "Same as before"].map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => handleFeedback(option)}
                          className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                            postFeedback === option
                              ? "bg-[#0F766E] text-white shadow-sm"
                              : "border border-[#C9D9D5] bg-white text-[#24443F] hover:bg-[#F1F6F4]"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={resetActivity}
                      className="rounded-xl border border-[#C9D9D5] bg-white px-5 py-3 text-sm font-semibold text-[#24443F] transition hover:bg-[#F1F6F4]"
                    >
                      Do it again
                    </button>

                    <Link
                      href="/student/reset"
                      className="rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0B5F59]"
                    >
                      Back to Re-Set
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  {/* Timer & Pulsing Feedback */}
                  <div
                    className={`mx-auto flex h-48 w-48 flex-col items-center justify-center rounded-full border-[8px] transition-all duration-700 ${
                      running && selected.type === "breathing"
                        ? `${paceCue.scale} border-[#0F766E]/30 bg-[#EAF5F2]/40`
                        : "border-[#EAF5F2] bg-transparent"
                    }`}
                  >
                    <p className="text-4xl font-semibold tracking-tight text-[#17332F]">
                      {formatTime(secondsLeft)}
                    </p>
                    <p
                      className="mt-1 text-xs uppercase tracking-[0.14em] font-semibold"
                      style={{ color: running && selected.type === "breathing" ? paceCue.color : "#78908B" }}
                    >
                      {running && selected.type === "breathing" ? paceCue.text : "Take your time"}
                    </p>
                  </div>

                  {/* Step-by-Step Guidance */}
                  <div className="mt-8 rounded-2xl bg-[#F7FAF9] border border-[#E4ECEA] p-5 text-left">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                      HOW TO PRACTICE:
                    </p>
                    <ol className="mt-3 space-y-2 text-sm text-[#475569]">
                      {selected.steps.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="font-semibold text-[#0F766E]">{idx + 1}.</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Controls */}
                  <div className="mt-7 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setRunning((current) => !current)}
                      className="rounded-xl bg-[#0F766E] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#0B5F59]"
                    >
                      {running ? "Pause" : "Begin Reset"}
                    </button>
                  </div>
                </>
              )}
            </div>
          </section>

          {/* Footer */}
          <footer className="mt-12 border-t border-[#DCE8E5] py-7 text-center">
            <p className="text-xs text-[#78908B]">
              Re-Set Life Education • Your personal wellbeing is private.
            </p>
          </footer>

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
              <p className="text-sm font-semibold">Re-Set Life</p>
              <p className="text-xs text-[#78908B]">Education</p>
            </div>
          </div>
        </header>

        {/* Hero */}
        <section className="mt-12">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
            RESET ZONE
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            What do you need
            <br />
            right now?
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#647D78]">
            Choose a guided technique below. Each activity offers clear steps to help you pause and reset.
          </p>
        </section>

        {/* Simplified Habit Stats Banner */}
        {totalSessions > 0 && (
          <section className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-[#CFE3DE] bg-[#EAF5F2] px-6 py-4">
            <div className="flex items-center gap-2 text-sm text-[#0F766E] font-medium">
              <span>✦</span>
              <span>Your Reset Habit:</span>
            </div>
            <div className="text-sm font-semibold text-[#17332F]">
              <span>{totalSessions} {totalSessions === 1 ? "session" : "sessions"} completed</span>
            </div>
          </section>
        )}

        {/* Activities Grid */}
        <section className="mt-8 grid gap-4 sm:grid-cols-2">
          {activities.map((activity) => (
            <button
              key={activity.id}
              type="button"
              onClick={() => startActivity(activity.id)}
              className="group rounded-3xl border border-[#DCE8E5] bg-white p-7 text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#BBD9D3] hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF5F2] text-lg text-[#0F766E]">
                  {activity.icon}
                </div>
                <span className="rounded-full bg-[#F1F6F4] px-3 py-1 text-xs font-medium text-[#52716B]">
                  {activity.duration}
                </span>
              </div>

              <h2 className="mt-7 text-xl font-semibold">
                {activity.title}
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#647D78]">
                {activity.description}
              </p>

              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#0F766E]">
                Start exercise
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </div>
            </button>
          ))}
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