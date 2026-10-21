"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";

type DraftReport = {
  concern: string;
  concernName: string;
  description: string;
  privacy: string;
};

type SelectedFile = {
  name: string;
  size: number;
  type: string;
};

const LOADING_DRAFT = "__SPEAK_UP_DRAFT_LOADING__";

function subscribeToSpeakUpDraft() {
  return () => {};
}

function getSpeakUpDraftSnapshot() {
  return window.sessionStorage.getItem("speakUpDraft");
}

function getServerSpeakUpDraftSnapshot() {
  return LOADING_DRAFT;
}

export default function EvidencePage() {
  const router = useRouter();

  const [files, setFiles] = useState<SelectedFile[]>([]);

  const savedDraft = useSyncExternalStore(
    subscribeToSpeakUpDraft,
    getSpeakUpDraftSnapshot,
    getServerSpeakUpDraftSnapshot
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
        !data.description ||
        typeof data.privacy !== "string" ||
        !data.privacy
      ) {
        return null;
      }

      return {
        concern: data.concern,
        concernName:
          typeof data.concernName === "string" ? data.concernName : "",
        description: data.description,
        privacy: data.privacy,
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

  const handleFiles = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files || []);

    const newFiles = selectedFiles.map((file) => ({
      name: file.name,
      size: file.size,
      type: file.type,
    }));

    setFiles((current) => [...current, ...newFiles]);

    event.target.value = "";
  };

  const removeFile = (index: number) => {
    setFiles((current) => current.filter((_, i) => i !== index));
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

  const handleContinue = () => {
    if (!draft) {
      return;
    }

    sessionStorage.setItem(
      "speakUpDraft",
      JSON.stringify({
        ...draft,
        evidence: files,
      })
    );

    router.push("/student/speak-up/review");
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

        {/* Hero */}
        <section className="mt-14 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
            STEP 4 OF 5
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Do you have any evidence?
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#52716B]">
            You can attach photos, videos, screenshots, documents, or
            other files that may help explain your concern.
          </p>
        </section>

        {/* Important optional message */}
        <section className="mt-10 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-7 sm:p-9">
          <div className="flex gap-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-lg text-[#0F766E]">
              i
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                EVIDENCE IS OPTIONAL
              </p>

              <h2 className="mt-2 text-xl font-semibold">
                You can continue without evidence.
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#52716B]">
                Not having photos, videos, screenshots, or other proof
                should never stop you from reporting a concern.
              </p>
            </div>
          </div>
        </section>

        {/* Upload area */}
        <section className="mt-8 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm sm:p-9">
          <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-[#C9D9D5] bg-[#FBFDFC] px-6 py-12 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF5F2] text-xl text-[#0F766E]">
              +
            </div>

            <h2 className="mt-5 text-lg font-semibold">
              Add supporting files
            </h2>

            <p className="mt-2 max-w-lg text-sm leading-6 text-[#78908B]">
              Choose files from your device. You can add more than one
              file if needed.
            </p>

            <label
              htmlFor="evidence-upload"
              className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-xl bg-[#0F766E] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0B5F59]"
            >
              Choose files
            </label>

            <input
              id="evidence-upload"
              type="file"
              multiple
              onChange={handleFiles}
              className="hidden"
              accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.txt"
            />

            <p className="mt-4 text-xs text-[#9AAEAA]">
              Photos, videos, audio, PDFs, documents and screenshots are
              supported.
            </p>
          </div>
        </section>

        {/* Selected files */}
        {files.length > 0 && (
          <section className="mt-4 rounded-3xl border border-[#DCE8E5] bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-[#24443F]">
                  Files selected
                </p>

                <p className="mt-1 text-sm text-[#78908B]">
                  {files.length} {files.length === 1 ? "file" : "files"} added
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {files.map((file, index) => (
                <div
                  key={`${file.name}-${index}`}
                  className="flex items-center justify-between gap-4 rounded-2xl bg-[#F7FAF9] p-4"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#24443F]">
                      {file.name}
                    </p>

                    <p className="mt-1 text-xs text-[#78908B]">
                      {formatFileSize(file.size)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFile(index)}
                    className="shrink-0 text-sm font-semibold text-[#9A5B4D] hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Safety / privacy note */}
        <section className="mt-4 rounded-3xl border border-[#DCE8E5] bg-white p-6">
          <div className="flex gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF5F2] text-sm font-semibold text-[#0F766E]">
              🔒
            </div>

            <div>
              <p className="font-semibold text-[#24443F]">
                Evidence is part of your report.
              </p>

              <p className="mt-1 text-sm leading-6 text-[#647D78]">
                Uploaded evidence should only be accessible to authorized
                people handling the case. Your evidence is not part of
                general student analytics.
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
            className="inline-flex items-center justify-center rounded-xl bg-[#0F766E] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0B5F59]"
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