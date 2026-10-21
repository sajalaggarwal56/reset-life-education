export type CaseStatus =
  | "Received"
  | "Assigned"
  | "Under review"
  | "Action taken"
  | "Resolved";

export type CaseSeverity =
  | "Normal"
  | "Important"
  | "Urgent"
  | "Critical";

export type CasePrivacy =
  | "Anonymous"
  | "Confidential"
  | "Identified";

export type PrototypeCase = {
  id: string;
  studentId?: string;
  category: string;
  title: string;
  description: string;
  submitted: string;
  updated: string;
  privacy: CasePrivacy;
  severity: CaseSeverity;
  status: CaseStatus;
  overdue: boolean;
  handler: string;
  evidence: string[];
  createdAt: string;
  updatedAt: string;
};

const STORAGE_KEY = "reset-life-prototype-cases";

const demoCases: PrototypeCase[] = [
  {
    id: "RS-8F4K29",
    category: "Harassment or misconduct",
    title: "Concern regarding repeated inappropriate behaviour",
    description:
      "Student reported repeated inappropriate behaviour and requested institutional review.",
    submitted: "Today · 9:18 AM",
    updated: "Updated 34 minutes ago",
    privacy: "Confidential",
    severity: "Urgent",
    status: "Under review",
    overdue: true,
    handler: "Central Grievance Officer",
    evidence: [],
    createdAt: "2026-10-08T09:18:00.000Z",
    updatedAt: "2026-10-08T09:18:00.000Z",
  },
  {
    id: "RS-4P7M21",
    category: "Hostel or campus issue",
    title: "Hostel water supply concern",
    description:
      "Student reported an ongoing issue with water supply in the hostel.",
    submitted: "Today · 8:42 AM",
    updated: "Updated 1 hour ago",
    privacy: "Anonymous",
    severity: "Important",
    status: "Assigned",
    overdue: false,
    handler: "Hostel Administration",
    evidence: [],
    createdAt: "2026-10-08T08:42:00.000Z",
    updatedAt: "2026-10-08T08:42:00.000Z",
  },
  {
    id: "RS-6K2N84",
    category: "Academic concern",
    title: "Concern regarding assessment scheduling",
    description:
      "Student raised a concern regarding assessment scheduling and academic workload.",
    submitted: "Yesterday · 4:16 PM",
    updated: "Updated yesterday",
    privacy: "Identified",
    severity: "Normal",
    status: "Under review",
    overdue: false,
    handler: "Academic Affairs",
    evidence: [],
    createdAt: "2026-10-07T16:16:00.000Z",
    updatedAt: "2026-10-07T16:16:00.000Z",
  },
  {
    id: "RS-3H9Q17",
    category: "Faculty or staff concern",
    title: "Concern regarding faculty interaction",
    description:
      "Student reported a concern regarding an interaction with a faculty member.",
    submitted: "Yesterday · 11:05 AM",
    updated: "Updated yesterday",
    privacy: "Confidential",
    severity: "Important",
    status: "Action taken",
    overdue: true,
    handler: "Department Administration",
    evidence: [],
    createdAt: "2026-10-07T11:05:00.000Z",
    updatedAt: "2026-10-07T11:05:00.000Z",
  },
  {
    id: "RS-7C5L42",
    category: "Campus facilities",
    title: "Safety concern near academic block",
    description:
      "Student reported a safety concern near an academic block.",
    submitted: "2 days ago",
    updated: "Updated 2 days ago",
    privacy: "Anonymous",
    severity: "Critical",
    status: "Assigned",
    overdue: true,
    handler: "Campus Safety",
    evidence: [],
    createdAt: "2026-10-06T10:00:00.000Z",
    updatedAt: "2026-10-06T10:00:00.000Z",
  },
];

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function saveCases(cases: PrototypeCase[]): void {
  if (!isBrowser()) return;

  localStorage.setItem(STORAGE_KEY, JSON.stringify(cases));

  window.dispatchEvent(new Event("reset-life-cases-updated"));
}

export function getCases(): PrototypeCase[] {
  if (!isBrowser()) {
    return demoCases;
  }

  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    saveCases(demoCases);
    return demoCases;
  }

  try {
    const parsed: unknown = JSON.parse(stored);

    if (!Array.isArray(parsed)) {
      saveCases(demoCases);
      return demoCases;
    }

    return parsed as PrototypeCase[];
  } catch {
    saveCases(demoCases);
    return demoCases;
  }
}

export function getCasesForStudent(
  studentId: string,
): PrototypeCase[] {
  const cleanedStudentId = studentId.trim();

  if (!cleanedStudentId) {
    return [];
  }

  return getCases().filter(
    (item) => item.studentId === cleanedStudentId,
  );
}

export function getCaseById(
  id: string,
): PrototypeCase | undefined {
  return getCases().find((item) => item.id === id);
}

export function createCase(
  newCase: Omit<
    PrototypeCase,
    "id" | "createdAt" | "updatedAt" | "submitted" | "updated"
  >,
): PrototypeCase {
  const now = new Date();

  const id = `RS-${Math.random()
    .toString(36)
    .substring(2, 8)
    .toUpperCase()}`;

  const createdCase: PrototypeCase = {
    ...newCase,
    id,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    submitted: "Just now",
    updated: "Updated just now",
  };

  const existingCases = getCases();

  saveCases([createdCase, ...existingCases]);

  return createdCase;
}

export function updateCaseStatus(
  id: string,
  status: CaseStatus,
): PrototypeCase | undefined {
  const existingCases = getCases();
  const now = new Date();

  const updatedCases = existingCases.map((item) => {
    if (item.id !== id) {
      return item;
    }

    return {
      ...item,
      status,
      updatedAt: now.toISOString(),
      updated: "Updated just now",
      overdue:
        status !== "Resolved" &&
        status !== "Action taken" &&
        item.overdue,
    };
  });

  saveCases(updatedCases);

  return updatedCases.find((item) => item.id === id);
}

export function reassignCase(
  id: string,
  handler: string,
): PrototypeCase | undefined {
  const cleanedHandler = handler.trim();

  if (!cleanedHandler) {
    return undefined;
  }

  const existingCases = getCases();
  const now = new Date();

  const updatedCases = existingCases.map((item) => {
    if (item.id !== id) {
      return item;
    }

    return {
      ...item,
      handler: cleanedHandler,
      status:
        item.status === "Received" ? "Assigned" : item.status,
      updatedAt: now.toISOString(),
      updated: "Updated just now",
    };
  });

  saveCases(updatedCases);

  return updatedCases.find((item) => item.id === id);
}

export function subscribeToCaseUpdates(
  callback: () => void,
): () => void {
  if (!isBrowser()) {
    return () => {};
  }

  const handler = () => callback();

  window.addEventListener(
    "reset-life-cases-updated",
    handler,
  );

  window.addEventListener("storage", handler);

  return () => {
    window.removeEventListener(
      "reset-life-cases-updated",
      handler,
    );

    window.removeEventListener("storage", handler);
  };
}