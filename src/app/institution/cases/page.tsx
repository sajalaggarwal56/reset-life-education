"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { PrototypeCase } from "@/lib/prototypeCases";
import { account } from "@/lib/appwriteAuth";
import { getInstitutionCasesAction } from "@/app/student/speak-up/actions";

type FilterType =
  | "All"
  | "Urgent"
  | "Under review"
  | "Assigned"
  | "Overdue";

type SortOrder = "newest" | "oldest";

function getStatusStyle(status: PrototypeCase["status"]) {
  switch (status) {
    case "Resolved":
    case "Action taken":
    case "Under review":
      return "bg-[#EAF5F2] text-[#0F766E]";
    case "Assigned":
    case "Received":
    default:
      return "bg-[#F1F6F4] text-[#52716B]";
  }
}

function getSeverityStyle(severity: PrototypeCase["severity"]) {
  switch (severity) {
    case "Critical":
      return "bg-[#FFF8F6] text-[#9A5B4D]";
    case "Urgent":
      return "bg-[#FFF4E8] text-[#9A6A2F]";
    case "Important":
    case "Normal":
    default:
      return "bg-[#F1F6F4] text-[#52716B]";
  }
}

function formatRelativeTime(dateString?: string) {
  if (!dateString) return "Recently";
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return "Recently";
  const diffHours = Math.round((Date.now() - date.getTime()) / (1000 * 60 * 60));
  if (diffHours <= 1) return "Just now";
  if (diffHours < 24) return `Today · ${diffHours}h ago`;
  const diffDays = Math.round(diffHours / 24);
  return `${diffDays}d ago`;
}

export default function InstitutionCasesPage() {
  const router = useRouter();

  const [activeFilter, setActiveFilter] = useState<FilterType>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");
  const [cases, setCases] = useState<PrototypeCase[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentUserEmail, setCurrentUserEmail] = useState("");

  useEffect(() => {
    let active = true;

    async function checkAuthAndLoadCases() {
      try {
        setLoading(true);

        // 1. Enforce compulsory institutional login & staff role
        let user: any = null;
        try {
          user = await account.get();
        } catch {
          router.replace("/institution/login");
          return;
        }

        const labels: string[] = Array.isArray(user.labels) ? user.labels : [];
        if (!labels.includes("staff")) {
          // Non-staff user attempting direct URL access -> log out and redirect
          await account.deleteSession("current");
          router.replace("/institution/login");
          return;
        }

        if (!active) return;
        setCurrentUserEmail(user.email || "");

        // 2. Load cases for authorized staff
        const res = await getInstitutionCasesAction();
        if (!active) return;

        if (res.success && Array.isArray(res.cases)) {
          const mappedCases: PrototypeCase[] = res.cases.map((doc: any) => ({
            id: String(doc.studentReference || doc.$id || "RS-UNKNOWN"),
            category: String(doc.category || "General Concern"),
            title: String(doc.title || "Concern"),
            description: String(doc.description || ""),
            status: doc.status || "Received",
            privacy: doc.privacy || "Anonymous",
            severity: doc.severity || "Normal",
            handler: String(doc.handler || "Central Grievance Officer"),
            submitted: formatRelativeTime(doc.$createdAt),
            updated: formatRelativeTime(doc.$updatedAt),
            rawCreatedAt: doc.$createdAt,
            overdue: Boolean(doc.overdue),
            studentId: doc.studentId ? String(doc.studentId) : undefined,
            studentReference: doc.studentReference ? String(doc.studentReference) : undefined,
            evidence: Array.isArray(doc.evidence) ? doc.evidence : [],
          } as unknown as PrototypeCase));
          setCases(mappedCases);
        } else {
          setCases([]);
        }
      } catch (err) {
        console.error("Error loading cases:", err);
        setCases([]);
      } finally {
        if (active) setLoading(false);
      }
    }

    checkAuthAndLoadCases();

    return () => {
      active = false;
    };
  }, [router]);

  async function handleSignOut() {
    try {
      await account.deleteSession("current");
    } catch {
      // Ignore if session is already ended
    }
    router.replace("/institution/login");
  }

  const availableCategories = useMemo(() => {
    const set = new Set<string>();
    cases.forEach((c) => {
      if (c.category) set.add(c.category);
    });
    return ["All", ...Array.from(set)];
  }, [cases]);

  const filteredCases = useMemo(() => {
    const result = cases.filter((item) => {
      let matchesStatus = true;
      if (activeFilter === "Urgent") {
        matchesStatus = item.severity === "Urgent" || item.severity === "Critical";
      } else if (activeFilter === "Under review") {
        matchesStatus = item.status === "Under review";
      } else if (activeFilter === "Assigned") {
        matchesStatus = item.status === "Assigned" || item.status === "Received";
      } else if (activeFilter === "Overdue") {
        matchesStatus = Boolean(item.overdue);
      }

      const matchesCategory =
        categoryFilter === "All" || item.category === categoryFilter;

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.id.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        (item.description && item.description.toLowerCase().includes(q)) ||
        item.category.toLowerCase().includes(q);

      return matchesStatus && matchesCategory && matchesSearch;
    });

    result.sort((a: any, b: any) => {
      const timeA = new Date(a.rawCreatedAt).getTime() || 0;
      const timeB = new Date(b.rawCreatedAt).getTime() || 0;
      return sortOrder === "newest" ? timeB - timeA : timeA - timeB;
    });

    return result;
  }, [activeFilter, categoryFilter, searchQuery, sortOrder, cases]);

  const filterCounts = useMemo(() => {
    return {
      All: cases.length,
      Urgent: cases.filter(
        (i) => i.severity === "Urgent" || i.severity === "Critical"
      ).length,
      "Under review": cases.filter((i) => i.status === "Under review").length,
      Assigned: cases.filter(
        (i) => i.status === "Assigned" || i.status === "Received"
      ).length,
      Overdue: cases.filter((i) => i.overdue).length,
    };
  }, [cases]);

  const filters: FilterType[] = [
    "All",
    "Urgent",
    "Under review",
    "Assigned",
    "Overdue",
  ];

  const openCases = cases.filter((item) => item.status !== "Resolved").length;
  const underReviewCases = cases.filter((item) => item.status === "Under review").length;
  const actionTakenCases = cases.filter((item) => item.status === "Action taken").length;
  const urgentCases = cases.filter(
    (item) => item.severity === "Urgent" || item.severity === "Critical"
  ).length;
  const overdueCases = cases.filter((item) => item.overdue).length;

  const hasActiveFilters =
    activeFilter !== "All" || categoryFilter !== "All" || searchQuery.trim().length > 0;

  function resetAllFilters() {
    setActiveFilter("All");
    setCategoryFilter("All");
    setSearchQuery("");
    setSortOrder("newest");
  }

  return (
    <main className="min-h-screen bg-[#F7FAF9] text-[#17332F]">
      <section className="mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-14">
        {/* Header */}
        <header className="flex flex-col gap-5 border-b border-[#DCE8E5] pb-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F766E] text-lg font-semibold text-white">
              R
            </div>
            <div>
              <p className="text-lg font-semibold tracking-tight">
                Re-Set Life
              </p>
              <p className="text-sm text-[#52716B]">
                Education · Institution
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold">
                North Valley University
              </p>
              <p className="text-xs text-[#78908B]">
                {currentUserEmail || "Student Affairs"}
              </p>
            </div>

            <button
              type="button"
              onClick={handleSignOut}
              className="rounded-xl border border-[#C9D9D5] bg-white px-4 py-2.5 text-sm font-semibold text-[#24443F] transition hover:bg-[#F1F6F4]"
            >
              Sign out
            </button>
          </div>
        </header>

        {/* Page heading */}
        <section className="mt-10">
          <Link
            href="/institution"
            className="text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
          >
            ← Back to dashboard
          </Link>

          <div className="mt-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
                SPEAK UP · CASES
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Concerns that need attention.
              </h1>
              <p className="mt-3 max-w-3xl text-base leading-7 text-[#647D78]">
                Review student concerns, manage assignments, communicate
                safely, and keep track of what happens next.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E8D8D4] bg-[#FFF8F6] px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9A5B4D]">
                NEEDS ATTENTION
              </p>
              <p className="mt-1 text-2xl font-semibold">
                {overdueCases}
              </p>
              <p className="text-sm text-[#765E58]">
                overdue cases
              </p>
            </div>
          </div>
        </section>

        {/* Dynamic Summary Cards */}
        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#DCE8E5] bg-white p-5 shadow-sm">
            <p className="text-sm text-[#647D78]">Open cases</p>
            <p className="mt-2 text-3xl font-semibold">{openCases}</p>
            <p className="mt-1 text-sm text-[#52716B]">Across all categories</p>
          </div>

          <div className="rounded-2xl border border-[#DCE8E5] bg-white p-5 shadow-sm">
            <p className="text-sm text-[#647D78]">Under review</p>
            <p className="mt-2 text-3xl font-semibold">{underReviewCases}</p>
            <p className="mt-1 text-sm text-[#52716B]">Currently being reviewed</p>
          </div>

          <div className="rounded-2xl border border-[#DCE8E5] bg-white p-5 shadow-sm">
            <p className="text-sm text-[#647D78]">Action taken</p>
            <p className="mt-2 text-3xl font-semibold">{actionTakenCases}</p>
            <p className="mt-1 text-sm text-[#52716B]">Awaiting closure/follow-up</p>
          </div>

          <div className="rounded-2xl border border-[#E8D8D4] bg-[#FFF8F6] p-5 shadow-sm">
            <p className="text-sm text-[#765E58]">Urgent / critical</p>
            <p className="mt-2 text-3xl font-semibold text-[#9A5B4D]">{urgentCases}</p>
            <p className="mt-1 text-sm text-[#765E58]">Require closer attention</p>
          </div>
        </section>

        {/* Privacy Notice */}
        <section className="mt-8 rounded-3xl border border-[#CFE3DE] bg-[#EAF5F2] p-6">
          <div className="flex gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-sm text-[#0F766E]">
              🔒
            </div>
            <div>
              <p className="font-semibold text-[#24443F]">
                Handle every case according to its privacy level.
              </p>
              <p className="mt-1 max-w-4xl text-sm leading-6 text-[#52716B]">
                Anonymous reports protect the student&apos;s identity.
                Confidential reports are visible only to authorized case
                handlers. Identified reports include the student&apos;s
                identity where configured.
              </p>
              <p className="mt-2 text-xs font-medium text-[#78908B]">
                Access to sensitive cases is role-controlled and audited.
              </p>
            </div>
          </div>
        </section>

        {/* Search & Filter Controls */}
        <section className="mt-8 rounded-3xl border border-[#DCE8E5] bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1">
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-[#78908B]">
                🔍
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by case ID (e.g. RS-...), title, description..."
                className="w-full rounded-xl border border-[#C9D9D5] bg-[#F7FAF9] py-3 pl-11 pr-4 text-sm text-[#17332F] outline-none transition focus:border-[#0F766E] focus:bg-white"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-xs text-[#78908B] hover:text-[#17332F]"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {availableCategories.length > 2 && (
                <div className="flex items-center gap-2">
                  <label htmlFor="cat-filter" className="whitespace-nowrap text-xs font-semibold uppercase text-[#78908B]">
                    Category:
                  </label>
                  <select
                    id="cat-filter"
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="rounded-xl border border-[#C9D9D5] bg-white px-3 py-2.5 text-sm text-[#17332F] outline-none focus:border-[#0F766E]"
                  >
                    {availableCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Sort Order Toggle */}
              <div className="flex items-center gap-2">
                <label htmlFor="sort-order" className="whitespace-nowrap text-xs font-semibold uppercase text-[#78908B]">
                  Sort:
                </label>
                <select
                  id="sort-order"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                  className="rounded-xl border border-[#C9D9D5] bg-white px-3 py-2.5 text-sm text-[#17332F] outline-none focus:border-[#0F766E]"
                >
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                </select>
              </div>
            </div>
          </div>

          {/* Status Tabs */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5EEEB] pt-5">
            <div className="flex flex-wrap items-center gap-2">
              {filters.map((filter) => {
                const isActive = activeFilter === filter;
                const count = filterCounts[filter];
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={
                      isActive
                        ? "inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white transition"
                        : "inline-flex items-center gap-2 rounded-xl border border-[#C9D9D5] bg-white px-4 py-2 text-sm font-semibold text-[#52716B] transition hover:bg-[#F1F6F4]"
                    }
                  >
                    <span>{filter}</span>
                    <span
                      className={
                        isActive
                          ? "rounded-full bg-white/20 px-2 py-0.5 text-xs text-white"
                          : "rounded-full bg-[#E5EEEB] px-2 py-0.5 text-xs text-[#52716B]"
                      }
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="text-xs font-semibold text-[#0F766E] hover:underline"
              >
                Reset all filters
              </button>
            )}
          </div>
        </section>

        {/* Results Banner */}
        {hasActiveFilters && (
          <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#CFE3DE] bg-[#EAF5F2] px-5 py-3.5">
            <p className="text-sm font-medium text-[#24443F]">
              Showing <span className="font-semibold">{filteredCases.length}</span> of{" "}
              <span className="font-semibold">{cases.length}</span> total cases
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="text-xs font-semibold text-[#0F766E] hover:underline"
            >
              Clear
            </button>
          </div>
        )}

        {/* Cases List */}
        <section className="mt-5 space-y-4">
          {loading ? (
            <div className="rounded-3xl border border-[#DCE8E5] bg-white p-10 text-center text-[#52716B] shadow-sm">
              Verifying credentials and loading cases...
            </div>
          ) : filteredCases.length > 0 ? (
            filteredCases.map((item) => (
              <Link
                key={item.id}
                href={`/institution/cases/${item.id}`}
                className="group block rounded-3xl border border-[#DCE8E5] bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#B8D2CC] hover:shadow-md sm:p-7"
              >
                <div className="flex flex-col gap-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-semibold text-[#0F766E]">
                          {item.id}
                        </span>
                        <span className="text-[#B3C5C0]">·</span>
                        <span className="text-sm text-[#647D78]">
                          {item.category}
                        </span>
                      </div>
                      <h3 className="mt-2 text-xl font-semibold">
                        {item.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2 sm:justify-end">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${getSeverityStyle(item.severity)}`}
                      >
                        {item.severity}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(item.status)}`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>

                  <div className="grid gap-4 border-t border-[#E5EEEB] pt-5 sm:grid-cols-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#78908B]">
                        PRIVACY
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#24443F]">
                        {item.privacy}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#78908B]">
                        HANDLER
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#24443F]">
                        {item.handler}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#78908B]">
                        LAST UPDATE
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#24443F]">
                        {item.updated}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 border-t border-[#E5EEEB] pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-[#647D78]">
                      Submitted {item.submitted}
                    </p>
                    <span className="text-sm font-semibold text-[#0F766E] transition group-hover:translate-x-1">
                      Open case →
                    </span>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="rounded-3xl border border-[#DCE8E5] bg-white p-10 text-center shadow-sm">
              <h3 className="text-xl font-semibold">
                No matching cases found
              </h3>
              <p className="mt-2 text-sm text-[#647D78]">
                {hasActiveFilters
                  ? "Try adjusting your search, category, or status tab."
                  : "All student reports have been processed or resolved."}
              </p>
            </div>
          )}
        </section>

        {/* Case Workflow Section */}
        <section className="mt-10 rounded-3xl border border-[#DCE8E5] bg-white p-6 shadow-sm sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
            CASE WORKFLOW
          </p>
          <h2 className="mt-2 text-2xl font-semibold">
            From concern to resolution.
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              ["01", "Received", "Concern enters the protected case system."],
              ["02", "Assigned", "An authorized officer takes responsibility."],
              ["03", "Under review", "The concern is assessed and investigated."],
              ["04", "Action taken", "Appropriate institutional action follows."],
              ["05", "Resolved", "The case is closed with a recorded outcome."],
            ].map(([number, title, description]) => (
              <div
                key={number}
                className="rounded-2xl bg-[#F1F6F4] p-5"
              >
                <p className="text-xs font-semibold text-[#0F766E]">
                  {number}
                </p>
                <h3 className="mt-2 font-semibold">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#647D78]">
                  {description}
                </p>
              </div>
            ))}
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