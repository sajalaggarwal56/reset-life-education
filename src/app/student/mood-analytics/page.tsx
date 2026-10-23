"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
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

export default function MoodAnalyticsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [checkIns, setCheckIns] = useState<CheckInDoc[]>([]);

  useEffect(() => {
    async function fetchAnalytics() {
      try {
        let userId = "";
        
        // 1. Try to get logged-in Appwrite account
        try {
          const user = await account.get();
          userId = user.$id;
        } catch {
          // 2. Fall back to browser local device ID
          userId = typeof window !== "undefined" ? localStorage.getItem("rsl_user_id") || "" : "";
        }

        // Critical privacy guard: If user is not identified, return empty
        if (!userId) {
          setCheckIns([]);
          setLoading(false);
          return;
        }

        // Query strictly by the individual's userId
        const res = await databases.listDocuments(
          DATABASE_ID,
          COLLECTION_ID,
          [
            Query.equal("userId", userId),
            Query.orderDesc("$createdAt"),
            Query.limit(30),
          ]
        );

        setCheckIns(res.documents as unknown as CheckInDoc[]);
      } catch (err) {
        console.error("Could not load mood analytics:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchAnalytics();
  }, []);

  const totalEntries = checkIns.length;
  const avgMood = totalEntries > 0
    ? (checkIns.reduce((acc, curr) => acc + (curr.moodScore || 3), 0) / totalEntries).toFixed(1)
    : "—";

  const factorCounts: { [key: string]: number } = {};
  checkIns.forEach((item) => {
    (item.factors || []).forEach((f) => {
      factorCounts[f] = (factorCounts[f] || 0) + 1;
    });
  });

  const sortedFactors = Object.entries(factorCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <main style={{ minHeight: "100vh", backgroundColor: "#f8fafc", padding: "2.5rem 1.5rem", fontFamily: "sans-serif" }}>
      <div style={{ maxWidth: "840px", margin: "0 auto" }}>
        
        {/* Navigation Bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
          <button
            onClick={() => router.push("/student")}
            style={{ background: "#ffffff", border: "1px solid #cbd5e1", borderRadius: "8px", padding: "8px 16px", cursor: "pointer", fontWeight: 500 }}
          >
            ← Back to Student Hub
          </button>
          <span style={{ fontSize: "0.85rem", color: "#64748b", fontWeight: 700, letterSpacing: "0.05em" }}>
            PRIVATE WELLBEING INSIGHTS
          </span>
        </div>

        <h1 style={{ fontSize: "2.2rem", color: "#0f172a", marginBottom: "0.5rem", fontWeight: 700 }}>
          My Wellbeing Journey
        </h1>
        <p style={{ color: "#475569", marginBottom: "2rem", fontSize: "1.05rem" }}>
          Consolidated reflections, mood trends, and primary life factors from your daily check-ins.
        </p>

        {loading ? (
          <div style={{ padding: "4rem", textAlign: "center", color: "#64748b" }}>Loading your report...</div>
        ) : totalEntries === 0 ? (
          <div style={{ background: "#ffffff", padding: "3.5rem 2rem", borderRadius: "16px", textAlign: "center", border: "1px solid #e2e8f0" }}>
            <h3 style={{ color: "#1e293b", marginBottom: "0.5rem", fontSize: "1.3rem" }}>No check-ins recorded yet</h3>
            <p style={{ color: "#64748b", marginBottom: "1.5rem" }}>Complete your first daily check-in to start generating personal trends.</p>
            <button
              onClick={() => router.push("/student/check-in")}
              style={{ background: "#0d9488", color: "#ffffff", border: "none", padding: "10px 22px", borderRadius: "8px", cursor: "pointer", fontWeight: 600 }}
            >
              Start Check-in
            </button>
          </div>
        ) : (
          <div style={{ display: "grid", gap: "1.5rem" }}>
            
            {/* KPI Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" }}>
              <div style={{ background: "#ffffff", padding: "1.5rem", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                <p style={{ fontSize: "0.8rem", color: "#64748b", margin: 0, textTransform: "uppercase", fontWeight: 600 }}>Average Mood</p>
                <h2 style={{ fontSize: "2.2rem", color: "#0f766e", margin: "0.5rem 0 0", fontWeight: 700 }}>
                  {avgMood} <span style={{ fontSize: "1rem", color: "#64748b", fontWeight: 400 }}>/ 5.0</span>
                </h2>
              </div>
              <div style={{ background: "#ffffff", padding: "1.5rem", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                <p style={{ fontSize: "0.8rem", color: "#64748b", margin: 0, textTransform: "uppercase", fontWeight: 600 }}>Total Check-ins</p>
                <h2 style={{ fontSize: "2.2rem", color: "#0f172a", margin: "0.5rem 0 0", fontWeight: 700 }}>{totalEntries}</h2>
              </div>
              <div style={{ background: "#ffffff", padding: "1.5rem", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                <p style={{ fontSize: "0.8rem", color: "#64748b", margin: 0, textTransform: "uppercase", fontWeight: 600 }}>Top Factor</p>
                <h2 style={{ fontSize: "1.4rem", color: "#0f172a", margin: "0.5rem 0 0", fontWeight: 700 }}>
                  {sortedFactors.length > 0 ? sortedFactors[0][0] : "None"}
                </h2>
              </div>
            </div>

            {/* Top Influencing Factors */}
            <div style={{ background: "#ffffff", padding: "1.5rem", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
              <h3 style={{ fontSize: "1.2rem", color: "#0f172a", marginBottom: "1rem", fontWeight: 600 }}>Top Factors Affecting You</h3>
              {sortedFactors.length === 0 ? (
                <p style={{ color: "#94a3b8" }}>No specific factors selected yet.</p>
              ) : (
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                  {sortedFactors.map(([factor, count]) => (
                    <div
                      key={factor}
                      style={{
                        background: "#f1f5f9",
                        padding: "8px 14px",
                        borderRadius: "20px",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        fontSize: "0.95rem",
                        color: "#334155"
                      }}
                    >
                      <span style={{ fontWeight: 600 }}>{factor}</span>
                      <span style={{ background: "#cbd5e1", borderRadius: "10px", padding: "2px 8px", fontSize: "0.75rem", color: "#1e293b", fontWeight: 600 }}>
                        {count} {count === 1 ? "time" : "times"}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Check-In History Log */}
            <div style={{ background: "#ffffff", padding: "1.5rem", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
              <h3 style={{ fontSize: "1.2rem", color: "#0f172a", marginBottom: "1rem", fontWeight: 600 }}>Recent Check-in Log</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {checkIns.map((item) => (
                  <div
                    key={item.$id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "14px 18px",
                      border: "1px solid #f1f5f9",
                      borderRadius: "8px",
                      background: "#fafafa"
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 600, color: "#1e293b", fontSize: "1rem" }}>
                        {item.feeling} • Energy: {item.energy}
                      </div>
                      <div style={{ fontSize: "0.85rem", color: "#64748b", marginTop: "4px" }}>
                        {item.factors?.length > 0 ? item.factors.join(", ") : "No factors tagged"}
                      </div>
                    </div>
                    <div style={{ fontSize: "0.85rem", color: "#94a3b8" }}>
                      {new Date(item.$createdAt).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}
      </div>
    </main>
  );
}