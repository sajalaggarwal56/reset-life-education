import { NextResponse } from "next/server";

// In-memory persistent global store across all sessions, tabs, and incognito windows
let campusIssues = [
  {
    id: "issue-mess",
    category: "HOSTEL & MESS",
    title: "The food of the mess is of very poor quality.",
    description: "Recurring feedback on hygiene, ingredient freshness, and dinner variety across campus hostels.",
    initialCount: 65,
    status: "Under review",
    source: "Student Voice (Direct Submission)",
    owner: "Hostel Administration & Food Committee",
    timeline: "Triage phase · Vendor contract review underway",
    notes: "Checking oil quality, cleanliness logs, and weekly menu balance.",
  },
  {
    id: "issue-workload",
    category: "ACADEMIC EXPERIENCE",
    title: "Academic workload and assessment pressure is compounding",
    description: "Multiple departments have overlapping mid-term assessments and lab submissions in the same 48-hour window.",
    initialCount: 142,
    status: "Needs Attention",
    source: "Student Voice Pulse",
    owner: "Dean of Academic Affairs",
    timeline: "Academic calendar coordination meeting scheduled",
    notes: "Proposing a 48-hour gap rule between major mid-term tests.",
  },
  {
    id: "issue-wifi",
    category: "CAMPUS FACILITIES",
    title: "Hostel Wi-Fi latency and dead zones in residential blocks",
    description: "Intermittent connection drops during evening hours impacting online coursework and project submissions.",
    initialCount: 88,
    status: "In progress",
    source: "Student Feedback",
    owner: "Computer Center / IT Services",
    timeline: "Hardware procurement phase · Deployment ETA 5 days",
    notes: "Access points identified for Blocks 2, 4, and dining halls.",
  },
  {
    id: "issue-counselling",
    category: "STUDENT SUPPORT",
    title: "Need for flexible campus counselling booking slots",
    description: "Demand for confidential, off-hours appointments to fit around dense laboratory and lecture schedules.",
    initialCount: 41,
    status: "Under review",
    source: "SLR Triage Insights",
    owner: "Student Wellness Cell",
    timeline: "Proposal draft under Dean review",
    notes: "Evaluating integration of evening virtual booking slots.",
  },
];

export async function GET() {
  return NextResponse.json(campusIssues);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (body.action === "update_status") {
      const { id, status, owner, timeline, notes } = body;
      campusIssues = campusIssues.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            status: status || item.status,
            owner: owner || item.owner,
            timeline: timeline || item.timeline,
            notes: notes || item.notes,
          };
        }
        return item;
      });
      return NextResponse.json({ success: true, issues: campusIssues });
    }

    if (body.action === "add_suggestion") {
      const { category, title, description } = body;
      const newItem = {
        id: "issue-" + Date.now(),
        category: (category || "GENERAL").toUpperCase(),
        title: title || "New Student Concern",
        description: description || "",
        initialCount: 1,
        status: "Under review",
        source: "Student Voice (Direct Submission)",
        owner: "Campus Grievance Cell",
        timeline: "Recently received",
        notes: "Auto-logged from student voice portal.",
      };
      campusIssues = [newItem, ...campusIssues];
      return NextResponse.json({ success: true, issues: campusIssues });
    }

    return NextResponse.json({ success: false, message: "Invalid action" }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Server Error" }, { status: 500 });
  }
}