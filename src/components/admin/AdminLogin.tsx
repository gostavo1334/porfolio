"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

interface AdminLoginProps {
  configured: boolean;
}

export function AdminLogin({ configured }: AdminLoginProps) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!configured || submitting) return;

    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const body = (await response.json().catch(() => ({}))) as {
        error?: string;
      };

      if (!response.ok) {
        setError(body.error || "Sign in failed. Check your password and try again.");
        setSubmitting(false);
        return;
      }

      setPassword("");
      router.refresh();
    } catch {
      setError("Network error while signing in. Check that the server is running.");
      setSubmitting(false);
    }
  }

  return (
    <div className="hero-backdrop flex min-h-screen flex-col items-center justify-center bg-background px-5 py-12 text-foreground">
      <div className="w-full max-w-md rounded-2xl border border-border-strong bg-surface p-6 shadow-2xl shadow-black/40 sm:p-8">
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-strong bg-background font-mono text-xs font-semibold text-accent">
              TL
            </span>
            <div>
              <h1 className="text-lg font-semibold tracking-tight text-foreground">
                Portfolio Admin
              </h1>
              <p className="text-xs text-muted">Protected content manager</p>
            </div>
          </div>

          <Link
            href="/"
            className="rounded-md border border-border-strong bg-background px-2.5 py-1 text-xs font-medium text-muted transition-colors hover:border-slate-500 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            View site
          </Link>
        </div>

        <p className="mt-5 text-sm leading-6 text-muted">
          Sign in to upload project screenshots and update projects, technical
          skills, and experience &amp; education.
        </p>

        {!configured && (
          <div
            role="alert"
            className="mt-5 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs leading-5 text-amber-200"
          >
            <p className="font-semibold text-amber-100">
              Admin password is not configured
            </p>
            <p className="mt-1">
              Set <code className="font-mono text-amber-100">ADMIN_PASSWORD</code>{" "}
              in <code className="font-mono text-amber-100">.env.local</code>{" "}
              (see <code className="font-mono text-amber-100">.env.example</code>)
              and restart the server.
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-medium text-slate-300"
            >
              Admin password
            </label>
            <input
              id="admin-password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              disabled={!configured || submitting}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter admin password"
              className="mt-1.5 w-full rounded-lg border border-border-strong bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-subtle focus:border-accent focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-200"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={!configured || submitting || !password}
            className="inline-flex w-full items-center justify-center rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitting ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
