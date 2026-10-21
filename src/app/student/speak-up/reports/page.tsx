"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { account } from "@/lib/appwriteAuth";
import { getStudentMyReportsAction } from "@/app/student/speak-up/actions";

interface StudentReportItem {
  id: string;
  category: string;
  title: string;
  description: string;
  status: string;
  submitted: string;
}

function formatDate(dateString?: string) {
  if (!dateString) return "Submitted recently";
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return "Submitted recently";
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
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

function statusDescription(status: string) {
  switch (status) {
    case "Resolved":
      return "This case has been resolved and closed.";
    case "Action taken":
      return "Action has been taken and the case has been updated.";
    case "Under review":
      return "An authorized person is reviewing your concern.";
    case "Assigned":
      return "Your concern has been assigned to a responsible team.";
    case "Received":
    default:
      return "Your concern has been received and is awaiting review.";
  }
}

export default function StudentReportsPage() {
  const router = useRouter();
  const [reports, setReports] = useState<StudentReportItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    let active = true;

    async function checkAuthAndLoadReports() {
      try {
        setLoading(true);

        // 1. Enforce compulsory login check
        let currentUser: any = null;
        try {
          currentUser = await account.get();
        } catch {
          // No active session -> Redirect to login
          router.replace("/student/login");
          return;
        }

        if (!active) return;
        setUserEmail(currentUser.email || "");

        // 2. Fetch ONLY reports owned by this student
        const res = await getStudentMyReportsAction(currentUser.$id);

        if (!active) return;

        if (res.success && Array.isArray(res.cases)) {
          const items: StudentReportItem[] = res.cases.map((doc: any) => ({
            id: doc.studentReference || doc.$id,
            category: doc.category || "Concern",
            title: doc.title || "Untitled Concern",
            description: doc.description || "",
            status: doc.status || "Received",
            submitted: formatDate(doc.$createdAt),
          }));
          setReports(items);
        } else {
          setReports([]);
        }
      } catch (err) {
        console.error("Error loading student reports:", err);
        setReports([]);
      } finally {
        if (active) setLoading(false);
      }
    }

    checkAuthAndLoadReports();

    return () => {
      active = false;
    };
  }, [router]);

  async function handleLogout() {
    try {
      await account.deleteSession("current");
      router.replace("/student/login");
    } catch {
      router.replace("/student/login");
    }
  }

  return (
    <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
      <section className="mx-auto max-w-4xl px-6 py-10 sm:px-8">
        <header className="flex items-center justify-between border-b border-[#DCE8E5] pb-6">
          <Link
            href="/student/speak-up"
            className="text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
          >
            ← Back to Speak Up
          </Link>
          <div className="flex items-center gap-3">
            {userEmail && (
              <span className="text-xs text-[#78908B]">{userEmail}</span>
            )}
            <button
              onClick={handleLogout}
              className="rounded-lg border border-[#DCE8E5] bg-white px-3 py-1 text-xs font-semibold text-[#52716B] hover:bg-[#F1F6F4]"
            >
              Sign out
            </button>
          </div>
        </header>

        <section className="mt-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
            YOUR CONCERNS
          </p>
          <div className="mt-2 flex items-center justify-between">
            <h1 className="text-3xl font-semibold tracking-tight">
              Submitted reports
            </h1>
            <span className="text-sm text-[#78908B]">
              {reports.length} {reports.length === 1 ? "report" : "reports"}
            </span>
          </div>
        </section>

        {/* Reports List */}
        <section className="mt-6 space-y-4">
          {loading ? (
            <div className="rounded-3xl border border-[#DCE8E5] bg-white p-10 text-center text-[#52716B] shadow-sm">
              Verifying student credentials and loading records...
            </div>
          ) : reports.length > 0 ? (
            reports.map((report) => (
              <div
                key={report.id}
                className="group rounded-3xl border border-[#DCE8E5] bg-white p-6 shadow-sm transition hover:border-[#B8D2CC] sm:p-7"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-sm font-semibold text-[#0F766E]">
                        {report.id}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${statusPillStyle(report.status)}`}
                      >
                        {report.status}
                      </span>
                    </div>

                    <Link
                      href={`/student/speak-up/reports/${report.id}`}
                      className="text-sm font-semibold text-[#0F766E] transition hover:translate-x-1"
                    >
                      View case →
                    </Link>
                  </div>

                  <div>
                    <h2 className="text-xl font-semibold text-[#17332F]">
                      {report.title}
                    </h2>
                    <p className="mt-1 text-sm text-[#52716B]">
                      {statusDescription(report.status)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#E5EEEB] pt-4">
                    <p className="text-xs text-[#78908B]">
                      Submitted {report.submitted}
                    </p>
                    <Link
                      href={`/student/speak-up/reports/${report.id}`}
                      className="text-xs font-semibold text-[#52716B] hover:text-[#0F766E]"
                    >
                      Case details & progress
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-3xl border border-[#DCE8E5] bg-white p-10 text-center shadow-sm">
              <h2 className="text-xl font-semibold">No reports found</h2>
              <p className="mt-2 text-sm text-[#647D78]">
                You have not submitted any concerns from this account yet.
              </p>
              <Link
                href="/student/speak-up"
                className="mt-5 inline-flex rounded-xl bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0B5F59]"
              >
                Submit your first concern →
              </Link>
            </div>
          )}
        </section>

        <section className="mt-10 rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
                NEED TO REPORT SOMETHING ELSE?
              </p>
              <h2 className="mt-1 text-xl font-semibold">
                You can raise another concern.
              </h2>
              <p className="mt-1 text-sm text-[#647D78]">
                You can start a new report whenever you need to.
              </p>
            </div>

            <Link
              href="/student/speak-up"
              className="inline-flex items-center justify-center rounded-xl bg-[#0F766E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0B5F59]"
            >
              New report →
            </Link>
          </div>
        </section>
      </section>
    </main>
  );
}