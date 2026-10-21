"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const feelings = [
  { label: "Doing well", emoji: "😊" },
  { label: "Okay", emoji: "🙂" },
  { label: "A little off", emoji: "😐" },
  { label: "Struggling", emoji: "😟" },
  { label: "Having a difficult day", emoji: "😔" },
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

export default function CheckInPage() {
  const router = useRouter();
  const [feeling, setFeeling] = useState("");
  const [energy, setEnergy] = useState("");
  const [selectedFactors, setSelectedFactors] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const toggleFactor = (factor: string) => {
    setSelectedFactors((current) =>
      current.includes(factor)
        ? current.filter((item) => item !== factor)
        : [...current, factor]
    );
  };

  if (submitted) {
    return (
      <main className="checkin-page">
        <div className="checkin-container checkin-success">
          <div className="brand-mark">R</div>

          <p className="eyebrow">CHECK-IN COMPLETE</p>

          <h1>Thanks for checking in.</h1>

          <p className="success-copy">
            Taking a moment to notice how you are doing is already a useful
            step.
          </p>

          <div className="checkin-reflection">
            <strong>Your check-in is private.</strong>
            <p>
              Your personal wellbeing information is not shared with your
              institution by default.
            </p>
          </div>

          <button
            className="checkin-primary-button"
            onClick={() => router.push("/student")}
          >
            Back to your space
          </button>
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

          <p>
            Take a moment. There is no right or wrong answer.
          </p>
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

        <div className="checkin-footer">
          <p>
            Your responses are personal and are not shared with your
            institution by default.
          </p>

          <button
            className="checkin-primary-button"
            disabled={!feeling || !energy}
            onClick={() => setSubmitted(true)}
          >
            Continue
          </button>
        </div>
      </div>
    </main>
  );
}