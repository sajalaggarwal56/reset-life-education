"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { account } from "@/lib/appwriteAuth";

export default function InstitutionLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      // 1. Establish session
      try {
        await account.createEmailPasswordSession(email.trim(), password);
      } catch (err: any) {
        if (!err?.message?.toLowerCase()?.includes("session is active")) {
          throw err;
        }
      }

      // 2. Role Verification: Confirm user has 'staff' label
      const user: any = await account.get();
      const labels: string[] = Array.isArray(user.labels) ? user.labels : [];

      if (!labels.includes("staff")) {
        // Reject non-staff user immediately
        await account.deleteSession("current");
        setMessage(
          "Access denied: This account does not have institutional staff privileges. Student accounts cannot access the institution portal."
        );
        setLoading(false);
        return;
      }

      // 3. Authorized staff member -> Route to case dashboard
      router.replace("/institution/cases");
      router.refresh();
    } catch (error: any) {
      console.error("Institution sign-in failed:", error);
      setMessage(
        "Sign-in failed. Please verify your work credentials and try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F7FAF9] px-5 py-12 text-[#17332F]">
      <div className="mx-auto w-full max-w-md rounded-3xl border border-[#DCE8E5] bg-white p-8 shadow-sm">
        <Link
          href="/"
          className="text-sm font-semibold text-[#0F766E] hover:underline"
        >
          ← Back to welcome page
        </Link>

        <div className="mt-8 flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF5F2] text-xl font-semibold text-[#0F766E]">
          I
        </div>

        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-[#0F766E]">
          RE-SET LIFE · EDUCATION
        </p>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight">
          Institution sign in
        </h1>

        <p className="mt-3 text-sm leading-6 text-[#647D78]">
          Sign in with your authorized institution account to access case management.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label
              htmlFor="institution-email"
              className="mb-2 block text-sm font-medium"
            >
              Work email
            </label>
            <input
              id="institution-email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-xl border border-[#C9D9D5] bg-white px-4 py-3 outline-none focus:border-[#0F766E]"
              placeholder="you@institution.edu"
            />
          </div>

          <div>
            <label
              htmlFor="institution-password"
              className="mb-2 block text-sm font-medium"
            >
              Password
            </label>
            <input
              id="institution-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-xl border border-[#C9D9D5] bg-white px-4 py-3 outline-none focus:border-[#0F766E]"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#0F766E] px-4 py-3 font-semibold text-white transition hover:bg-[#0B5F59] disabled:opacity-50"
          >
            {loading ? "Verifying permissions..." : "Sign in"}
          </button>
        </form>

        {message && (
          <p
            role="status"
            aria-live="polite"
            className="mt-5 rounded-xl bg-[#FFF8F6] p-4 text-sm leading-6 text-[#9A5B4D]"
          >
            {message}
          </p>
        )}

        <p className="mt-6 text-xs leading-5 text-[#78908B]">
          Institutional access requires authorized staff credentials. All administrative activity is logged and monitored.
        </p>
      </div>
    </main>
  );
}