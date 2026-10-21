"use client";

import { FormEvent, useState } from "react";
import { ID, AppwriteException } from "appwrite";
import { useRouter } from "next/navigation";
import { account } from "@/lib/appwriteAuth";

export default function StudentLoginPage() {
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
      await account.createEmailPasswordSession(email.trim(), password);

      router.replace("/student");
      router.refresh();
    } catch (error) {
      console.error("Student sign-in failed:", error);

      if (
        error instanceof AppwriteException &&
        error.message.toLowerCase().includes("session is active")
      ) {
        try {
          await account.get();
          router.replace("/student");
          router.refresh();
          return;
        } catch {
          setMessage(
            "Could not verify the existing session. Refresh the page and try again."
          );
        }
      } else {
        setMessage(
          "Sign-in failed. Check your email and password, then try again."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleCreateTestAccount() {
    setMessage("");

    if (!email.trim() || password.length < 8) {
      setMessage(
        "Enter an email address and a password of at least 8 characters."
      );
      return;
    }

    setLoading(true);

    try {
      await account.create(ID.unique(), email.trim(), password);
      await account.createEmailPasswordSession(email.trim(), password);

      router.replace("/student");
      router.refresh();
    } catch (error) {
      console.error("Test account creation or sign-in failed:", error);

      if (
        error instanceof AppwriteException &&
        error.message.toLowerCase().includes("already exists")
      ) {
        setMessage(
          "This account already exists. Use Sign in with your existing password."
        );
      } else {
        setMessage(
          "Could not create or sign in to the test account. Check the VS Code terminal for details."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-white/10 bg-slate-900 p-8 shadow-xl">
        <p className="text-sm font-semibold tracking-wide text-teal-300">
          RE-SET LIFE · STUDENT
        </p>

        <h1 className="mt-4 text-3xl font-bold">Welcome back</h1>

        <p className="mt-2 text-sm text-slate-400">
          Sign in to your student account.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm">
              Email address
            </label>

            <input
              id="email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-xl border border-white/15 bg-slate-950 px-4 py-3 outline-none focus:border-teal-400"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm">
              Password
            </label>

            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-xl border border-white/15 bg-slate-950 px-4 py-3 outline-none focus:border-teal-400"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-teal-400 px-4 py-3 font-semibold text-slate-950 disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>

          <button
            type="button"
            disabled={loading}
            onClick={handleCreateTestAccount}
            className="w-full rounded-xl border border-white/20 px-4 py-3 font-medium disabled:opacity-50"
          >
            {loading ? "Please wait..." : "Create test account"}
          </button>
        </form>

        {message && (
          <p
            role="status"
            aria-live="polite"
            className="mt-5 rounded-xl bg-slate-800 p-3 text-sm"
          >
            {message}
          </p>
        )}

        <p className="mt-6 text-xs leading-5 text-slate-500">
          Development only. Creating an account here does not assign student
          or staff permissions. Protected data must be authorized separately.
        </p>
      </div>
    </main>
  );
}