"use server";

import { createSpeakUpReport } from "@/lib/speakUpServer";
import { serverDatabases } from "@/lib/appwriteServer";

export interface CaseMessage {
  id: string;
  senderRole: "student" | "staff";
  senderName: string;
  text: string;
  sentAt: string;
}

interface SubmitReportInput {
  category: string;
  title: string;
  description: string;
  privacy: "Anonymous" | "Confidential" | "Identified";
  severity?: "Normal" | "Important" | "Urgent" | "Critical";
  evidence?: string[];
  studentId?: string;
  studentReference?: string;
}

// Resilient database fetch with built-in retry for network drops
async function fetchWithRetry<T>(operation: () => Promise<T>, retries = 2, delayMs = 400): Promise<T> {
  try {
    return await operation();
  } catch (err) {
    if (retries > 0) {
      await new Promise((res) => setTimeout(res, delayMs));
      return fetchWithRetry(operation, retries - 1, delayMs * 2);
    }
    throw err;
  }
}

export async function submitSpeakUpReportAction(data: SubmitReportInput) {
  try {
    const trimmedCategory = (data.category || "").trim();
    const trimmedTitle = (data.title || "").trim();
    const trimmedDescription = (data.description || "").trim();

    if (!trimmedCategory || !trimmedTitle || !trimmedDescription) {
      return { 
        success: false, 
        error: "Please complete the report details before submitting." 
      };
    }

    if (trimmedTitle.length > 200) {
      return { 
        success: false, 
        error: "Title must be 200 characters or fewer." 
      };
    }

    if (trimmedDescription.length > 10000) {
      return { 
        success: false, 
        error: "Description must be 10,000 characters or fewer." 
      };
    }

    const reportPayload: any = {
      category: trimmedCategory,
      title: trimmedTitle,
      description: trimmedDescription,
      privacy: data.privacy,
      severity: data.severity || "Normal",
      evidence: Array.isArray(data.evidence) ? data.evidence : [],
      studentId: data.studentId ? String(data.studentId).trim() : "",
    };

    if (data.privacy !== "Anonymous" && data.studentReference) {
      reportPayload.studentReference = String(data.studentReference);
    }

    // Shield creation with retry against Singapore gateway drops
    const result = await fetchWithRetry(() => createSpeakUpReport(reportPayload));

    return {
      success: true,
      caseId: result.displayCaseId || String(result.$id).toUpperCase(),
    };
  } catch (err: unknown) {
    console.error("submitSpeakUpReportAction error:", err);
    const message = err instanceof Error ? err.message : "Submission failed.";
    return { success: false, error: message };
  }
}

// 1. Institution Queue: Fetches all institutional cases sorted newest first
export async function getInstitutionCasesAction() {
  const databaseId =
    process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID ||
    process.env.APPWRITE_DATABASE_ID ||
    "reset-life-dev-db";
  const collectionId = "speak_up_cases";

  try {
    const response = await fetchWithRetry(() =>
      serverDatabases.listDocuments(databaseId, collectionId)
    );

    const sanitizedDocuments = (response.documents || []).map((doc: any) => ({
      $id: String(doc.$id),
      $createdAt: String(doc.$createdAt),
      $updatedAt: String(doc.$updatedAt),
      category: String(doc.category || "General Concern"),
      title: String(doc.title || "Concern"),
      description: String(doc.description || ""),
      status: String(doc.status || "Received"),
      privacy: String(doc.privacy || "Anonymous"),
      severity: String(doc.severity || "Normal"),
      handler: String(doc.handler || "Central Grievance Officer"),
      studentReference: doc.studentReference ? String(doc.studentReference) : String(doc.$id).toUpperCase(),
      studentId: doc.studentId ? String(doc.studentId) : "",
      evidence: Array.isArray(doc.evidence) ? doc.evidence.map(String) : [],
      overdue: Boolean(doc.overdue),
      updatedBy: doc.updatedBy ? String(doc.updatedBy) : "",
      notes: typeof doc.notes === "string" ? doc.notes : "",
    }));

    // Sort newest first by creation timestamp
    sanitizedDocuments.sort((a: any, b: any) => {
      const timeA = new Date(a.$createdAt).getTime() || 0;
      const timeB = new Date(b.$createdAt).getTime() || 0;
      return timeB - timeA;
    });

    return {
      success: true,
      cases: sanitizedDocuments,
    };
  } catch (error: any) {
    console.error("getInstitutionCasesAction network error:", error?.message || error);
    return {
      success: false,
      error: error?.message || "Failed to fetch documents from Appwrite.",
      cases: [],
    };
  }
}

// 2. Student Portal: Strictly scopes cases to the logged-in student's ID, newest first
export async function getStudentMyReportsAction(studentId: string) {
  const cleanId = String(studentId || "").trim();
  if (!cleanId) {
    return { success: true, cases: [] };
  }

  const databaseId =
    process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID ||
    process.env.APPWRITE_DATABASE_ID ||
    "reset-life-dev-db";
  const collectionId = "speak_up_cases";

  try {
    const response = await fetchWithRetry(() =>
      serverDatabases.listDocuments(databaseId, collectionId)
    );

    const studentCases = (response.documents || [])
      .filter((doc: any) => String(doc.studentId || "").trim() === cleanId)
      .map((doc: any) => ({
        $id: String(doc.$id),
        $createdAt: String(doc.$createdAt),
        $updatedAt: String(doc.$updatedAt),
        category: String(doc.category || "General Concern"),
        title: String(doc.title || "Concern"),
        description: String(doc.description || ""),
        status: String(doc.status || "Received"),
        privacy: String(doc.privacy || "Anonymous"),
        severity: String(doc.severity || "Normal"),
        handler: String(doc.handler || "Central Grievance Officer"),
        studentReference: doc.studentReference ? String(doc.studentReference) : String(doc.$id).toUpperCase(),
        evidence: Array.isArray(doc.evidence) ? doc.evidence.map(String) : [],
        notes: typeof doc.notes === "string" ? doc.notes : "",
      }));

    // Sort newest first
    studentCases.sort((a: any, b: any) => {
      const timeA = new Date(a.$createdAt).getTime() || 0;
      const timeB = new Date(b.$createdAt).getTime() || 0;
      return timeB - timeA;
    });

    return {
      success: true,
      cases: studentCases,
    };
  } catch (error: any) {
    console.error("getStudentMyReportsAction error:", error?.message || error);
    return {
      success: false,
      error: error?.message || "Failed to fetch reports.",
      cases: [],
    };
  }
}

export async function getCaseByIdAction(identifier: string) {
  const rawTarget = String(identifier || "").trim();
  if (!rawTarget || rawTarget === "undefined" || rawTarget === "null") {
    return { success: false, error: "Invalid case ID." };
  }

  const databaseId =
    process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID ||
    process.env.APPWRITE_DATABASE_ID ||
    "reset-life-dev-db";
  const collectionId = "speak_up_cases";

  try {
    const targetLower = rawTarget.toLowerCase();

    const response = await fetchWithRetry(() =>
      serverDatabases.listDocuments(databaseId, collectionId)
    );

    const doc = (response.documents || []).find((d: any) => {
      const ref = String(d.studentReference || "").trim().toLowerCase();
      const id = String(d.$id || "").trim().toLowerCase();
      return ref === targetLower || id === targetLower;
    });

    if (!doc) {
      return { success: false, error: "Case not found." };
    }

    const displayRef = doc.studentReference
      ? String(doc.studentReference).toUpperCase()
      : String(doc.$id).toUpperCase();

    const sanitized = {
      $id: String(doc.$id),
      id: displayRef,
      category: String(doc.category || "General Concern"),
      title: String(doc.title || "Concern"),
      description: String(doc.description || ""),
      status: String(doc.status || "Received"),
      privacy: String(doc.privacy || "Anonymous"),
      severity: String(doc.severity || "Normal"),
      handler: String(doc.handler || "Central Grievance Officer"),
      studentId: doc.studentId ? String(doc.studentId) : undefined,
      studentReference: displayRef,
      evidence: Array.isArray(doc.evidence) ? doc.evidence : [],
      overdue: Boolean(doc.overdue),
      notes: typeof doc.notes === "string" ? doc.notes : "",
      createdAt: String(doc.$createdAt),
      updatedAt: String(doc.$updatedAt),
      submitted: String(doc.$createdAt),
      updated: String(doc.$updatedAt),
    };

    return { success: true, caseData: sanitized };
  } catch (error: any) {
    console.error("getCaseByIdAction network error:", error?.message || error);
    return { success: false, error: error?.message || "Failed to fetch case." };
  }
}

export async function updateCaseStatusAction(rawDocId: string, newStatus: string) {
  try {
    const databaseId =
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID ||
      process.env.APPWRITE_DATABASE_ID ||
      "reset-life-dev-db";
    const collectionId = "speak_up_cases";

    await fetchWithRetry(() =>
      serverDatabases.updateDocument(databaseId, collectionId, rawDocId, {
        status: newStatus,
      })
    );

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to update status." };
  }
}

export async function reassignCaseAction(rawDocId: string, newHandler: string) {
  try {
    const databaseId =
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID ||
      process.env.APPWRITE_DATABASE_ID ||
      "reset-life-dev-db";
    const collectionId = "speak_up_cases";

    await fetchWithRetry(() =>
      serverDatabases.updateDocument(databaseId, collectionId, rawDocId, {
        handler: newHandler,
      })
    );

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to reassign handler." };
  }
}

export async function addCaseMessageAction(
  rawDocId: string,
  senderRole: "student" | "staff",
  senderName: string,
  text: string
) {
  const cleanText = text.trim();
  if (!cleanText) {
    return { success: false, error: "Message cannot be empty." };
  }

  const databaseId =
    process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID ||
    process.env.APPWRITE_DATABASE_ID ||
    "reset-life-dev-db";
  const collectionId = "speak_up_cases";

  try {
    const doc = await fetchWithRetry(() =>
      serverDatabases.getDocument(databaseId, collectionId, rawDocId)
    );

    let existingMessages: CaseMessage[] = [];
    if (doc.notes) {
      try {
        existingMessages = JSON.parse(doc.notes);
        if (!Array.isArray(existingMessages)) existingMessages = [];
      } catch {
        existingMessages = [];
      }
    }

    const newMessage: CaseMessage = {
      id: `msg-${Date.now()}`,
      senderRole,
      senderName,
      text: cleanText,
      sentAt: new Date().toISOString(),
    };

    const updatedThread = [...existingMessages, newMessage];

    await fetchWithRetry(() =>
      serverDatabases.updateDocument(databaseId, collectionId, rawDocId, {
        notes: JSON.stringify(updatedThread),
      })
    );

    return { success: true, messages: updatedThread };
  } catch (error: any) {
    console.error("addCaseMessageAction error:", error);
    return {
      success: false,
      error: error?.message || "Failed to deliver message.",
    };
  }
}