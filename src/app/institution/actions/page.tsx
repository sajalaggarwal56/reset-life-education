"use client";

import Link from "next/link";
import { useState, useEffect, useCallback } from "react";

interface ActionItem {
  id: string;
  title: string;
  category: string;
  status: string;
  description: string;
  source: string;
  owner: string;
  timeline: string;
  notes: string;
}

export default function ActionCenterPage() {
  const [actionsList, setActionsList] = useState<ActionItem[]>([]);
  const [selectedAction, setSelectedAction] = useState<ActionItem | null>(null);

  // Modal Form States
  const [editStatus, setEditStatus] = useState("Under review");
  const [editOwner, setEditOwner] = useState("");
  const [editTimeline, setEditTimeline] = useState("");
  const [editNotes, setEditNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState(false);

  const fetchIssues = useCallback(async () => {
    try {
      const res = await fetch("/api/campus-issues", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setActionsList(data);
      }
    } catch (e) {
      console.error("Failed to load actions from server:", e);
    }
  }, []);

  useEffect(() => {
    fetchIssues();
  }, [fetchIssues]);

  const openActionModal = (action: ActionItem) => {
    setSelectedAction(action);
    setEditStatus(action.status || "Under review");
    setEditOwner(action.owner || "");
    setEditTimeline(action.timeline || "");
    setEditNotes(action.notes || "");
    setSavedFeedback(false);
  };

  const handleSaveActionUpdates = async () => {
    if (!selectedAction) return;
    setSaving(true);

    try {
      const res = await fetch("/api/campus-issues", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "update_status",
          id: selectedAction.id,
          status: editStatus,
          owner: editOwner,
          timeline: editTimeline,
          notes: editNotes,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.issues) {
          setActionsList(data.issues);
        }
        setSelectedAction({
          ...selectedAction,
          status: editStatus,
          owner: editOwner,
          timeline: editTimeline,
          notes: editNotes,
        });
        setSavedFeedback(true);
        setTimeout(() => setSavedFeedback(false), 2500);
      }
    } catch (e) {
      console.error("Failed to update status on server:", e);
    } finally {
      setSaving(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const s = (status || "").toLowerCase().trim();
    if (s === "completed") {
      return "bg-[#EAF5F2] text-[#0F766E] border border-[#CFE3DE]";
    }
    if (s === "in progress") {
      return "bg-blue-50 text-blue-700 border border-blue-200";
    }
    if (s === "needs attention") {
      return "bg-amber-50 text-amber-800 border border-amber-200";
    }
    return "bg-purple-50 text-purple-700 border border-purple-200";
  };

  // Live computed counters
  const totalActions = actionsList.length;
  const inProgressCount = actionsList.filter((a) => (a.status || "").toLowerCase() === "in progress").length;
  const completedCount = actionsList.filter((a) => (a.status || "").toLowerCase() === "completed").length;
  const reviewDueCount = actionsList.filter((a) => {
    const s = (a.status || "").toLowerCase();
    return s === "under review" || s === "needs attention";
  }).length;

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
              <p className="text-lg font-semibold tracking-tight">Re-Set Life</p>
              <p className="text-sm text-[#52716B]">Education · Institution</p>
            </div>
          </div>

          <div className="text-right">
            <p className="text-sm font-semibold">North Valley University</p>
            <p className="text-xs text-[#78908B]">Student Affairs</p>
          </div>
        </header>

        {/* Back navigation */}
        <div className="mt-8">
          <Link
            href="/institution"
            className="text-sm font-semibold text-[#52716B] transition hover:text-[#0F766E]"
          >
            ← Back to dashboard
          </Link>
        </div>

        {/* Hero */}
        <section className="mt-14">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
            ACTION CENTER
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            From student experience to action.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-[#52716B]">
            All issues listed here are shared directly with the student Community Pulse. Updating an action status here immediately informs the student body.
          </p>
        </section>

        {/* Live Counters */}
        <section className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#DCE8E5] bg-white p-6 shadow-sm">
            <p className="text-sm text-[#647D78]">Total active cases</p>
            <p className="mt-3 text-3xl font-semibold">{totalActions}</p>
            <p className="mt-2 text-sm text-[#52716B]">Shared with student body</p>
          </div>

          <div className="rounded-2xl border border-[#DCE8E5] bg-white p-6 shadow-sm">
            <p className="text-sm text-[#647D78]">In progress</p>
            <p className="mt-3 text-3xl font-semibold text-blue-700">{inProgressCount}</p>
            <p className="mt-2 text-sm text-[#52716B]">Work currently underway</p>
          </div>

          <div className="rounded-2xl border border-[#DCE8E5] bg-white p-6 shadow-sm">
            <p className="text-sm text-[#647D78]">Completed</p>
            <p className="mt-3 text-3xl font-semibold text-[#0F766E]">{completedCount}</p>
            <p className="mt-2 text-sm text-[#52716B]">Resolved & notified</p>
          </div>

          <div className="rounded-2xl border border-[#DCE8E5] bg-white p-6 shadow-sm">
            <p className="text-sm text-[#647D78]">Requires review</p>
            <p className="mt-3 text-3xl font-semibold text-amber-700">{reviewDueCount}</p>
            <p className="mt-2 text-sm text-[#52716B]">Pending officer action</p>
          </div>
        </section>

        {/* Action List */}
        <section className="mt-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
              CURRENT ACTIONS
            </p>
            <h2 className="mt-2 text-2xl font-semibold">
              Live Campus Action Pipeline
            </h2>
          </div>

          <div className="mt-6 space-y-5">
            {actionsList.map((action) => (
              <article
                key={action.id}
                className="rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-sm transition hover:border-[#CFE3DE]"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
                        {action.category}
                      </p>
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase ${getStatusBadge(action.status)}`}>
                        {action.status}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-semibold">{action.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-[#647D78]">{action.description}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openActionModal(action)}
                    className="shrink-0 rounded-xl border border-[#0F766E] bg-[#EAF5F2] px-5 py-3 text-sm font-semibold text-[#0F766E] transition hover:bg-[#0F766E] hover:text-white"
                  >
                    Manage / View action →
                  </button>
                </div>

                <div className="mt-6 grid gap-4 border-t border-[#E5EEEB] pt-5 sm:grid-cols-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#78908B]">SOURCE</p>
                    <p className="mt-1 text-sm text-[#52716B]">{action.source}</p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#78908B]">ASSIGNED OWNER</p>
                    <p className="mt-1 text-sm font-medium text-[#17332F]">{action.owner}</p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#78908B]">CURRENT TIMELINE</p>
                    <p className="mt-1 text-sm text-[#52716B]">{action.timeline}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Officer Action Modal */}
        {selectedAction && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
            <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#DCE8E5] bg-white p-7 shadow-2xl sm:p-9">
              
              <div className="flex items-center justify-between border-b border-[#E7EFED] pb-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                    {selectedAction.category} · OFFICER ACTION PANEL
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-[#17332F]">
                    {selectedAction.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedAction(null)}
                  className="rounded-xl border border-[#DCE8E5] p-2 text-sm text-[#78908B] hover:bg-[#F7FAF9]"
                >
                  ✕
                </button>
              </div>

              <div className="mt-6 space-y-5 text-sm text-[#52716B]">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#78908B]">Feedback Details</p>
                  <p className="mt-1.5 rounded-2xl bg-[#F7FAF9] p-4 text-[#334155] border border-[#E7EFED] leading-6">
                    {selectedAction.description}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#78908B]">
                    Resolution Status (Updates Student Screen)
                  </label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#CFE3DE] bg-[#FCFEFD] px-4 py-2.5 font-medium text-[#17332F] outline-none focus:border-[#0F766E]"
                  >
                    <option value="Under review">Under review</option>
                    <option value="Needs Attention">Needs Attention</option>
                    <option value="In progress">In progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#78908B]">
                    Assigned Department / Handling Officer
                  </label>
                  <input
                    type="text"
                    value={editOwner}
                    onChange={(e) => setEditOwner(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#CFE3DE] bg-[#FCFEFD] px-4 py-2.5 text-[#17332F] outline-none focus:border-[#0F766E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#78908B]">
                    Timeline & Execution Details
                  </label>
                  <input
                    type="text"
                    value={editTimeline}
                    onChange={(e) => setEditTimeline(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#CFE3DE] bg-[#FCFEFD] px-4 py-2.5 text-[#17332F] outline-none focus:border-[#0F766E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#78908B]">
                    Internal Case Notes
                  </label>
                  <textarea
                    rows={3}
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    className="mt-2 w-full resize-none rounded-xl border border-[#CFE3DE] bg-[#FCFEFD] p-3 text-[#17332F] outline-none focus:border-[#0F766E]"
                  />
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[#E7EFED] pt-5">
                {savedFeedback ? (
                  <span className="text-xs font-semibold text-[#0F766E]">✓ Updated globally on server!</span>
                ) : (
                  <span className="text-xs text-[#78908B]">Status changes sync to all student screens.</span>
                )}

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedAction(null)}
                    className="rounded-xl border border-[#DCE8E5] px-4 py-2.5 text-xs font-semibold text-[#52716B] hover:bg-[#F7FAF9]"
                  >
                    Close
                  </button>

                  <button
                    type="button"
                    disabled={saving}
                    onClick={handleSaveActionUpdates}
                    className="rounded-xl bg-[#0F766E] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0B5F59] disabled:opacity-50"
                  >
                    {saving ? "Saving..." : "Save & Update Action"}
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </section>
    </main>
  );
}