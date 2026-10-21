"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";

type DraftReport = {
  concern: string;
  concernName: string;
  description: string;
};

const LOADING_DRAFT = "__SPEAK_UP_PRIVACY_LOADING__";

const privacyOptions = [
  {
    id: "anonymous",
    icon: "◌",
    title: "Anonymous",
    short:
      "Your identity is not shared with the institution through the normal report process.",
    details:
      "You can still receive updates and communicate through a protected case channel without revealing your identity to the institution.",
  },
  {
    id: "confidential",
    icon: "🔒",
    title: "Confidential",
    short:
      "Your identity is known only to authorized people handling the case.",
    details:
      "Your identity is protected and access is limited to authorized case handlers who need it to manage the concern.",
  },
  {
    id: "identified",
    icon: "✓",
    title: "Identified",
    short: "Your identity is attached to the report.",
    details:
      "The institution can see who submitted the report and may contact you directly as part of the case process.",
  },
];

function subscribeToDraft() {
  return () => {};
}

function getDraftSnapshot() {
  return window.sessionStorage.getItem("speakUpDraft");
}

function getServerDraftSnapshot() {
  return LOADING_DRAFT;
}

export default function PrivacyPage() {
  const router = useRouter();

  const [selectedPrivacy, setSelectedPrivacy] = useState("");

  const savedDraft = useSyncExternalStore(
    subscribeToDraft,
    getDraftSnapshot,
    getServerDraftSnapshot
  );

  const draft = useMemo<DraftReport | null>(() => {
    if (!savedDraft || savedDraft === LOADING_DRAFT) {
      return null;
    }

    try {
      const parsed: unknown = JSON.parse(savedDraft);

      if (typeof parsed !== "object" || parsed === null) {
        return null;
      }

      const data = parsed as Record<string, unknown>;

      if (
        typeof data.concern !== "string" ||
        !data.concern ||
        typeof data.description !== "string" ||
        !data.description
      ) {
        return null;
      }

      return {
        concern: data.concern,
        concernName:
          typeof data.concernName === "string" ? data.concernName : "",
        description: data.description,
      };
    } catch {
      return null;
    }
  }, [savedDraft]);

  useEffect(() => {
    if (savedDraft === LOADING_DRAFT) {
      return;
    }

    if (!draft) {
      router.replace("/student/speak-up");
    }
  }, [draft, router, savedDraft]);

  const handleContinue = () => {
    if (!draft || !selectedPrivacy) {
      return;
    }

    sessionStorage.setItem(
      "speakUpDraft",
      JSON.stringify({
        ...draft,
        privacy: selectedPrivacy,
      })
    );

    router.push("/student/speak-up/evidence");
  };

  if (savedDraft === LOADING_DRAFT || !draft) {
    return (
      <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center">
          <p className="text-sm text-[#647D78]">
            Loading your report...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
      <section className="mx-auto max-w-6xl px-6 py-8 sm:px-10 lg:px-16">
        {/* Header */}
        <header className="flex items-center justify-between">
          <Link
            href="/student/speak-up/describe"
            onClick={(event) => {
              event.preventDefault();
              router.back();
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
          >
            ← Back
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
            STEP 3 OF 5
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            How would you like your report handled?
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#52716B]">
            Choose the level of identity protection that feels right for
            this concern. We want you to understand what each option means
            before you submit anything.
          </p>
        </section>

        {/* Concern summary */}
        <section className="mt-10 rounded-3xl border border-[#DCE8E5] bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            YOUR CONCERN
          </p>

          <h2 className="mt-2 text-lg font-semibold">
            {draft.concernName || draft.concern}
          </h2>
        </section>

        {/* Privacy options */}
        <section className="mt-8">
          <p className="text-lg font-semibold">Choose one option</p>

          <div className="mt-4 space-y-4">
            {privacyOptions.map((option) => {
              const selected = selectedPrivacy === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedPrivacy(option.id)}
                  className={`block w-full rounded-3xl border p-6 text-left transition ${
                    selected
                      ? "border-[#0F766E] bg-[#EAF5F2] shadow-sm"
                      : "border-[#DCE8E5] bg-white hover:border-[#B8D2CC] hover:shadow-sm"
                  }`}
                >
                  <div className="flex gap-5">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-sm font-semibold ${
                        selected
                          ? "bg-[#0F766E] text-white"
                          : "bg-[#F1F6F4] text-[#0F766E]"
                      }`}
                    >
                      {option.icon}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-lg font-semibold">
                          {option.title}
                        </h3>

                        <div
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                            selected
                              ? "border-[#0F766E] bg-[#0F766E]"
                              : "border-[#B8C9C5] bg-white"
                          }`}
                        >
                          {selected && (
                            <span className="text-xs text-white">✓</span>
                          )}
                        </div>
                      </div>

                      <p className="mt-2 text-sm font-medium leading-6 text-[#52716B]">
                        {option.short}
                      </p>

                      <p className="mt-2 text-sm leading-6 text-[#78908B]">
                        {option.details}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Important anonymous note */}
        <section className="mt-6 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-6">
          <div className="flex gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-[#0F766E]">
              i
            </div>

            <div>
              <p className="font-semibold text-[#24443F]">
                Anonymous doesn&apos;t mean abandoned.
              </p>

              <p className="mt-1 text-sm leading-6 text-[#52716B]">
                Anonymous reports can still have a protected two-way
                communication channel so an authorized case handler can
                communicate with you without seeing your identity.
              </p>
            </div>
          </div>
        </section>

        {/* Important privacy boundary */}
        <section className="mt-4 rounded-3xl border border-[#DCE8E5] bg-white p-6">
          <div className="flex gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F1F6F4] text-sm font-semibold text-[#0F766E]">
              🔒
            </div>

            <div>
              <p className="font-semibold text-[#24443F]">
                Your private journal stays separate.
              </p>

              <p className="mt-1 text-sm leading-6 text-[#647D78]">
                Choosing a reporting option does not give your institution
                access to your private journal or individual wellbeing
                information.
              </p>
            </div>
          </div>
        </section>

        {/* Emergency */}
        <section className="mt-4 rounded-3xl border border-[#E8D8D4] bg-[#FFF8F6] p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A5B4D]">
                NEED IMMEDIATE HELP?
              </p>

              <p className="mt-2 text-sm leading-6 text-[#765E58]">
                If you or someone else is in immediate danger, use emergency
                support rather than waiting for this report to be reviewed.
              </p>
            </div>

            <Link
              href="/student/help"
              className="inline-flex shrink-0 items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition hover:opacity-90"
              style={{
                backgroundColor: "#17332F",
                color: "#FFFFFF",
                textDecoration: "none",
                minWidth: "170px",
              }}
            >
              Need Help Now →
            </Link>
          </div>
        </section>

        {/* Navigation */}
        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center justify-center rounded-xl border border-[#C9D9D5] bg-white px-6 py-3.5 text-sm font-semibold text-[#24443F] transition hover:bg-[#F1F6F4]"
          >
            ← Back
          </button>

          <button
            type="button"
            onClick={handleContinue}
            disabled={!selectedPrivacy}
            className="inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40"
            style={{
              backgroundColor: "#0F766E",
              color: "#FFFFFF",
            }}
          >
            Continue →
          </button>
        </div>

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