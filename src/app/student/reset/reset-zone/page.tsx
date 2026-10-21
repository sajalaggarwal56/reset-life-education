"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const activities = [
  {
    id: "calm",
    icon: "◌",
    title: "Calm my mind",
    description:
      "A slow breathing exercise to help you pause when everything feels a little too much.",
    duration: "2 minutes",
  },
  {
    id: "focus",
    icon: "○",
    title: "Help me focus",
    description:
      "A simple reset to clear some mental noise and bring your attention back to one thing.",
    duration: "2 minutes",
  },
  {
    id: "ground",
    icon: "✦",
    title: "Feel more grounded",
    description:
      "A short grounding exercise to reconnect with what is happening around you right now.",
    duration: "3 minutes",
  },
  {
    id: "sleep",
    icon: "◐",
    title: "Slow down before sleep",
    description:
      "A gentle wind-down exercise for when your mind is still active at the end of the day.",
    duration: "3 minutes",
  },
  {
    id: "quick",
    icon: "↻",
    title: "I need a quick reset",
    description:
      "A very short pause when you only have a minute and need to step away from the noise.",
    duration: "1 minute",
  },
];

export default function ResetZonePage() {
  const [selectedActivity, setSelectedActivity] = useState<string | null>(
    null
  );

  const [secondsLeft, setSecondsLeft] = useState(120);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);

  const selected = activities.find(
    (activity) => activity.id === selectedActivity
  );

  useEffect(() => {
    if (!running || secondsLeft <= 0) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((current) => {
        if (current <= 1) {
          window.clearInterval(timer);
          setRunning(false);
          setCompleted(true);
          return 0;
        }

        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [running, secondsLeft]);

  const startActivity = (id: string) => {
    setSelectedActivity(id);
    setRunning(false);
    setCompleted(false);

    const duration =
      id === "quick"
        ? 60
        : id === "ground" || id === "sleep"
          ? 180
          : 120;

    setSecondsLeft(duration);
  };

  const resetActivity = () => {
    if (!selectedActivity) return;

    startActivity(selectedActivity);
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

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
                <p className="text-sm font-semibold">
                  Re-Set Life
                </p>

                <p className="text-xs text-[#78908B]">
                  Education
                </p>
              </div>

            </div>

          </header>

          {/* Exercise */}
          <section className="mt-14 flex flex-1 flex-col items-center text-center">

            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
              RESET ZONE
            </p>

            <div className="mt-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-[#EAF5F2] text-2xl text-[#0F766E]">
              {selected.icon}
            </div>

            <h1 className="mt-7 text-3xl font-semibold tracking-tight sm:text-4xl">
              {selected.title}
            </h1>

            <p className="mt-4 max-w-xl text-base leading-7 text-[#647D78]">
              {selected.description}
            </p>

            {/* Exercise card */}
            <div className="mt-10 w-full max-w-2xl rounded-3xl border border-[#CFE3DE] bg-white p-8 shadow-sm sm:p-12">

              {completed ? (
                <div className="py-8">

                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF5F2] text-xl font-semibold text-[#0F766E]">
                    ✓
                  </div>

                  <h2 className="mt-6 text-2xl font-semibold">
                    That&apos;s enough for now.
                  </h2>

                  <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#647D78]">
                    You gave yourself a few minutes to pause. You can stay
                    here a little longer or return to your Re-Set space.
                  </p>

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
                  {/* Timer */}
                  <div className="mx-auto flex h-48 w-48 items-center justify-center rounded-full border-[10px] border-[#EAF5F2]">

                    <div>
                      <p className="text-4xl font-semibold tracking-tight text-[#17332F]">
                        {formatTime(secondsLeft)}
                      </p>

                      <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#78908B]">
                        Take your time
                      </p>
                    </div>

                  </div>

                  {/* Guidance */}
                  <div className="mt-10 rounded-2xl bg-[#F1F6F4] px-6 py-5">

                    <p className="text-sm font-semibold text-[#24443F]">
                      {selectedActivity === "calm"
                        ? "Breathe slowly."
                        : selectedActivity === "focus"
                          ? "Choose one thing to focus on."
                          : selectedActivity === "ground"
                            ? "Notice what is around you."
                            : selectedActivity === "sleep"
                              ? "Let your body slow down."
                              : "Pause. You don't need to do anything else right now."}
                    </p>

                    <p className="mt-2 text-sm leading-6 text-[#647D78]">
                      There is nothing to get perfect. The goal is simply to
                      give yourself a little space.
                    </p>

                  </div>

                  {/* Controls */}
                  <div className="mt-8 flex justify-center">

                    <button
                      type="button"
                      onClick={() => setRunning((current) => !current)}
                      className="rounded-xl bg-[#0F766E] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#0B5F59]"
                    >
                      {running ? "Pause" : "Begin"}
                    </button>

                  </div>

                </>
              )}

            </div>

          </section>

          {/* Privacy */}
          <section className="mt-10 flex gap-4 rounded-3xl border border-[#CFE3DE] bg-[#F1F6F4] p-6">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-[#0F766E]">
              ✓
            </div>

            <div>
              <p className="font-semibold text-[#24443F]">
                This space is personal.
              </p>

              <p className="mt-1 text-sm leading-6 text-[#647D78]">
                Your use of Reset Zone is part of your personal Re-Set
                experience and is not shared with your institution by default.
              </p>
            </div>

          </section>

          {/* Footer */}
          <footer className="mt-10 border-t border-[#DCE8E5] py-7">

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
            RESET ZONE
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            What do you need
            <br />
            right now?
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#647D78]">
            You don&apos;t need to know exactly what will help. Choose what feels
            closest, and we&apos;ll give you a simple place to start.
          </p>

        </section>

        {/* Activities */}
        <section className="mt-10 grid gap-4 sm:grid-cols-2">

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
                Start

                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </div>

            </button>
          ))}

        </section>

        {/* Gentle reminder */}
        <section className="mt-8 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-7">

          <p className="text-sm font-semibold text-[#24443F]">
            There is no right way to reset.
          </p>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#52716B]">
            Some days you may need to slow down. Other days you may need
            to move, focus, talk, or simply take a break. Choose whatever
            feels useful today.
          </p>

        </section>

        {/* Privacy */}
        <section className="mt-6 flex gap-4 rounded-3xl border border-[#DCE8E5] bg-white p-6">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF5F2] text-sm font-semibold text-[#0F766E]">
            ✓
          </div>

          <div>
            <p className="font-semibold text-[#24443F]">
              Your wellbeing is personal.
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