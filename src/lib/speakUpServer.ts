import "server-only";

import type {
  CasePrivacy,
  CaseSeverity,
  CaseStatus,
} from "@/lib/prototypeCases";

const endpoint = (process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT || "https://sgp.cloud.appwrite.io/v1").replace(/\/$/, "");
const projectId = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID || "";
const databaseId = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID || process.env.APPWRITE_DATABASE_ID || "";
const apiKey = process.env.APPWRITE_API_KEY || "";
const collectionId = "speak_up_cases";

export type NewSpeakUpReport = {
  category: string;
  title: string;
  description: string;
  privacy: CasePrivacy;
  severity: CaseSeverity;
  studentId?: string;
  studentReference?: string;
  evidence?: string[];
};

function generateRSLCaseId(): string {
  const chars = "23456789abcdefghjklmnpqrstuvwxyz";
  let randomPart = "";
  for (let i = 0; i < 6; i++) {
    randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `rs-${randomPart}`;
}

export async function createSpeakUpReport(report: NewSpeakUpReport) {
  const category = (report.category || "").trim();
  const title = (report.title || "").trim();
  const description = (report.description || "").trim();

  if (!category || !title || !description) {
    throw new Error("Category, title, and description are required.");
  }

  if (title.length > 200 || description.length > 10000) {
    throw new Error("The report exceeds the allowed length.");
  }

  if (!apiKey) {
    throw new Error("APPWRITE_API_KEY is missing in your .env.local file.");
  }

  const generatedId = generateRSLCaseId();
  const displayId = generatedId.toUpperCase();
  const url = `${endpoint}/databases/${databaseId}/collections/${collectionId}/documents`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Appwrite-Project": projectId,
      "X-Appwrite-Key": apiKey,
    },
    body: JSON.stringify({
      documentId: generatedId,
      data: {
        category,
        title,
        description,
        status: "Received" satisfies CaseStatus,
        privacy: report.privacy,
        severity: report.severity,
        handler: "Central Grievance Officer",
        studentId: report.studentId ?? "",
        studentReference: displayId,
        evidence: report.evidence ?? [],
        overdue: false,
        updatedBy: "",
      },
    }),
  });

  const responseData = await response.json();

  if (!response.ok) {
    console.error("Appwrite direct error response:", responseData);
    throw new Error(responseData.message || `Appwrite Error (${response.status})`);
  }

  return {
    ...responseData,
    displayCaseId: displayId,
  };
}