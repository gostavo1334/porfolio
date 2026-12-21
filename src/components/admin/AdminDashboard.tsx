"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { PortfolioData } from "@/data/portfolio";
import type { StorageMode } from "@/lib/portfolio-store";
import { ExperienceEditor } from "./ExperienceEditor";
import { ProjectsEditor } from "./ProjectsEditor";
import { SkillsEditor } from "./SkillsEditor";

interface AdminDashboardProps {
  initialData: PortfolioData;
  storageMode: StorageMode;
}

type AdminTab = "projects" | "skills" | "experience";

export function AdminDashboard({
  initialData,
  storageMode,
}: AdminDashboardProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("projects");
  const [draft, setDraft] = useState<PortfolioData>(initialData);
  const [isDirty, setIsDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  function updateDraft(patch: Partial<PortfolioData>) {
    setDraft((prev) => ({ ...prev, ...patch }));
    setIsDirty(true);
    setFeedback(null);
  }

  async function handleSave() {
    if (saving) return;
    setSaving(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          liveProjects: draft.liveProjects,
          skillPillars: draft.skillPillars,
          workExperience: draft.workExperience,
          education: draft.education,
          certifications: draft.certifications,
          languages: draft.languages,
        }),
      });

      const body = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        data?: PortfolioData;
        error?: string;
      };

      if (response.status === 401) {
        router.refresh();
        return;
      }

      if (!response.ok || !body.data) {
        setFeedback({
          type: "error",
          message: body.error || "Could not save changes. Check required fields.",
        });
        return;
      }

      setDraft(body.data);
      setIsDirty(false);
      setFeedback({
        type: "success",
        message: "Changes saved and synced to the live portfolio.",
      });
    } catch {
      setFeedback({
        type: "error",
        message: "Network error while saving changes.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  }

  const tabs: Array<{ id: AdminTab; label: string; count: number }> = [
    { id: "projects", label: "Projects", count: draft.liveProjects.length },
    {
      id: "skills",
      label: "Technical Skills",
      count: draft.skillPillars.length,
    },
    {
      id: "experience",
      label: "Experience & Education",
      count: draft.workExperience.length + draft.education.length,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/90 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex min-h-16 w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-8">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-strong bg-surface font-mono text-xs font-semibold text-accent">
              TL
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-sm font-semibold tracking-tight text-foreground sm:text-base">
                  Portfolio Admin
                </h1>
                <span className="rounded border border-border-strong bg-surface px-2 py-0.5 font-mono text-[10px] text-muted">
                  {storageMode === "supabase" ? "Supabase" : "Local JSON"}
                </span>
                {isDirty ? (
                  <span className="rounded bg-amber-500/15 px-2 py-0.5 text-[10px] font-medium text-amber-300">
                    Unsaved changes
                  </span>
                ) : (
                  <span className="hidden rounded bg-accent-soft px-2 py-0.5 text-[10px] font-medium text-accent sm:inline">
                    Synced
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              View Live Site
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-3.5 w-3.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M11 4h5v5m0-5-7 7M8 5H5.75A1.75 1.75 0 0 0 4 6.75v7.5C4 15.216 4.784 16 5.75 16h7.5A1.75 1.75 0 0 0 15 14.25V12"
                />
              </svg>
            </Link>

            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              data-admin-action="save-changes"
              className="inline-flex items-center justify-center rounded-lg bg-accent px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save changes"}
            </button>

            <button
              type="button"
              onClick={handleLogout}
              disabled={signingOut}
              data-admin-action="logout"
              className="rounded-lg border border-border-strong bg-background px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-slate-500 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50"
            >
              {signingOut ? "Signing out..." : "Sign out"}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-8 sm:py-8">
        <div
          role="tablist"
          aria-label="Portfolio sections"
          className="flex flex-wrap gap-2 border-b border-border pb-4"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-admin-tab={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-sm ${
                  active
                    ? "border-accent/60 bg-accent-soft text-accent"
                    : "border-border-strong bg-surface text-muted hover:text-foreground"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[11px] ${
                    active
                      ? "bg-accent/20 text-accent"
                      : "bg-background text-subtle"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {feedback && (
          <div
            role={feedback.type === "error" ? "alert" : "status"}
            data-admin-feedback={feedback.type}
            className={`mt-5 flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs font-medium sm:text-sm ${
              feedback.type === "success"
                ? "border-accent/50 bg-accent-soft text-emerald-200"
                : "border-red-500/50 bg-red-500/10 text-red-200"
            }`}
          >
            <span>{feedback.message}</span>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              aria-label="Dismiss message"
              className="text-xs opacity-75 hover:opacity-100"
            >
              Dismiss
            </button>
          </div>
        )}

        <div className="mt-6">
          {activeTab === "projects" && (
            <ProjectsEditor
              projects={draft.liveProjects}
              onChange={(liveProjects) => updateDraft({ liveProjects })}
            />
          )}

          {activeTab === "skills" && (
            <SkillsEditor
              pillars={draft.skillPillars}
              onChange={(skillPillars) => updateDraft({ skillPillars })}
            />
          )}

          {activeTab === "experience" && (
            <ExperienceEditor
              workExperience={draft.workExperience}
              education={draft.education}
              certifications={draft.certifications}
              languages={draft.languages}
              onChangeWork={(workExperience) => updateDraft({ workExperience })}
              onChangeEducation={(education) => updateDraft({ education })}
              onChangeCertifications={(certifications) =>
                updateDraft({ certifications })
              }
              onChangeLanguages={(languages) => updateDraft({ languages })}
            />
          )}
        </div>
      </main>
    </div>
  );
}
