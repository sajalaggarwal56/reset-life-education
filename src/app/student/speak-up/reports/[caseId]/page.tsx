import Link from "next/link";
import { notFound } from "next/navigation";
import { getCaseByIdAction } from "@/app/student/speak-up/actions";
import CaseCommunication from "@/components/CaseCommunication";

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

function statusPillStyle(status: string) {
  switch (status) {
    case "Resolved":
    case "Action taken":
      return "bg-[#EAF5F2] text-[#0F766E]";
    case "Under review":
    case "Assigned":
      return "bg-[#FFF4E8] text-[#9A6A2F]";
    case "Received":
    default:
      return "bg-[#EAF5F2] text-[#0F766E]";
  }
}

function getStudentTimeline(caseData: any) {
  return [
    {
      title: "Report Submitted",
      detail: `Your concern was safely filed on ${formatDateTime(caseData.submitted || caseData.createdAt)}.`,
      completed: true,
    },
    {
      title: "Routed to Responsible Authority",
      detail: `Assigned to: ${caseData.handler || "Central Grievance Officer"}.`,
      completed: Boolean(caseData.handler),
    },
    {
      title: `Current Status: ${caseData.status}`,
      detail:
        caseData.status === "Resolved"
          ? "This report has been resolved and officially closed."
          : caseData.status === "Action taken"
            ? "Action has been taken by the department. Resolution in progress."
            : caseData.status === "Under review"
              ? "The authorized team is actively assessing your report."
              : "Awaiting review by the assigned officer.",
      completed: caseData.status !== "Received",
    },
  ];
}

export default async function StudentCaseDetailPage({
  params,
}: {
  params: Promise<{ id?: string; caseId?: string }>;
}) {
  const resolvedParams = await params;
  const rawId = resolvedParams.id || resolvedParams.caseId;

  if (!rawId) {
    notFound();
  }

  const res = await getCaseByIdAction(rawId);

  if (!res.success || !res.caseData) {
    return (
      <main className="min-h-screen bg-[#F7FAF9] p-10 text-center text-[#17332F]">
        <div className="mx-auto max-w-lg rounded-3xl border border-[#DCE8E5] bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-semibold">Case not found</h1>
          <p className="mt-3 text-sm text-[#647D78]">
            This case ID is not available in the database. Return to My Reports and open a recently submitted report.
          </p>
          <Link
            href="/student/speak-up/reports"
            className="mt-6 inline-flex rounded-xl bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0B5F59]"
          >
            Back to My Reports
          </Link>
        </div>
      </main>
    );
  }

  const caseData = res.caseData;
  const timeline = getStudentTimeline(caseData);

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
      <section className="mx-auto max-w-4xl px-6 py-10 sm:px-8">
        <header className="flex items-center justify-between border-b border-[#DCE8E5] pb-6">
          <Link
            href="/student/speak-up/reports"
            className="text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
          >
            ← Back to My Reports
          </Link>
          <span className="font-mono text-sm font-semibold text-[#0F766E]">
            {caseData.id}
          </span>
        </header>

        <section className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
              {caseData.category}
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">
              {caseData.title}
            </h1>
          </div>

          <span
            className={`h-fit w-fit rounded-full px-4 py-1.5 text-xs font-semibold ${statusPillStyle(
              caseData.status
            )}`}
          >
            {caseData.status}
          </span>
        </section>

        <section className="mt-6 rounded-3xl border border-[#DCE8E5] bg-white p-6 shadow-sm sm:p-7">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
            REPORT DESCRIPTION
          </h2>
          <p className="mt-4 whitespace-pre-wrap text-base leading-7 text-[#405B55]">
            {caseData.description}
          </p>
        </section>

        <section className="mt-6 rounded-3xl border border-[#DCE8E5] bg-white p-6 shadow-sm sm:p-7">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
            PROGRESS TIMELINE
          </h2>
          <div className="mt-6 space-y-5">
            {timeline.map((step, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div
                  className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    step.completed
                      ? "bg-[#0F766E] text-white"
                      : "bg-[#EAF5F2] text-[#0F766E]"
                  }`}
                >
                  {step.completed ? "✓" : idx + 1}
                </div>
                <div>
                  <p className="font-semibold text-[#17332F]">{step.title}</p>
                  <p className="mt-0.5 text-sm text-[#647D78]">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#DCE8E5] bg-white p-5 shadow-sm">
            <p className="text-xs uppercase text-[#78908B]">Privacy Level</p>
            <p className="mt-1 font-semibold text-[#17332F]">{caseData.privacy}</p>
          </div>

          <div className="rounded-2xl border border-[#DCE8E5] bg-white p-5 shadow-sm">
            <p className="text-xs uppercase text-[#78908B]">Current Handler</p>
            <p className="mt-1 font-semibold text-[#17332F]">{caseData.handler}</p>
          </div>

          <div className="rounded-2xl border border-[#DCE8E5] bg-white p-5 shadow-sm">
            <p className="text-xs uppercase text-[#78908B]">Submitted On</p>
            <p className="mt-1 text-sm font-semibold text-[#17332F]">
              {formatDateTime(caseData.submitted || caseData.createdAt)}
            </p>
          </div>
        </section>

        {/* Live Protected Communication Component */}
        <section className="mt-6">
          <CaseCommunication
            docId={caseData.$id}
            initialMessages={initialMessages}
            currentRole="student"
            isAnonymous={caseData.privacy === "Anonymous"}
          />
        </section>

        {caseData.evidence && caseData.evidence.length > 0 && (
          <section className="mt-6 rounded-3xl border border-[#DCE8E5] bg-white p-6 shadow-sm sm:p-7">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
              ATTACHED EVIDENCE
            </h2>
            <ul className="mt-4 space-y-2">
              {caseData.evidence.map((item: string, idx: number) => (
                <li
                  key={`${item}-${idx}`}
                  className="rounded-xl bg-[#F1F6F4] p-3 font-mono text-sm text-[#24443F]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-6 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-6">
          <p className="font-semibold text-[#24443F]">
            🔒 Confidential Student Protection
          </p>
          <p className="mt-1 text-sm leading-6 text-[#52716B]">
            Your submission is safely registered in the institutional grievance pipeline. Any updates made by the case officer will automatically update here.
          </p>
        </section>
      </section>
    </main>
  );
}