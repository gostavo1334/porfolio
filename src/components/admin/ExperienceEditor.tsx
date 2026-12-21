"use client";

import { useState } from "react";
import type { EducationItem, WorkExperience } from "@/data/portfolio";

interface ExperienceEditorProps {
  workExperience: WorkExperience[];
  education: EducationItem[];
  certifications: string[];
  languages: string[];
  onChangeWork: (next: WorkExperience[]) => void;
  onChangeEducation: (next: EducationItem[]) => void;
  onChangeCertifications: (next: string[]) => void;
  onChangeLanguages: (next: string[]) => void;
}

export function ExperienceEditor({
  workExperience,
  education,
  certifications,
  languages,
  onChangeWork,
  onChangeEducation,
  onChangeCertifications,
  onChangeLanguages,
}: ExperienceEditorProps) {
  const [roleHighlightDrafts, setRoleHighlightDrafts] = useState<
    Record<string, string>
  >({});
  const [certDraft, setCertDraft] = useState("");
  const [langDraft, setLangDraft] = useState("");

  function updateRole(index: number, patch: Partial<WorkExperience>) {
    onChangeWork(
      workExperience.map((item, i) =>
        i === index ? { ...item, ...patch } : item,
      ),
    );
  }

  function addRole() {
    onChangeWork([
      {
        id: `role-${Date.now()}`,
        company: "",
        role: "",
        period: "",
        isCurrent: false,
        highlights: [],
      },
      ...workExperience,
    ]);
  }

  function removeRole(index: number) {
    onChangeWork(workExperience.filter((_, i) => i !== index));
  }

  function moveRole(index: number, direction: -1 | 1) {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= workExperience.length) return;
    const next = [...workExperience];
    const [moved] = next.splice(index, 1);
    next.splice(targetIndex, 0, moved);
    onChangeWork(next);
  }

  function addRoleHighlight(index: number, roleId: string) {
    const text = (roleHighlightDrafts[roleId] ?? "").trim();
    if (!text) return;
    updateRole(index, {
      highlights: [...workExperience[index].highlights, text],
    });
    setRoleHighlightDrafts((prev) => ({ ...prev, [roleId]: "" }));
  }

  function updateRoleHighlight(index: number, hIndex: number, value: string) {
    updateRole(index, {
      highlights: workExperience[index].highlights.map((item, i) =>
        i === hIndex ? value : item,
      ),
    });
  }

  function removeRoleHighlight(index: number, hIndex: number) {
    updateRole(index, {
      highlights: workExperience[index].highlights.filter(
        (_, i) => i !== hIndex,
      ),
    });
  }

  function updateEducation(index: number, patch: Partial<EducationItem>) {
    onChangeEducation(
      education.map((item, i) => (i === index ? { ...item, ...patch } : item)),
    );
  }

  function addEducation() {
    onChangeEducation([
      {
        id: `edu-${Date.now()}`,
        degree: "",
        institution: "",
        period: "",
        detail: "",
        isCurrent: false,
      },
      ...education,
    ]);
  }

  function removeEducation(index: number) {
    onChangeEducation(education.filter((_, i) => i !== index));
  }

  function moveEducation(index: number, direction: -1 | 1) {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= education.length) return;
    const next = [...education];
    const [moved] = next.splice(index, 1);
    next.splice(targetIndex, 0, moved);
    onChangeEducation(next);
  }

  function addCertification() {
    const value = certDraft.trim();
    if (!value) return;
    if (!certifications.includes(value)) {
      onChangeCertifications([...certifications, value]);
    }
    setCertDraft("");
  }

  function addLanguage() {
    const value = langDraft.trim();
    if (!value) return;
    if (!languages.includes(value)) {
      onChangeLanguages([...languages, value]);
    }
    setLangDraft("");
  }

  return (
    <div className="space-y-8">
      {/* Work Experience */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              Work experience
            </h2>
            <p className="mt-1 text-xs text-muted sm:text-sm">
              List your roles newest first with measurable highlights.
            </p>
          </div>
          <button
            type="button"
            onClick={addRole}
            data-admin-action="add-role"
            className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            + Add work role
          </button>
        </div>

        <div className="space-y-4">
          {workExperience.map((item, index) => (
            <div
              key={item.id}
              data-admin-role-card={item.id}
              className="rounded-xl border border-border-strong bg-surface p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-subtle">
                    Role {index + 1}
                  </span>
                  {item.isCurrent && (
                    <span className="inline-flex items-center gap-1 rounded bg-accent-soft px-2 py-0.5 text-[11px] font-medium text-accent">
                      <span className="h-1.5 w-1.5 rounded-full bg-live" />
                      Current
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => moveRole(index, -1)}
                    disabled={index === 0}
                    className="rounded-md border border-border-strong bg-background px-2 py-1 text-xs text-muted hover:text-foreground disabled:opacity-40"
                  >
                    Up
                  </button>
                  <button
                    type="button"
                    onClick={() => moveRole(index, 1)}
                    disabled={index === workExperience.length - 1}
                    className="rounded-md border border-border-strong bg-background px-2 py-1 text-xs text-muted hover:text-foreground disabled:opacity-40"
                  >
                    Down
                  </button>
                  <button
                    type="button"
                    onClick={() => removeRole(index)}
                    className="rounded-md border border-red-500/30 bg-red-500/10 px-2.5 py-1 text-xs font-medium text-red-300 hover:bg-red-500/20"
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor={`role-title-${item.id}`}
                    className="block text-xs font-medium text-slate-300"
                  >
                    Role / Title
                  </label>
                  <input
                    id={`role-title-${item.id}`}
                    type="text"
                    value={item.role}
                    onChange={(event) =>
                      updateRole(index, { role: event.target.value })
                    }
                    placeholder="e.g. Business IT"
                    className="mt-1 w-full rounded-lg border border-border-strong bg-background px-3 py-2 text-sm text-foreground placeholder:text-subtle focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`role-company-${item.id}`}
                    className="block text-xs font-medium text-slate-300"
                  >
                    Company
                  </label>
                  <input
                    id={`role-company-${item.id}`}
                    type="text"
                    value={item.company}
                    onChange={(event) =>
                      updateRole(index, { company: event.target.value })
                    }
                    placeholder="e.g. Metfone Express"
                    className="mt-1 w-full rounded-lg border border-border-strong bg-background px-3 py-2 text-sm text-foreground placeholder:text-subtle focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`role-period-${item.id}`}
                    className="block text-xs font-medium text-slate-300"
                  >
                    Period
                  </label>
                  <input
                    id={`role-period-${item.id}`}
                    type="text"
                    value={item.period}
                    onChange={(event) =>
                      updateRole(index, { period: event.target.value })
                    }
                    placeholder="e.g. Sep 2026 – Present"
                    className="mt-1 w-full rounded-lg border border-border-strong bg-background px-3 py-2 font-mono text-xs text-foreground placeholder:text-subtle focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <label className="mt-3 inline-flex cursor-pointer items-center gap-2 text-xs text-slate-300">
                <input
                  type="checkbox"
                  checked={item.isCurrent}
                  onChange={(event) =>
                    updateRole(index, { isCurrent: event.target.checked })
                  }
                  className="h-4 w-4 rounded border-border-strong bg-background accent-accent"
                />
                Mark as current role
              </label>

              <div className="mt-4">
                <div className="text-xs font-medium text-slate-300">
                  Highlights
                </div>
                <div className="mt-2 space-y-2">
                  {item.highlights.map((highlight, hIndex) => (
                    <div key={hIndex} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={highlight}
                        onChange={(event) =>
                          updateRoleHighlight(index, hIndex, event.target.value)
                        }
                        className="min-w-0 flex-1 rounded-lg border border-border-strong bg-background px-3 py-1.5 text-xs text-foreground focus:border-accent focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => removeRoleHighlight(index, hIndex)}
                        className="rounded-md border border-border-strong bg-background px-2 py-1.5 text-xs text-muted hover:border-red-500/40 hover:text-red-300"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>

                <div className="mt-2 flex gap-2">
                  <input
                    type="text"
                    value={roleHighlightDrafts[item.id] ?? ""}
                    onChange={(event) =>
                      setRoleHighlightDrafts((prev) => ({
                        ...prev,
                        [item.id]: event.target.value,
                      }))
                    }
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        addRoleHighlight(index, item.id);
                      }
                    }}
                    placeholder="Add a responsibility or achievement..."
                    className="min-w-0 flex-1 rounded-lg border border-border-strong bg-background px-3 py-1.5 text-xs text-foreground placeholder:text-subtle focus:border-accent focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => addRoleHighlight(index, item.id)}
                    className="rounded-lg border border-border-strong bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:border-accent/60 hover:text-accent"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="space-y-4 border-t border-border pt-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Education</h2>
            <p className="mt-1 text-xs text-muted sm:text-sm">
              Add university degrees, diplomas, or technical programs.
            </p>
          </div>
          <button
            type="button"
            onClick={addEducation}
            data-admin-action="add-education"
            className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            + Add education
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {education.map((edu, index) => (
            <div
              key={edu.id}
              data-admin-education-card={edu.id}
              className="rounded-xl border border-border-strong bg-surface p-5"
            >
              <div className="flex items-center justify-between gap-2 pb-3">
                <span className="font-mono text-xs text-subtle">
                  Degree {index + 1}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => moveEducation(index, -1)}
                    disabled={index === 0}
                    className="rounded-md border border-border-strong bg-background px-2 py-1 text-xs text-muted hover:text-foreground disabled:opacity-40"
                  >
                    Up
                  </button>
                  <button
                    type="button"
                    onClick={() => moveEducation(index, 1)}
                    disabled={index === education.length - 1}
                    className="rounded-md border border-border-strong bg-background px-2 py-1 text-xs text-muted hover:text-foreground disabled:opacity-40"
                  >
                    Down
                  </button>
                  <button
                    type="button"
                    onClick={() => removeEducation(index)}
                    className="rounded-md border border-red-500/30 bg-red-500/10 px-2.5 py-1 text-xs font-medium text-red-300 hover:bg-red-500/20"
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label
                    htmlFor={`edu-degree-${edu.id}`}
                    className="block text-xs font-medium text-slate-300"
                  >
                    Degree / Program
                  </label>
                  <input
                    id={`edu-degree-${edu.id}`}
                    type="text"
                    value={edu.degree}
                    onChange={(event) =>
                      updateEducation(index, { degree: event.target.value })
                    }
                    placeholder="e.g. Bachelor of Computer Science"
                    className="mt-1 w-full rounded-lg border border-border-strong bg-background px-3 py-2 text-sm text-foreground placeholder:text-subtle focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`edu-institution-${edu.id}`}
                    className="block text-xs font-medium text-slate-300"
                  >
                    Institution
                  </label>
                  <input
                    id={`edu-institution-${edu.id}`}
                    type="text"
                    value={edu.institution}
                    onChange={(event) =>
                      updateEducation(index, {
                        institution: event.target.value,
                      })
                    }
                    placeholder="e.g. Paññāsāstra University of Cambodia"
                    className="mt-1 w-full rounded-lg border border-border-strong bg-background px-3 py-2 text-sm text-foreground placeholder:text-subtle focus:border-accent focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor={`edu-period-${edu.id}`}
                      className="block text-xs font-medium text-slate-300"
                    >
                      Period
                    </label>
                    <input
                      id={`edu-period-${edu.id}`}
                      type="text"
                      value={edu.period}
                      onChange={(event) =>
                        updateEducation(index, { period: event.target.value })
                      }
                      placeholder="e.g. May 2025 – May 2027"
                      className="mt-1 w-full rounded-lg border border-border-strong bg-background px-3 py-2 font-mono text-xs text-foreground placeholder:text-subtle focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`edu-detail-${edu.id}`}
                      className="block text-xs font-medium text-slate-300"
                    >
                      Major / Detail
                    </label>
                    <input
                      id={`edu-detail-${edu.id}`}
                      type="text"
                      value={edu.detail}
                      onChange={(event) =>
                        updateEducation(index, { detail: event.target.value })
                      }
                      placeholder="e.g. Computer Science"
                      className="mt-1 w-full rounded-lg border border-border-strong bg-background px-3 py-2 text-sm text-foreground placeholder:text-subtle focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slate-300">
                  <input
                    type="checkbox"
                    checked={edu.isCurrent}
                    onChange={(event) =>
                      updateEducation(index, {
                        isCurrent: event.target.checked,
                      })
                    }
                    className="h-4 w-4 rounded border-border-strong bg-background accent-accent"
                  />
                  Currently in progress
                </label>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications & Languages */}
      <section className="grid grid-cols-1 gap-5 border-t border-border pt-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border-strong bg-surface p-5">
          <h3 className="text-sm font-semibold text-foreground">
            Certifications &amp; awards
          </h3>
          <div className="mt-3 space-y-2">
            {certifications.map((cert, index) => (
              <div
                key={`${cert}-${index}`}
                className="flex items-center justify-between gap-2 rounded-lg border border-border bg-background px-3 py-2 text-xs text-slate-200"
              >
                <span className="min-w-0 truncate">{cert}</span>
                <button
                  type="button"
                  onClick={() =>
                    onChangeCertifications(
                      certifications.filter((_, i) => i !== index),
                    )
                  }
                  className="shrink-0 text-muted hover:text-red-300"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            <input
              type="text"
              value={certDraft}
              onChange={(event) => setCertDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  addCertification();
                }
              }}
              placeholder="Add certification or award..."
              className="min-w-0 flex-1 rounded-lg border border-border-strong bg-background px-3 py-1.5 text-xs text-foreground placeholder:text-subtle focus:border-accent focus:outline-none"
            />
            <button
              type="button"
              onClick={addCertification}
              className="rounded-lg border border-border-strong bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:border-accent/60 hover:text-accent"
            >
              Add
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-border-strong bg-surface p-5">
          <h3 className="text-sm font-semibold text-foreground">Languages</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {languages.map((lang, index) => (
              <span
                key={`${lang}-${index}`}
                className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-background px-2.5 py-1 text-xs font-medium text-slate-200"
              >
                {lang}
                <button
                  type="button"
                  onClick={() =>
                    onChangeLanguages(languages.filter((_, i) => i !== index))
                  }
                  aria-label={`Remove ${lang}`}
                  className="text-subtle hover:text-red-300"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            <input
              type="text"
              value={langDraft}
              onChange={(event) => setLangDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  addLanguage();
                }
              }}
              placeholder="Add language (e.g. Japanese)"
              className="min-w-0 flex-1 rounded-lg border border-border-strong bg-background px-3 py-1.5 text-xs text-foreground placeholder:text-subtle focus:border-accent focus:outline-none"
            />
            <button
              type="button"
              onClick={addLanguage}
              className="rounded-lg border border-border-strong bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:border-accent/60 hover:text-accent"
            >
              Add
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
