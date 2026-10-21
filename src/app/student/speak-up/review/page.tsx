"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { createCase } from "@/lib/prototypeCases";
import { account } from "@/lib/appwriteAuth";
import { submitSpeakUpReportAction } from "../actions";

type DraftReport = {
  concern: string;
  concernName: string;
  description: string;
  privacy: string;
  evidence?: {
    name: string;
    size: number;
    type: string;
  }[];
};

const LOADING_DRAFT = "__SPEAK_UP_REVIEW_LOADING__";

function subscribeToDraft() {
  return () => {};
}

function getDraftSnapshot() {
  return window.sessionStorage.getItem("speakUpDraft");
}

function getServerDraftSnapshot() {
  return LOADING_DRAFT;
}

function parseDraft(savedDraft: string | null): DraftReport | null {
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
      !data.description ||
      typeof data.privacy !== "string" ||
      !["anonymous", "confidential", "identified"].includes(data.privacy)
    ) {
      return null;
    }

    const evidence = Array.isArray(data.evidence)
      ? data.evidence.filter(
          (file): file is DraftReport["evidence"] extends
            (infer T)[] | undefined
            ? T
            : never =>
            typeof file === "object" &&
            file !== null &&
            "name" in file &&
            typeof file.name === "string" &&
            "size" in file &&
            typeof file.size === "number" &&
            "type" in file &&
            typeof file.type === "string"
        )
      : [];

    return {
      concern: data.concern,
      concernName:
        typeof data.concernName === "string"
          ? data.concernName
          : data.concern,
      description: data.description,
      privacy: data.privacy,
      evidence,
    };
  } catch {
    return null;
  }
}

export default function ReviewPage() {
  const router = useRouter();

  const [submitted, setSubmitted] = useState(false);
  const [caseId, setCaseId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const savedDraft = useSyncExternalStore(
    subscribeToDraft,
    getDraftSnapshot,
    getServerDraftSnapshot
  );

  const draft = useMemo(() => parseDraft(savedDraft), [savedDraft]);

  useEffect(() => {
    if (savedDraft === LOADING_DRAFT) {
      return;
    }

    if (!draft) {
      router.replace("/student/speak-up");
    }
  }, [draft, router, savedDraft]);

  const handleSubmit = async () => {
    if (!draft || submitted || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    const privacyMap: Record<
      string,
      "Anonymous" | "Confidential" | "Identified"
    > = {
      anonymous: "Anonymous",
      confidential: "Confidential",
      identified: "Identified",
    };

    // Grab the real authenticated Appwrite student ID
    let currentStudentId = "";
    try {
      const user = await account.get();
      currentStudentId = user.$id;
    } catch {
      // If student is not logged in, force sign-in
      router.push("/student/login");
      return;
    }

    const chosenPrivacy = privacyMap[draft.privacy] ?? "Confidential";
    const evidenceList = draft.evidence?.map((file) => file.name) ?? [];

    // Save to Appwrite with the authenticated student's ID attached
    const result = await submitSpeakUpReportAction({
      category: draft.concernName,
      title: draft.concernName,
      description: draft.description,
      privacy: chosenPrivacy,
      severity: "Normal",
      evidence: evidenceList,
      studentId: currentStudentId,
      studentReference: draft.privacy === "anonymous" ? undefined : currentStudentId,
    });

    if (!result.success) {
      setIsSubmitting(false);
      setSubmitError(result.error || "Failed to submit report. Please check your connection.");
      return;
    }

    const assignedCaseId = result.caseId;

    try {
      createCase({
        studentId: currentStudentId,
        category: draft.concernName,
        title: draft.concernName,
        description: draft.description,
        privacy: chosenPrivacy,
        severity: "Normal",
        status: "Received",
        overdue: false,
        handler: "Central Grievance Officer",
        evidence: evidenceList,
      });
    } catch {
      // Ignore if localStorage fallback fails
    }

    setCaseId(assignedCaseId);
    setSubmitted(true);
    setIsSubmitting(false);

    sessionStorage.setItem(
      "speakUpSubmittedCase",
      JSON.stringify({
        ...draft,
        caseId: assignedCaseId,
        status: "Received",
        submittedAt: new Date().toISOString(),
      })
    );
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) {
      return `${bytes} B`;
    }

    if (bytes < 1024 * 1024) {
      return `${Math.round(bytes / 1024)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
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

  if (submitted) {
    return (
      <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
        <section className="mx-auto max-w-4xl px-6 py-10 sm:px-10">
          <header className="flex items-center justify-between">
            <Link
              href="/student"
              className="text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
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

          <section className="mt-20 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF5F2] text-2xl font-semibold text-[#0F766E]">
              ✓
            </div>

            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
              REPORT RECEIVED
            </p>

            <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Thank you for speaking up.
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#52716B]">
              Your concern has been submitted through Re-Set Life Education.
              An authorized person can now review it according to your
              selected privacy setting.
            </p>
          </section>

          <section className="mt-10 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-7 text-center sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              YOUR CASE ID
            </p>

            <p className="mt-4 text-3xl font-semibold tracking-[0.08em] text-[#17332F]">
              {caseId}
            </p>

            <p className="mt-3 text-sm leading-6 text-[#52716B]">
              Keep this ID somewhere safe. You can use it to identify
              this report when checking its status or communicating
              about the case.
            </p>
          </section>

          <section className="mt-5 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              CURRENT STATUS
            </p>

            <div className="mt-4 flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF5F2] text-sm font-semibold text-[#0F766E]">
                1
              </div>

              <div>
                <p className="font-semibold text-[#24443F]">Received</p>
                <p className="mt-1 text-sm text-[#78908B]">
                  Your report has been received and is awaiting review.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-[#F1F6F4] p-4">
                <p className="text-xs font-semibold text-[#0F766E]">1</p>
                <p className="mt-1 text-sm font-semibold">Received</p>
              </div>

              <div className="rounded-2xl border border-[#E1EBE8] bg-white p-4">
                <p className="text-xs text-[#78908B]">2</p>
                <p className="mt-1 text-sm font-semibold text-[#647D78]">
                  Under review
                </p>
              </div>

              <div className="rounded-2xl border border-[#E1EBE8] bg-white p-4">
                <p className="text-xs text-[#78908B]">3</p>
                <p className="mt-1 text-sm font-semibold text-[#647D78]">
                  Action / resolution
                </p>
              </div>
            </div>
          </section>

          <section className="mt-5 rounded-3xl border border-[#DCE8E5] bg-white p-7">
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF5F2] text-sm text-[#0F766E]">
                🔒
              </div>

              <div>
                <p className="font-semibold text-[#24443F]">
                  Your privacy choice was recorded.
                </p>

                <p className="mt-1 text-sm leading-6 text-[#647D78]">
                  Your report was submitted using the privacy setting
                  you selected. Your private journal and individual
                  wellbeing information remain separate from this report.
                </p>
              </div>
            </div>
          </section>

          {draft.privacy === "anonymous" && (
            <section className="mt-5 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-7">
              <p className="text-sm font-semibold text-[#24443F]">
                Anonymous doesn&apos;t mean abandoned.
              </p>

              <p className="mt-2 text-sm leading-6 text-[#52716B]">
                If an authorized case handler needs to communicate with
                you, Re-Set Life can provide a protected case channel
                without revealing your identity through the normal
                institutional workflow.
              </p>
            </section>
          )}

          <section className="mt-5 rounded-3xl border border-[#DCE8E5] bg-white p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              WHAT HAPPENS NEXT
            </p>

            <div className="mt-5 space-y-5">
              <div className="flex gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F1F6F4] text-sm font-semibold text-[#0F766E]">
                  1
                </div>

                <div>
                  <p className="font-semibold">
                    Your report enters the case system.
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[#78908B]">
                    The concern is routed to the institution&apos;s authorized
                    case handling process.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F1F6F4] text-sm font-semibold text-[#0F766E]">
                  2
                </div>

                <div>
                  <p className="font-semibold">
                    An authorized person reviews it.
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[#78908B]">
                    Access is limited according to the institution&apos;s
                    configured roles and permissions.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F1F6F4] text-sm font-semibold text-[#0F766E]">
                  3
                </div>

                <div>
                  <p className="font-semibold">
                    You can follow the case.
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[#78908B]">
                    Case updates and protected communication can be
                    provided when appropriate.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/student"
              className="inline-flex flex-1 items-center justify-center rounded-xl bg-[#0F766E] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0B5F59]"
            >
              Back to your space
            </Link>

            <Link
              href="/student/speak-up"
              className="inline-flex flex-1 items-center justify-center rounded-xl border border-[#C9D9D5] bg-white px-6 py-3.5 text-sm font-semibold text-[#24443F] transition hover:bg-[#F1F6F4]"
            >
              Report another concern
            </Link>
          </div>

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

  return (
    <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
      <section className="mx-auto max-w-6xl px-6 py-8 sm:px-10 lg:px-16">
        <header className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
          >
            ← Back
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

        <section className="mt-14 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
            STEP 5 OF 5
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Review your report.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#52716B]">
            Please check the information below before submitting.
            You can go back and change anything if needed.
          </p>
        </section>

        <section className="mt-10 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                YOUR CONCERN
              </p>

              <h2 className="mt-2 text-xl font-semibold">
                {draft.concernName}
              </h2>
            </div>

            <Link
              href="/student/speak-up"
              className="text-sm font-semibold text-[#0F766E] hover:underline"
            >
              Change
            </Link>
          </div>
        </section>

        <section className="mt-4 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                WHAT HAPPENED
              </p>

              <h2 className="mt-2 text-xl font-semibold">
                Your description
              </h2>
            </div>

            <Link
              href={`/student/speak-up/describe?concern=${encodeURIComponent(
                draft.concern
              )}`}
              className="text-sm font-semibold text-[#0F766E] hover:underline"
            >
              Change
            </Link>
          </div>

          <div className="mt-5 rounded-2xl bg-[#F7FAF9] p-5">
            <p className="whitespace-pre-wrap text-sm leading-7 text-[#52716B]">
              {draft.description}
            </p>
          </div>
        </section>

        <section className="mt-4 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                PRIVACY
              </p>

              <h2 className="mt-2 text-xl font-semibold capitalize">
                {draft.privacy}
              </h2>
            </div>

            <Link
              href="/student/speak-up/privacy"
              className="text-sm font-semibold text-[#0F766E] hover:underline"
            >
              Change
            </Link>
          </div>

          <p className="mt-3 text-sm leading-6 text-[#647D78]">
            {draft.privacy === "anonymous" &&
              "Your identity is not shared with the institution through the normal report process."}

            {draft.privacy === "confidential" &&
              "Your identity is available only to authorized people handling the case."}

            {draft.privacy === "identified" &&
              "Your identity is attached to the report and may be used to contact you as part of the case process."}
          </p>
        </section>

        <section className="mt-4 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                EVIDENCE
              </p>

              <h2 className="mt-2 text-xl font-semibold">
                {draft.evidence && draft.evidence.length > 0
                  ? `${draft.evidence.length} ${
                      draft.evidence.length === 1 ? "file" : "files"
                    } attached`
                  : "No evidence attached"}
              </h2>
            </div>

            <Link
              href="/student/speak-up/evidence"
              className="text-sm font-semibold text-[#0F766E] hover:underline"
            >
              Change
            </Link>
          </div>

          {draft.evidence && draft.evidence.length > 0 ? (
            <div className="mt-5 space-y-3">
              {draft.evidence.map((file, index) => (
                <div
                  key={`${file.name}-${index}`}
                  className="flex items-center justify-between gap-4 rounded-2xl bg-[#F7FAF9] p-4"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">
                      {file.name}
                    </p>

                    <p className="mt-1 text-xs text-[#78908B]">
                      {formatFileSize(file.size)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-sm leading-6 text-[#78908B]">
              That&apos;s okay. Evidence is optional and you can submit
              your concern without it.
            </p>
          )}
        </section>

        <section className="mt-5 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-7">
          <div className="flex gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-sm text-[#0F766E]">
              🔒
            </div>

            <div>
              <p className="font-semibold text-[#24443F]">
                Before you submit
              </p>

              <p className="mt-1 text-sm leading-6 text-[#52716B]">
                Your report will enter the institution&apos;s authorized
                case-handling process. Your private journal and
                individual wellbeing information are not included
                in this report.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-4 rounded-3xl border border-[#E8D8D4] bg-[#FFF8F6] p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A5B4D]">
                NEED IMMEDIATE HELP?
              </p>

              <p className="mt-2 text-sm leading-6 text-[#765E58]">
                If you or someone else is in immediate danger, use
                emergency support rather than waiting for this report
                to be reviewed.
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

        <section className="mt-8 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">
          <div className="text-center">
            <h2 className="text-xl font-semibold">Ready to submit?</h2>

            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-[#647D78]">
              Once submitted, your report will receive a case ID so
              you can identify it later.
            </p>

            {submitError && (
              <p className="mt-4 text-sm font-semibold text-red-600">
                {submitError}
              </p>
            )}

            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#0F766E] px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0B5F59] disabled:opacity-50"
            >
              {isSubmitting ? "Submitting to Appwrite..." : "Submit report →"}
            </button>
          </div>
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