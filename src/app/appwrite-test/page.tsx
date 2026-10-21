"use client";

import { useState } from "react";
import { testAppwriteCasesConnection } from "@/lib/appwriteCases";

export default function AppwriteTestPage() {
  const [message, setMessage] = useState("Not tested yet");
  const [loading, setLoading] = useState(false);

  async function testConnection() {
    setLoading(true);
    setMessage("Connecting to Appwrite...");

    try {
      const result = await testAppwriteCasesConnection();

      setMessage(
        `Connection successful. Rows returned: ${result.rows.length}`,
      );
    } catch (error) {
      console.error("Appwrite connection test failed:", error);

      setMessage(
        error instanceof Error
          ? `Connection failed: ${error.message}`
          : "Connection failed. Check the browser console.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F7FAF9] p-8 text-[#17332F]">
      <div className="mx-auto max-w-xl rounded-2xl border border-[#DCE8E3] bg-white p-6">
        <h1 className="text-2xl font-semibold">
          Appwrite Connection Test
        </h1>

        <p className="mt-3 text-sm text-[#52716B]">
          This test attempts to list rows in the Speak Up Cases table.
          It does not modify any data.
        </p>

        <button
          type="button"
          onClick={testConnection}
          disabled={loading}
          className="mt-6 rounded-xl bg-[#17332F] px-5 py-3 text-white disabled:opacity-50"
        >
          {loading ? "Testing..." : "Test Connection"}
        </button>

        <p className="mt-5 break-words text-sm" role="status">
          {message}
        </p>
      </div>
    </main>
  );
}