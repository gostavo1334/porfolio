"use client";

import { useState } from "react";
import type { SkillPillar } from "@/data/portfolio";

interface SkillsEditorProps {
  pillars: SkillPillar[];
  onChange: (next: SkillPillar[]) => void;
}

export function SkillsEditor({ pillars, onChange }: SkillsEditorProps) {
  const [skillDrafts, setSkillDrafts] = useState<Record<string, string>>({});

  function updatePillar(index: number, patch: Partial<SkillPillar>) {
    onChange(
      pillars.map((pillar, i) =>
        i === index ? { ...pillar, ...patch } : pillar,
      ),
    );
  }

  function addPillar() {
    onChange([
      ...pillars,
      {
        id: `pillar-${Date.now()}`,
        title: "",
        summary: "",
        items: [],
      },
    ]);
  }

  function removePillar(index: number) {
    onChange(pillars.filter((_, i) => i !== index));
  }

  function movePillar(index: number, direction: -1 | 1) {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= pillars.length) return;
    const next = [...pillars];
    const [moved] = next.splice(index, 1);
    next.splice(targetIndex, 0, moved);
    onChange(next);
  }

  function addSkillTag(index: number, pillarId: string) {
    const raw = (skillDrafts[pillarId] ?? "").trim();
    if (!raw) return;
    const tokens = raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (tokens.length === 0) return;

    const merged = [...pillars[index].items];
    for (const token of tokens) {
      if (!merged.includes(token)) merged.push(token);
    }
    updatePillar(index, { items: merged });
    setSkillDrafts((prev) => ({ ...prev, [pillarId]: "" }));
  }

  function removeSkillTag(index: number, tagIndex: number) {
    updatePillar(index, {
      items: pillars[index].items.filter((_, i) => i !== tagIndex),
    });
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            Technical skills
          </h2>
          <p className="mt-1 text-xs text-muted sm:text-sm">
            Organize your capabilities into clear skill pillars and manage the
            technology tags inside each group.
          </p>
        </div>
        <button
          type="button"
          onClick={addPillar}
          data-admin-action="add-skill-pillar"
          className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          + Add skill pillar
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {pillars.map((pillar, index) => (
          <div
            key={pillar.id}
            data-admin-skill-pillar={pillar.id}
            className="flex flex-col justify-between rounded-xl border border-border-strong bg-surface p-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-subtle">
                  Pillar {index + 1}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => movePillar(index, -1)}
                    disabled={index === 0}
                    className="rounded-md border border-border-strong bg-background px-2 py-1 text-xs text-muted hover:text-foreground disabled:opacity-40"
                  >
                    Up
                  </button>
                  <button
                    type="button"
                    onClick={() => movePillar(index, 1)}
                    disabled={index === pillars.length - 1}
                    className="rounded-md border border-border-strong bg-background px-2 py-1 text-xs text-muted hover:text-foreground disabled:opacity-40"
                  >
                    Down
                  </button>
                  <button
                    type="button"
                    onClick={() => removePillar(index)}
                    className="rounded-md border border-red-500/30 bg-red-500/10 px-2.5 py-1 text-xs font-medium text-red-300 hover:bg-red-500/20"
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor={`pillar-title-${pillar.id}`}
                  className="block text-xs font-medium text-slate-300"
                >
                  Pillar title
                </label>
                <input
                  id={`pillar-title-${pillar.id}`}
                  type="text"
                  value={pillar.title}
                  onChange={(event) =>
                    updatePillar(index, { title: event.target.value })
                  }
                  placeholder="e.g. Cloud & DevOps"
                  className="mt-1 w-full rounded-lg border border-border-strong bg-background px-3 py-2 text-sm text-foreground placeholder:text-subtle focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor={`pillar-summary-${pillar.id}`}
                  className="block text-xs font-medium text-slate-300"
                >
                  Summary
                </label>
                <textarea
                  id={`pillar-summary-${pillar.id}`}
                  rows={2}
                  value={pillar.summary}
                  onChange={(event) =>
                    updatePillar(index, { summary: event.target.value })
                  }
                  placeholder="Short description of this capability area"
                  className="mt-1 w-full rounded-lg border border-border-strong bg-background px-3 py-2 text-sm text-foreground placeholder:text-subtle focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <div className="text-xs font-medium text-slate-300">
                  Skill tags
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {pillar.items.map((skill, tagIndex) => (
                    <span
                      key={`${skill}-${tagIndex}`}
                      className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-background px-2.5 py-1 text-xs font-medium text-slate-200"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeSkillTag(index, tagIndex)}
                        aria-label={`Remove ${skill}`}
                        className="text-subtle hover:text-red-300"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>

                <div className="mt-2.5 flex gap-2">
                  <input
                    type="text"
                    value={skillDrafts[pillar.id] ?? ""}
                    onChange={(event) =>
                      setSkillDrafts((prev) => ({
                        ...prev,
                        [pillar.id]: event.target.value,
                      }))
                    }
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        addSkillTag(index, pillar.id);
                      }
                    }}
                    placeholder="Add skill (e.g. Docker, TypeScript)"
                    className="min-w-0 flex-1 rounded-lg border border-border-strong bg-background px-3 py-1.5 text-xs text-foreground placeholder:text-subtle focus:border-accent focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => addSkillTag(index, pillar.id)}
                    className="rounded-lg border border-border-strong bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:border-accent/60 hover:text-accent"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
