"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Client, Databases, ID, Account } from "appwrite";

const feelings = [
  { label: "Doing well", emoji: "😊", score: 5 },
  { label: "Okay", emoji: "🙂", score: 4 },
  { label: "A little off", emoji: "😐", score: 3 },
  { label: "Struggling", emoji: "😟", score: 2 },
  { label: "Having a difficult day", emoji: "😔", score: 1 },
];

const energyLevels = [
  "Low",
  "A little low",
  "Okay",
  "Good",
  "High",
];

const factors = [
  "Academics",
  "Exams",
  "Relationships",
  "Family",
  "Money",
  "Sleep",
  "Health",
  "Campus",
  "Career",
  "Something else",
];

// Appwrite initialization
const client = new Client()
  .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT || "https://sgp.cloud.appwrite.io/v1")
  .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID || "");

const databases = new Databases(client);
const account = new Account(client);

const DATABASE_ID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID || "reset-life-dev-db";
const COLLECTION_ID = "daily_check_ins";

export default function CheckInPage() {
  const router = useRouter();
  const [feeling, setFeeling] = useState("");
  const [energy, setEnergy] = useState("");
  const [selectedFactors, setSelectedFactors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleFactor = (factor: string) => {
    setSelectedFactors((current) =>
      current.includes(factor)
        ? current.filter((item) => item !== factor)
        : [...current, factor]
    );
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setError(null);

    try {
      let userId = "anonymous";
      try {
        const user = await account.get();
        userId = user.$id;
      } catch {
        const storedId = localStorage.getItem("rsl_user_id");
        if (storedId) {
          userId = storedId;
        } else {
          userId = "guest_" + Math.random().toString(36).substring(2, 9);
          localStorage.setItem("rsl_user_id", userId);
        }
      }

      const moodScore = feelings.find((f) => f.label === feeling)?.score || 3;

      await databases.createDocument(
        DATABASE_ID,
        COLLECTION_ID,
        ID.unique(),
        {
          userId,
          feeling,
          moodScore,
          energy,
          factors: selectedFactors,
        }
      );

      setSubmitted(true);
    } catch (err: any) {
      console.error("Failed to save check-in:", err);
      setError("Failed to save check-in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <main className="checkin-page">
        <div className="checkin-container checkin-success">
          <div className="brand-mark">R</div>

          <p className="eyebrow">CHECK-IN COMPLETE</p>

          <h1>Thanks for checking in.</h1>

          <p className="success-copy">
            Taking a moment to notice how you are doing is already a useful step.
          </p>

          <div className="checkin-reflection">
            <strong>Your check-in is private.</strong>
            <p>
              Your personal wellbeing information is not shared with your
              institution by default.
            </p>
          </div>

          <div style={{ display: "flex", gap: "12px", marginTop: "1rem" }}>
            <button
              className="checkin-primary-button"
              onClick={() => router.push("/student")}
            >
              Back to your space
            </button>
            <button
              className="checkin-primary-button"
              style={{ background: "#0f766e" }}
              onClick={() => router.push("/student/mood-analytics")}
            >
              View Mood Report →
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="checkin-page">
      <div className="checkin-container">
        <header className="checkin-header">
          <button
            className="back-button"
            onClick={() => router.push("/student")}
          >
            ← Back
          </button>

          <div className="checkin-brand">
            <div className="brand-mark">R</div>
            <div>
              <strong>Re-Set Life</strong>
              <span>Education</span>
            </div>
          </div>
        </header>

        <section className="checkin-intro">
          <p className="eyebrow">DAILY CHECK-IN</p>

          <h1>How are you doing today?</h1>

          <p>Take a moment. There is no right or wrong answer.</p>
        </section>

        <section className="checkin-section">
          <h2>How are you feeling?</h2>

          <div className="choice-grid">
            {feelings.map((item) => (
              <button
                type="button"
                key={item.label}
                className={`choice-card ${
                  feeling === item.label ? "selected" : ""
                }`}
                onClick={() => setFeeling(item.label)}
              >
                <span className="choice-emoji">{item.emoji}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="checkin-section">
          <h2>How is your energy today?</h2>

          <div className="energy-row">
            {energyLevels.map((level) => (
              <button
                type="button"
                key={level}
                className={`energy-option ${
                  energy === level ? "selected" : ""
                }`}
                onClick={() => setEnergy(level)}
              >
                {level}
              </button>
            ))}
          </div>
        </section>

        <section className="checkin-section">
          <h2>What&apos;s affecting you today?</h2>

          <p className="section-description">
            Choose anything that feels relevant. You can select more than one.
          </p>

          <div className="factor-grid">
            {factors.map((factor) => (
              <button
                type="button"
                key={factor}
                className={`factor-option ${
                  selectedFactors.includes(factor) ? "selected" : ""
                }`}
                onClick={() => toggleFactor(factor)}
              >
                {factor}
              </button>
            ))}
          </div>
        </section>

        {error && (
          <p style={{ color: "#ef4444", fontSize: "0.9rem", marginTop: "1rem" }}>
            {error}
          </p>
        )}

        <div className="checkin-footer">
          <p>
            Your responses are personal and are not shared with your
            institution by default.
          </p>

          <button
            className="checkin-primary-button"
            disabled={!feeling || !energy || submitting}
            onClick={handleSubmit}
          >
            {submitting ? "Saving..." : "Continue"}
          </button>
        </div>
      </div>
    </main>
  );
}