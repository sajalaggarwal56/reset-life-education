"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Client, Databases, Query, Account } from "appwrite";

const client = new Client()
  .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT || "https://sgp.cloud.appwrite.io/v1")
  .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID || "");

const databases = new Databases(client);
const account = new Account(client);

const DATABASE_ID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID || "reset-life-dev-db";
const COLLECTION_ID = "daily_check_ins";

interface CheckInDoc {
  $id: string;
  $createdAt: string;
  feeling: string;
  moodScore: number;
  energy: string;
  factors: string[];
}

export default function WellbeingPage() {
  const [loading, setLoading] = useState(true);
  const [checkIns, setCheckIns] = useState<CheckInDoc[]>([]);

  useEffect(() => {
    async function fetchWellbeingData() {
      try {
        let userId = "";
        try {
          const user = await account.get();
          userId = user.$id;
        } catch {
          userId = typeof window !== "undefined" ? localStorage.getItem("rsl_user_id") || "" : "";
        }

        if (!userId) {
          setCheckIns([]);
          setLoading(false);
          return;
        }

        const res = await databases.listDocuments(
          DATABASE_ID,
          COLLECTION_ID,
          [
            Query.equal("userId", userId),
            Query.orderDesc("$createdAt"),
            Query.limit(7),
          ]
        );

        setCheckIns(res.documents as unknown as CheckInDoc[]);
      } catch (err) {
        console.error("Failed to load wellbeing data:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchWellbeingData();
  }, []);

  // Compute Factors Frequency
  const factorMap: { [key: string]: number } = {};
  checkIns.forEach((item) => {
    (item.factors || []).forEach((f) => {
      factorMap[f] = (factorMap[f] || 0) + 1;
    });
  });

  const computedFactors = Object.entries(factorMap)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const totalCheckIns = checkIns.length;
  const topFactor = computedFactors.length > 0 ? computedFactors[0].name : null;

  // Format date nicely: "Today", "Yesterday", or "Oct 23"
  const formatDay = (dateStr: string) => {
    const d = new Date(dateStr);
    const now = new Date();
    const isToday = d.toDateString() === now.toDateString();
    
    const yesterday = new Date();
    yesterday.setDate(now.getDate() - 1);
    const isYesterday = d.toDateString() === yesterday.toDateString();

    if (isToday) return "Today";
    if (isYesterday) return "Yesterday";
    return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  };

  return (
    <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
      <section className="mx-auto max-w-6xl px-6 py-8 sm:px-10 lg:px-16">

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
            YOUR WELLBEING
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            How have you been doing?
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-[#647D78]">
            A private look at your recent check-ins, patterns, and the
            things that may be affecting how you feel.
          </p>
        </section>

        {/* Gentle Dynamic summary */}
        <section className="mt-8 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-7 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            A SMALL REFLECTION
          </p>

          <h2 className="mt-3 text-2xl font-semibold">
            {totalCheckIns >= 3
              ? "You've been checking in fairly regularly."
              : totalCheckIns > 0
              ? "You've begun building a clear reflection habit."
              : "Welcome to your reflection space."}
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#52716B]">
            {topFactor
              ? `${topFactor} has appeared in several of your recent check-ins. Taking a brief pause to process what is within your control can make things lighter.`
              : totalCheckIns > 0
              ? "Every check-in helps provide a clearer picture of your energy and daily patterns."
              : "Complete your first check-in to start noticing trends in your mood and energy levels."}
          </p>

          <p className="mt-4 text-xs text-[#78908B]">
            This is a reflection of your check-ins, not a diagnosis.
          </p>
        </section>

        {/* Recent check-ins */}
        <section className="mt-8 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                RECENT CHECK-INS
              </p>

              <h2 className="mt-2 text-2xl font-semibold">
                Your recent reflections
              </h2>
            </div>

            <span className="hidden text-xs text-[#78908B] sm:block">
              Last 7 entries
            </span>
          </div>

          <div className="mt-7 space-y-3">
            {loading ? (
              <p className="py-6 text-center text-sm text-[#78908B]">Loading your reflections...</p>
            ) : checkIns.length === 0 ? (
              <div className="py-6 text-center">
                <p className="text-sm text-[#78908B]">No check-in entries found yet.</p>
                <Link
                  href="/student/check-in"
                  className="mt-3 inline-block text-sm font-semibold text-[#0F766E] hover:underline"
                >
                  Complete your first check-in →
                </Link>
              </div>
            ) : (
              checkIns.map((item) => (
                <div
                  key={item.$id}
                  className="flex flex-col gap-3 rounded-2xl border border-[#E4ECEA] bg-[#FAFCFB] p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="text-sm font-semibold">
                      {formatDay(item.$createdAt)}
                    </p>

                    <p className="mt-1 text-sm text-[#647D78]">
                      {item.feeling}
                      {item.factors && item.factors.length > 0 && (
                        <span className="text-xs text-[#90A7A2]"> • {item.factors.join(", ")}</span>
                      )}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#EAF5F2] px-3 py-1.5 text-xs font-medium text-[#0F766E]">
                      {item.energy} energy
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Factors */}
        <section className="mt-8 grid gap-4 sm:grid-cols-2">

          <div className="rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              WHAT&apos;S BEEN AFFECTING YOU?
            </p>

            <h2 className="mt-2 text-xl font-semibold">
              Things you&apos;ve mentioned
            </h2>

            <div className="mt-6 space-y-4">
              {computedFactors.length === 0 ? (
                <p className="text-sm text-[#78908B]">No specific factors recorded yet.</p>
              ) : (
                computedFactors.map((factor) => {
                  const percent = Math.min(Math.round((factor.count / Math.max(totalCheckIns, 1)) * 100), 100);
                  return (
                    <div key={factor.name}>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">
                          {factor.name}
                        </span>

                        <span className="text-xs text-[#78908B]">
                          {factor.count} {factor.count === 1 ? "check-in" : "check-ins"}
                        </span>
                      </div>

                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#EAF0EE]">
                        <div
                          className="h-full rounded-full bg-[#72A9A1] transition-all duration-300"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Continue checking in */}
          <div className="rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF5F2] text-lg text-[#0F766E]">
              ◌
            </div>

            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              KEEP CHECKING IN
            </p>

            <h2 className="mt-2 text-xl font-semibold">
              Your patterns become clearer over time.
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#647D78]">
              A quick check-in takes less than a minute. There&apos;s no
              pressure to feel a certain way — the goal is simply to notice.
            </p>

            <Link
              href="/student/check-in"
              className="mt-6 inline-flex items-center rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0B5F59]"
            >
              Check in today →
            </Link>
          </div>

        </section>

        {/* Privacy */}
        <section className="mt-8 flex gap-4 rounded-3xl border border-[#CFE3DE] bg-[#F1F6F4] p-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-[#0F766E]">
            ✓
          </div>

          <div>
            <p className="font-semibold text-[#24443F]">
              This space is personal.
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