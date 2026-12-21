"use client";

import { useState, type ChangeEvent } from "react";
import type { LiveProject } from "@/data/portfolio";
import { ProjectPreview } from "@/components/ProjectPreview";

interface ProjectsEditorProps {
  projects: LiveProject[];
  onChange: (next: LiveProject[]) => void;
}

function createBlankProject(): LiveProject {
  return {
    id: `project-${Date.now()}`,
    title: "",
    category: "Web App",
    summary: "",
    liveUrl: "https://",
    displayUrl: "",
    status: "Live",
    host: "Vercel",
    stack: [],
    highlights: [],
  };
}

function toDisplayUrl(rawUrl: string): string {
  return rawUrl.replace(/^https?:\/\//i, "").replace(/\/+$/, "");
}

export function ProjectsEditor({ projects, onChange }: ProjectsEditorProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    projects[0]?.id ?? null,
  );
  const [stackDrafts, setStackDrafts] = useState<Record<string, string>>({});
  const [highlightDrafts, setHighlightDrafts] = useState<
    Record<string, string>
  >({});
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [uploadErrors, setUploadErrors] = useState<Record<string, string>>({});

  function updateProject(index: number, patch: Partial<LiveProject>) {
    const next = projects.map((item, i) =>
      i === index ? { ...item, ...patch } : item,
    );
    onChange(next);
  }

  function addProject() {
    const fresh = createBlankProject();
    onChange([fresh, ...projects]);
    setExpandedId(fresh.id);
  }

  function removeProject(index: number) {
    const target = projects[index];
    const next = projects.filter((_, i) => i !== index);
    onChange(next);
    if (target && expandedId === target.id) {
      setExpandedId(next[0]?.id ?? null);
    }
  }

  function moveProject(index: number, direction: -1 | 1) {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= projects.length) return;
    const next = [...projects];
    const [moved] = next.splice(index, 1);
    next.splice(targetIndex, 0, moved);
    onChange(next);
  }

  function addStackTag(index: number, projectId: string) {
    const raw = (stackDrafts[projectId] ?? "").trim();
    if (!raw) return;
    const tokens = raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (tokens.length === 0) return;

    const existing = projects[index].stack;
    const merged = [...existing];
    for (const token of tokens) {
      if (!merged.includes(token)) merged.push(token);
    }
    updateProject(index, { stack: merged });
    setStackDrafts((prev) => ({ ...prev, [projectId]: "" }));
  }

  function removeStackTag(index: number, tagIndex: number) {
    const nextStack = projects[index].stack.filter((_, i) => i !== tagIndex);
    updateProject(index, { stack: nextStack });
  }

  function addHighlight(index: number, projectId: string) {
    const raw = (highlightDrafts[projectId] ?? "").trim();
    if (!raw) return;
    updateProject(index, {
      highlights: [...projects[index].highlights, raw],
    });
    setHighlightDrafts((prev) => ({ ...prev, [projectId]: "" }));
  }

  function updateHighlight(index: number, hIndex: number, value: string) {
    const nextHighlights = projects[index].highlights.map((item, i) =>
      i === hIndex ? value : item,
    );
    updateProject(index, { highlights: nextHighlights });
  }

  function removeHighlight(index: number, hIndex: number) {
    const nextHighlights = projects[index].highlights.filter(
      (_, i) => i !== hIndex,
    );
    updateProject(index, { highlights: nextHighlights });
  }

  async function handleImageUpload(
    index: number,
    projectId: string,
    event: ChangeEvent<HTMLInputElement>,
  ) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setUploadingId(projectId);
    setUploadErrors((prev) => {
      const copy = { ...prev };
      delete copy[projectId];
      return copy;
    });

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const body = (await response.json().catch(() => ({}))) as {
        url?: string;
        error?: string;
      };

      if (!response.ok || !body.url) {
        setUploadErrors((prev) => ({
          ...prev,
          [projectId]:
            body.error || "Upload failed. Use a PNG, JPEG, or WebP under 5 MB.",
        }));
        return;
      }

      updateProject(index, { imageUrl: body.url });
    } catch {
      setUploadErrors((prev) => ({
        ...prev,
        [projectId]: "Network error while uploading screenshot.",
      }));
    } finally {
      setUploadingId(null);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            Live web projects
          </h2>
          <p className="mt-1 text-xs text-muted sm:text-sm">
            Add new apps, upload screenshots (PNG, JPEG, or WebP up to 5 MB),
            and reorder cards shown on your portfolio.
          </p>
        </div>
        <button
          type="button"
          onClick={addProject}
          data-admin-action="add-project"
          className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          + Add project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border-strong bg-surface/60 p-8 text-center">
          <p className="text-sm font-medium text-foreground">
            No live projects yet
          </p>
          <p className="mt-1 text-xs text-muted">
            Add your first live project to show it on the public portfolio.
          </p>
          <button
            type="button"
            onClick={addProject}
            className="mt-4 inline-flex items-center rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-accent-hover"
          >
            + Add project
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {projects.map((project, index) => {
            const isExpanded = expandedId === project.id;
            const isUploading = uploadingId === project.id;
            const uploadError = uploadErrors[project.id];

            return (
              <div
                key={project.id}
                data-admin-project-card={project.id}
                className="overflow-hidden rounded-xl border border-border-strong bg-surface"
              >
                <div className="flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId(isExpanded ? null : project.id)
                    }
                    className="flex min-w-0 flex-1 items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border-strong bg-background font-mono text-xs text-muted">
                      {index + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="truncate text-sm font-semibold text-foreground">
                          {project.title || "Untitled project"}
                        </span>
                        <span className="rounded bg-background px-2 py-0.5 text-[11px] text-accent">
                          {project.category || "Web App"}
                        </span>
                        {project.imageUrl && (
                          <span className="rounded bg-accent-soft px-2 py-0.5 text-[11px] font-medium text-accent">
                            Custom screenshot
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 truncate font-mono text-[11px] text-subtle">
                        {project.displayUrl ||
                          toDisplayUrl(project.liveUrl) ||
                          "No URL yet"}
                      </p>
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => moveProject(index, -1)}
                      disabled={index === 0}
                      aria-label={`Move ${project.title || "project"} up`}
                      className="rounded-md border border-border-strong bg-background px-2 py-1 text-xs text-muted hover:text-foreground disabled:opacity-40"
                    >
                      Up
                    </button>
                    <button
                      type="button"
                      onClick={() => moveProject(index, 1)}
                      disabled={index === projects.length - 1}
                      aria-label={`Move ${project.title || "project"} down`}
                      className="rounded-md border border-border-strong bg-background px-2 py-1 text-xs text-muted hover:text-foreground disabled:opacity-40"
                    >
                      Down
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(isExpanded ? null : project.id)
                      }
                      className="rounded-md border border-border-strong bg-background px-2.5 py-1 text-xs font-medium text-slate-200 hover:border-slate-500"
                    >
                      {isExpanded ? "Collapse" : "Edit"}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeProject(index)}
                      aria-label={`Delete ${project.title || "project"}`}
                      className="rounded-md border border-red-500/30 bg-red-500/10 px-2.5 py-1 text-xs font-medium text-red-300 hover:bg-red-500/20"
                    >
                      Delete
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="border-t border-border bg-background/40 p-4 sm:p-5">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                      <div className="space-y-3 lg:col-span-5">
                        <div className="text-xs font-medium text-slate-300">
                          Browser card preview
                        </div>
                        <ProjectPreview project={project} />

                        <div className="flex flex-wrap items-center gap-2">
                          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent/60 hover:text-accent">
                            <input
                              type="file"
                              accept="image/png,image/jpeg,image/webp"
                              disabled={isUploading}
                              onChange={(event) =>
                                handleImageUpload(index, project.id, event)
                              }
                              className="sr-only"
                            />
                            {isUploading
                              ? "Uploading..."
                              : project.imageUrl
                                ? "Replace screenshot"
                                : "Upload screenshot"}
                          </label>

                          {project.imageUrl && (
                            <button
                              type="button"
                              onClick={() =>
                                updateProject(index, { imageUrl: undefined })
                              }
                              className="rounded-lg border border-border-strong bg-background px-3 py-1.5 text-xs font-medium text-muted hover:border-red-500/40 hover:text-red-300"
                            >
                              Clear image
                            </button>
                          )}
                        </div>

                        {uploadError && (
                          <p
                            role="alert"
                            className="rounded-md border border-red-500/40 bg-red-500/10 px-2.5 py-1.5 text-xs text-red-200"
                          >
                            {uploadError}
                          </p>
                        )}

                        <div>
                          <label
                            htmlFor={`project-image-url-${project.id}`}
                            className="block text-[11px] font-medium text-subtle"
                          >
                            Image URL (optional — auto-filled on upload)
                          </label>
                          <input
                            id={`project-image-url-${project.id}`}
                            type="text"
                            value={project.imageUrl ?? ""}
                            onChange={(event) =>
                              updateProject(index, {
                                imageUrl: event.target.value.trim() || undefined,
                              })
                            }
                            placeholder="/api/uploads/... or https://..."
                            className="mt-1 w-full rounded-md border border-border-strong bg-background px-2.5 py-1.5 font-mono text-xs text-foreground placeholder:text-subtle focus:border-accent focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="space-y-4 lg:col-span-7">
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor={`project-title-${project.id}`}
                              className="block text-xs font-medium text-slate-300"
                            >
                              Project title
                            </label>
                            <input
                              id={`project-title-${project.id}`}
                              type="text"
                              value={project.title}
                              onChange={(event) =>
                                updateProject(index, {
                                  title: event.target.value,
                                })
                              }
                              placeholder="e.g. Inventory Tracker"
                              className="mt-1 w-full rounded-lg border border-border-strong bg-background px-3 py-2 text-sm text-foreground placeholder:text-subtle focus:border-accent focus:outline-none"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label
                                htmlFor={`project-category-${project.id}`}
                                className="block text-xs font-medium text-slate-300"
                              >
                                Category
                              </label>
                              <input
                                id={`project-category-${project.id}`}
                                type="text"
                                value={project.category}
                                onChange={(event) =>
                                  updateProject(index, {
                                    category: event.target.value,
                                  })
                                }
                                placeholder="Web App"
                                className="mt-1 w-full rounded-lg border border-border-strong bg-background px-3 py-2 text-sm text-foreground placeholder:text-subtle focus:border-accent focus:outline-none"
                              />
                            </div>

                            <div>
                              <label
                                htmlFor={`project-host-${project.id}`}
                                className="block text-xs font-medium text-slate-300"
                              >
                                Host
                              </label>
                              <input
                                id={`project-host-${project.id}`}
                                type="text"
                                value={project.host}
                                onChange={(event) =>
                                  updateProject(index, {
                                    host: event.target.value,
                                  })
                                }
                                placeholder="Vercel"
                                className="mt-1 w-full rounded-lg border border-border-strong bg-background px-3 py-2 text-sm text-foreground placeholder:text-subtle focus:border-accent focus:outline-none"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor={`project-url-${project.id}`}
                              className="block text-xs font-medium text-slate-300"
                            >
                              Live URL
                            </label>
                            <input
                              id={`project-url-${project.id}`}
                              type="url"
                              value={project.liveUrl}
                              onChange={(event) => {
                                const liveUrl = event.target.value;
                                updateProject(index, {
                                  liveUrl,
                                  displayUrl: toDisplayUrl(liveUrl),
                                });
                              }}
                              placeholder="https://my-app.vercel.app"
                              className="mt-1 w-full rounded-lg border border-border-strong bg-background px-3 py-2 font-mono text-xs text-foreground placeholder:text-subtle focus:border-accent focus:outline-none"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor={`project-display-url-${project.id}`}
                              className="block text-xs font-medium text-slate-300"
                            >
                              Display URL
                            </label>
                            <input
                              id={`project-display-url-${project.id}`}
                              type="text"
                              value={project.displayUrl}
                              onChange={(event) =>
                                updateProject(index, {
                                  displayUrl: event.target.value,
                                })
                              }
                              placeholder="my-app.vercel.app"
                              className="mt-1 w-full rounded-lg border border-border-strong bg-background px-3 py-2 font-mono text-xs text-foreground placeholder:text-subtle focus:border-accent focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor={`project-summary-${project.id}`}
                            className="block text-xs font-medium text-slate-300"
                          >
                            Summary
                          </label>
                          <textarea
                            id={`project-summary-${project.id}`}
                            rows={2}
                            value={project.summary}
                            onChange={(event) =>
                              updateProject(index, {
                                summary: event.target.value,
                              })
                            }
                            placeholder="What problem does this app solve?"
                            className="mt-1 w-full rounded-lg border border-border-strong bg-background px-3 py-2 text-sm text-foreground placeholder:text-subtle focus:border-accent focus:outline-none"
                          />
                        </div>

                        <div>
                          <div className="text-xs font-medium text-slate-300">
                            Tech stack tags
                          </div>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {project.stack.map((tech, tagIndex) => (
                              <span
                                key={`${tech}-${tagIndex}`}
                                className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface px-2 py-0.5 text-xs text-slate-200"
                              >
                                {tech}
                                <button
                                  type="button"
                                  onClick={() =>
                                    removeStackTag(index, tagIndex)
                                  }
                                  aria-label={`Remove ${tech}`}
                                  className="text-subtle hover:text-red-300"
                                >
                                  ×
                                </button>
                              </span>
                            ))}
                          </div>
                          <div className="mt-2 flex gap-2">
                            <input
                              type="text"
                              value={stackDrafts[project.id] ?? ""}
                              onChange={(event) =>
                                setStackDrafts((prev) => ({
                                  ...prev,
                                  [project.id]: event.target.value,
                                }))
                              }
                              onKeyDown={(event) => {
                                if (event.key === "Enter") {
                                  event.preventDefault();
                                  addStackTag(index, project.id);
                                }
                              }}
                              placeholder="Add stack tag (comma-separated allowed)"
                              className="min-w-0 flex-1 rounded-lg border border-border-strong bg-background px-3 py-1.5 text-xs text-foreground placeholder:text-subtle focus:border-accent focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => addStackTag(index, project.id)}
                              className="rounded-lg border border-border-strong bg-surface px-3 py-1.5 text-xs font-medium text-foreground hover:border-accent/60 hover:text-accent"
                            >
                              Add
                            </button>
                          </div>
                        </div>

                        <div>
                          <div className="text-xs font-medium text-slate-300">
                            Key highlights
                          </div>
                          <div className="mt-2 space-y-2">
                            {project.highlights.map((highlight, hIndex) => (
                              <div
                                key={hIndex}
                                className="flex items-center gap-2"
                              >
                                <input
                                  type="text"
                                  value={highlight}
                                  onChange={(event) =>
                                    updateHighlight(
                                      index,
                                      hIndex,
                                      event.target.value,
                                    )
                                  }
                                  className="min-w-0 flex-1 rounded-lg border border-border-strong bg-background px-3 py-1.5 text-xs text-foreground focus:border-accent focus:outline-none"
                                />
                                <button
                                  type="button"
                                  onClick={() => removeHighlight(index, hIndex)}
                                  aria-label="Remove highlight"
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
                              value={highlightDrafts[project.id] ?? ""}
                              onChange={(event) =>
                                setHighlightDrafts((prev) => ({
                                  ...prev,
                                  [project.id]: event.target.value,
                                }))
                              }
                              onKeyDown={(event) => {
                                if (event.key === "Enter") {
                                  event.preventDefault();
                                  addHighlight(index, project.id);
                                }
                              }}
                              placeholder="Add a key feature or outcome..."
                              className="min-w-0 flex-1 rounded-lg border border-border-strong bg-background px-3 py-1.5 text-xs text-foreground placeholder:text-subtle focus:border-accent focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => addHighlight(index, project.id)}
                              className="rounded-lg border border-border-strong bg-surface px-3 py-1.5 text-xs font-medium text-foreground hover:border-accent/60 hover:text-accent"
                            >
                              Add
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
