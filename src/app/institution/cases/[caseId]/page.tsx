"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import type { CaseStatus, PrototypeCase } from "@/lib/prototypeCases";
import CaseCommunication from "@/components/CaseCommunication";
import {
  getCaseByIdAction,
  updateCaseStatusAction,
  reassignCaseAction,
} from "@/app/student/speak-up/actions";

const statusOptions: CaseStatus[] = [
  "Received",
  "Assigned",
  "Under review",
  "Action taken",
  "Resolved",
];

const handlerOptions = [
  "Central Grievance Officer",
  "Student Affairs",
  "Academic Affairs",
  "Department Administration",
  "Hostel Administration",
  "Campus Safety",
  "Counselling & Wellbeing",
];

function formatDateTime(value?: string) {
  if (!value) return "Date unavailable";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

function statusStyle(status: CaseStatus) {
  if (status === "Resolved" || status === "Action taken") {
    return "bg-[#EAF5F2] text-[#0F766E]";
  }
  if (status === "Under review") {
    return "bg-[#F4F0E8] text-[#8A6A32]";
  }
  return "bg-[#F1F6F4] text-[#52716B]";
}

function severityStyle(severity?: string) {
  if (severity === "Critical") return "bg-[#FFF0ED] text-[#9A4135]";
  if (severity === "Urgent") return "bg-[#FFF4E8] text-[#9A6A2F]";
  return "bg-[#F1F6F4] text-[#52716B]";
}

function getTimelineEvents(caseData: any) {
  const events = [
    {
      title: "Report registered in system",
      detail: `Submitted into institutional database on ${formatDateTime(caseData.createdAt || caseData.submitted)}`,
      badge: "Intake",
      completed: true,
    },
    {
      title: `Assigned to ${caseData.handler || "Central Grievance Officer"}`,
      detail:
        caseData.handler && caseData.handler !== "Central Grievance Officer"
          ? "Case routed to designated department for review."
          : "Assigned to Central Grievance Officer for initial assessment.",
      badge: "Routing",
      completed: Boolean(caseData.handler),
    },
    {
      title: `Current Workflow State: ${caseData.status}`,
      detail:
        caseData.status === "Resolved"
          ? "This case has been resolved and formally closed."
          : caseData.status === "Action taken"
            ? "Action has been logged. Case awaiting final review or follow-up."
            : caseData.status === "Under review"
              ? "Department is actively investigating the concern."
              : "Report received and queued for review.",
      badge: "Progress",
      completed: caseData.status !== "Received",
    },
  ];

  if (caseData.updatedAt && caseData.updatedAt !== caseData.createdAt) {
    events.push({
      title: "Latest status modification",
      detail: `Record synchronized at ${formatDateTime(caseData.updatedAt || caseData.updated)}`,
      badge: "Updated",
      completed: true,
    });
  }

  return events;
}

export default function InstitutionCaseDetailsPage() {
  const params = useParams();
  const rawId = params?.caseId || params?.id;
  const caseId = Array.isArray(rawId) ? rawId[0] : (rawId as string);

  const [caseData, setCaseData] = useState<(PrototypeCase & { $id?: string; notes?: string }) | undefined>();
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState<CaseStatus>("Received");
  const [selectedHandler, setSelectedHandler] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [handlerMessage, setHandlerMessage] = useState("");
  const [savingStatus, setSavingStatus] = useState(false);
  const [savingHandler, setSavingHandler] = useState(false);

  useEffect(() => {
    if (!caseId || caseId === "undefined") return;

    let active = true;

    async function loadCase() {
      setLoading(true);
      const res = await getCaseByIdAction(caseId);
      if (!active) return;

      if (res.success && res.caseData) {
        const data = res.caseData as any;
        setCaseData(data);
        setSelectedStatus((data.status || "Received") as CaseStatus);
        setSelectedHandler(data.handler || "");
      } else {
        setCaseData(undefined);
      }
      setLoading(false);
    }

    loadCase();
    return () => {
      active = false;
    };
  }, [caseId]);

  async function handleSaveStatus() {
    if (!caseData || !caseData.$id) return;
    setSavingStatus(true);
    setStatusMessage("");

    const res = await updateCaseStatusAction(caseData.$id, selectedStatus);
    setSavingStatus(false);

    if (!res.success) {
      setStatusMessage("Unable to save the status.");
      return;
    }

    setCaseData((prev) =>
      prev
        ? {
            ...prev,
            status: selectedStatus,
            updatedAt: new Date().toISOString(),
          }
        : prev
    );
    setStatusMessage("Status updated successfully.");
  }

  async function handleReassign() {
    if (!caseData || !caseData.$id || !selectedHandler.trim()) return;
    setSavingHandler(true);
    setHandlerMessage("");

    const res = await reassignCaseAction(caseData.$id, selectedHandler);
    setSavingHandler(false);

    if (!res.success) {
      setHandlerMessage("Unable to save the reassignment.");
      return;
    }

    setCaseData((prev) =>
      prev
        ? {
            ...prev,
            handler: selectedHandler,
            updatedAt: new Date().toISOString(),
          }
        : prev
    );
    setHandlerMessage(`Reassigned to ${selectedHandler}.`);
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F7FAF9] p-10 text-center text-[#52716B]">
        Loading case details...
      </main>
    );
  }

  if (!caseData) {
    return (
      <main className="min-h-screen bg-[#F7FAF9] p-10 text-center text-[#17332F]">
        <h1 className="text-3xl font-semibold">Case not found</h1>
        <p className="mt-3 text-[#647D78]">
          This case ID is not present in the database.
        </p>
        <Link
          href="/institution/cases"
          className="mt-6 inline-flex rounded-xl bg-[#0F766E] px-5 py-3 text-white"
        >
          Back to cases
        </Link>
      </main>
    );
  }

  const timeline = getTimelineEvents(caseData);

  let initialMessages: any[] = [];
  try {
    if (caseData.notes) {
      const parsed = JSON.parse(caseData.notes);
      if (Array.isArray(parsed)) initialMessages = parsed;
    }
  } catch {
    initialMessages = [];
  }

  return (
    <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
      <section className="mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-14">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-5 border-b border-[#DCE8E5] pb-7">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F766E] text-lg font-semibold text-white">
              R
            </div>
            <div>
              <p className="text-lg font-semibold">Re-Set Life</p>
              <p className="text-sm text-[#52716B]">
                Education · Institution
              </p>
            </div>
          </div>

          <div className="text-right">
            <p className="text-sm font-semibold">North Valley University</p>
            <p className="text-xs text-[#78908B]">Student Affairs</p>
          </div>
        </header>

        {/* Back Link */}
        <div className="mt-9">
          <Link
            href="/institution/cases"
            className="text-sm font-semibold text-[#52716B] hover:text-[#0F766E]"
          >
            ← Back to cases
          </Link>
        </div>

        {/* Title & Badges */}
        <section className="mt-9 flex flex-col justify-between gap-6 lg:flex-row">
          <div className="max-w-4xl">
            <p className="text-sm font-bold tracking-wide text-[#0F766E]">
              {caseData.id} · {caseData.category}
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight">
              {caseData.title}
            </h1>
            <p className="mt-5 whitespace-pre-wrap text-base leading-7 text-[#52716B]">
              {caseData.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <span
              className={`h-fit rounded-full px-4 py-2 text-xs font-semibold ${severityStyle(caseData.severity)}`}
            >
              {caseData.severity}
            </span>
            <span
              className={`h-fit rounded-full px-4 py-2 text-xs font-semibold ${statusStyle(caseData.status)}`}
            >
              {caseData.status}
            </span>
          </div>
        </section>

        {/* Privacy notice banner */}
        <section className="mt-9 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-7">
          <p className="font-semibold text-[#24443F]">
            🔒 {caseData.privacy} report
          </p>
          <p className="mt-2 text-sm leading-6 text-[#52716B]">
            Handle this report according to its privacy level. Production
            access controls and audit logging must be implemented before real
            institutional use.
          </p>
        </section>

        {/* Case Information Grid */}
        <section className="mt-7 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
            CASE INFORMATION
          </h2>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-xs uppercase text-[#78908B]">Privacy</p>
              <p className="mt-2 font-semibold">{caseData.privacy}</p>
            </div>

            <div>
              <p className="text-xs uppercase text-[#78908B]">Handler</p>
              <p className="mt-2 font-semibold">{caseData.handler}</p>
            </div>

            <div>
              <p className="text-xs uppercase text-[#78908B]">Submitted</p>
              <p className="mt-2 font-semibold">
                {formatDateTime(caseData.createdAt || caseData.submitted)}
              </p>
            </div>

            <div>
              <p className="text-xs uppercase text-[#78908B]">Last update</p>
              <p className="mt-2 font-semibold">
                {formatDateTime(caseData.updatedAt || caseData.updated)}
              </p>
            </div>
          </div>
        </section>

        {/* Assignment & Status Controls */}
        <section className="mt-7 grid gap-6 lg:grid-cols-2">
          {/* Handler Assignment */}
          <div className="rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
              ASSIGNMENT
            </p>
            <h2 className="mt-2 text-2xl font-semibold">
              Who is responsible?
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#647D78]">
              Choose the team responsible for handling this case.
            </p>

            <div className="mt-5 rounded-2xl bg-[#F1F6F4] p-5">
              <p className="text-xs uppercase text-[#78908B]">
                Current handler
              </p>
              <p className="mt-2 font-semibold">{caseData.handler}</p>
            </div>

            <label
              htmlFor="case-handler"
              className="mt-5 block text-sm font-semibold"
            >
              Reassign to
            </label>

            <select
              id="case-handler"
              value={selectedHandler}
              onChange={(event) => {
                setSelectedHandler(event.target.value);
                setHandlerMessage("");
              }}
              className="mt-2 w-full rounded-xl border border-[#C9D9D5] bg-white px-4 py-3 text-sm outline-none focus:border-[#0F766E]"
            >
              {!handlerOptions.includes(selectedHandler) && selectedHandler && (
                <option value={selectedHandler}>{selectedHandler}</option>
              )}
              {handlerOptions.map((handler) => (
                <option key={handler} value={handler}>
                  {handler}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleReassign}
              disabled={
                savingHandler || !selectedHandler || selectedHandler === caseData.handler
              }
              className="mt-4 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0B5F59] disabled:cursor-not-allowed disabled:bg-[#B9CCC8]"
            >
              {savingHandler ? "Saving..." : "Save reassignment"}
            </button>

            {handlerMessage && (
              <p className="mt-3 text-sm font-semibold text-[#0F766E]">
                {handlerMessage}
              </p>
            )}
          </div>

          {/* Status Update */}
          <div className="rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
              CASE STATUS
            </p>
            <h2 className="mt-2 text-2xl font-semibold">Update the case</h2>
            <p className="mt-3 text-sm leading-6 text-[#647D78]">
              Update the status as the case progresses.
            </p>

            <label htmlFor="case-status" className="sr-only">
              Case status
            </label>

            <select
              id="case-status"
              value={selectedStatus}
              onChange={(event) => {
                setSelectedStatus(event.target.value as CaseStatus);
                setStatusMessage("");
              }}
              className="mt-6 w-full rounded-xl border border-[#C9D9D5] bg-white px-4 py-3 text-sm outline-none focus:border-[#0F766E]"
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleSaveStatus}
              disabled={savingStatus || selectedStatus === caseData.status}
              className="mt-4 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0B5F59] disabled:cursor-not-allowed disabled:bg-[#B9CCC8]"
            >
              {savingStatus ? "Saving..." : "Save status"}
            </button>

            {statusMessage && (
              <p className="mt-3 text-sm font-semibold text-[#0F766E]">
                {statusMessage}
              </p>
            )}
          </div>
        </section>

        {/* Dynamic Case History / Timeline */}
        <section className="mt-7 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
            CASE AUDIT & TIMELINE
          </p>
          <h2 className="mt-2 text-2xl font-semibold">
            Chronological History
          </h2>

          <div className="mt-6 space-y-6">
            {timeline.map((event, index) => (
              <div key={index} className="flex items-start gap-4">
                <div
                  className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                    event.completed
                      ? "bg-[#0F766E] text-white"
                      : "bg-[#E5EEEB] text-[#78908B]"
                  }`}
                >
                  ✓
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <p className="font-semibold text-[#17332F]">{event.title}</p>
                    <span className="rounded-md bg-[#F1F6F4] px-2 py-0.5 text-[11px] font-semibold text-[#52716B]">
                      {event.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#647D78]">{event.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Live Two-Way Safe Communication Channel */}
        <section className="mt-7">
          <CaseCommunication
            docId={caseData.$id!}
            initialMessages={initialMessages}
            currentRole="staff"
          />
        </section>

        {/* Evidence */}
        <section className="mt-7 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
            EVIDENCE
          </p>
          <h2 className="mt-2 text-2xl font-semibold">
            {caseData.evidence && caseData.evidence.length
              ? "Evidence metadata"
              : "No evidence attached"}
          </h2>
          <p className="mt-2 text-sm leading-6 text-[#647D78]">
            {caseData.evidence && caseData.evidence.length
              ? "Only filenames are stored. Actual file uploads are not connected yet."
              : "No evidence filenames were saved with this report."}
          </p>

          {caseData.evidence && caseData.evidence.length > 0 && (
            <ul className="mt-5 space-y-2">
              {caseData.evidence.map((file, index) => (
                <li
                  key={`${file}-${index}`}
                  className="break-all rounded-xl bg-[#F1F6F4] p-4 text-sm"
                >
                  {file}
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Privacy Note */}
        <section className="mt-7 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-6">
          <p className="font-semibold text-[#24443F]">
            Handle every case according to its privacy level.
          </p>
          <p className="mt-2 text-sm leading-6 text-[#52716B]">
            Anonymous reports protect the student&apos;s identity. Confidential
            reports should be visible only to authorized case handlers.
            Role-based access control and audit logging must be implemented
            before real institutional use.
          </p>
        </section>

        {/* Footer */}
        <footer className="mt-12 border-t border-[#DCE8E5] py-8">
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