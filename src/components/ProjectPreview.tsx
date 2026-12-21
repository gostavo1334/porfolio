import type { LiveProject } from "@/data/portfolio";

interface ProjectPreviewProps {
  project: LiveProject;
  tall?: boolean;
}

function PreviewCanvas({ project }: { project: LiveProject }) {
  switch (project.id) {
    case "b2b-customer-register":
      return (
        <div className="flex h-full flex-col justify-between gap-2.5 p-3.5 text-[11px]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="rounded bg-accent-soft px-2 py-0.5 font-medium text-accent">
                All Depts
              </span>
              <span className="rounded bg-surface-elevated px-2 py-0.5 text-muted">
                Sales A
              </span>
              <span className="hidden rounded bg-surface-elevated px-2 py-0.5 text-muted sm:inline">
                Enterprise
              </span>
            </div>
            <span className="rounded border border-border-strong px-2 py-0.5 font-mono text-[10px] text-slate-300">
              CSV / XLSX
            </span>
          </div>

          <div className="overflow-hidden rounded-md border border-border bg-background/80">
            <div className="grid grid-cols-12 border-b border-border px-2.5 py-1.5 text-[10px] font-medium text-subtle">
              <span className="col-span-5">Account</span>
              <span className="col-span-4">Department</span>
              <span className="col-span-3 text-right">Status</span>
            </div>
            {[
              { name: "Apex Logistics", dept: "B2B Sales", status: "Active" },
              { name: "Kroma Supply", dept: "Enterprise", status: "Verified" },
              { name: "Mekong Trade", dept: "Key Accts", status: "Logged" },
            ].map((row) => (
              <div
                key={row.name}
                className="grid grid-cols-12 items-center border-b border-border/60 px-2.5 py-1.5 last:border-b-0"
              >
                <span className="col-span-5 truncate font-medium text-slate-200">
                  {row.name}
                </span>
                <span className="col-span-4 truncate text-muted">
                  {row.dept}
                </span>
                <span className="col-span-3 text-right font-mono text-[10px] text-accent">
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case "contract-tool":
      return (
        <div className="flex h-full flex-col justify-between gap-2.5 p-3.5 text-[11px]">
          <div className="flex items-center justify-between border-b border-border pb-2">
            <div>
              <div className="font-medium text-slate-200">
                Service Agreement #204
              </div>
              <div className="text-[10px] text-subtle">
                Commercial Operations Template
              </div>
            </div>
            <span className="rounded bg-accent-soft px-2 py-0.5 font-mono text-[10px] text-accent">
              Ready
            </span>
          </div>

          <div className="space-y-1.5">
            {[
              { label: "Party & billing schedule", done: true },
              { label: "Service scope and SLA terms", done: true },
              { label: "Approval & export preview", done: true },
            ].map((clause) => (
              <div
                key={clause.label}
                className="flex items-center justify-between rounded-md border border-border bg-background/75 px-2.5 py-1.5"
              >
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-sm bg-accent-soft text-[9px] font-bold text-accent">
                    ✓
                  </span>
                  <span className="text-slate-200">{clause.label}</span>
                </div>
                <span className="font-mono text-[10px] text-subtle">Done</span>
              </div>
            ))}
          </div>
        </div>
      );

    case "commission-lookup":
      return (
        <div className="flex h-full flex-col justify-between gap-2.5 p-3.5 text-[11px]">
          <div className="flex items-center justify-between gap-2 rounded-md border border-border-strong bg-background/80 px-2.5 py-1.5">
            <span className="truncate font-mono text-[10px] text-muted">
              Search staff ID, name, or unit...
            </span>
            <span className="shrink-0 rounded bg-surface-elevated px-1.5 py-0.5 font-mono text-[9px] text-accent-secondary">
              SheetJS
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-md border border-border bg-background/75 p-2">
              <div className="text-[10px] text-subtle">Matched Payouts</div>
              <div className="mt-0.5 font-mono text-sm font-semibold text-foreground">
                $14,820
              </div>
            </div>
            <div className="rounded-md border border-border bg-background/75 p-2">
              <div className="text-[10px] text-subtle">Active Staff</div>
              <div className="mt-0.5 font-mono text-sm font-semibold text-accent">
                42 Units
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-md border border-border/80 bg-background/60 px-2.5 py-1.5 text-[10px]">
            <span className="text-slate-200">ID-1084 · Unit North</span>
            <span className="font-mono font-medium text-accent">$640.00</span>
          </div>
        </div>
      );

    case "branch-data-dashboard":
      return (
        <div className="flex h-full flex-col justify-between gap-2.5 p-3.5 text-[11px]">
          <div className="flex items-center justify-between">
            <span className="font-medium text-slate-200">
              24 Branch Folders Bundled
            </span>
            <span className="font-mono text-[10px] text-accent-secondary">
              Python Build
            </span>
          </div>

          <div className="flex flex-1 items-end gap-1.5 rounded-md border border-border bg-background/80 px-3 pb-2.5 pt-4">
            {[46, 68, 54, 86, 62, 92, 74, 58, 80, 70].map((height, index) => (
              <div
                key={index}
                className="flex flex-1 flex-col items-center gap-1"
              >
                <div
                  className="w-full rounded-t-sm bg-accent/80"
                  style={{ height: `${Math.round(height * 0.62)}px` }}
                />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[10px] text-muted">
            <span>Deduplicated CSV / XLSX</span>
            <span className="font-mono text-accent">Instant Filter</span>
          </div>
        </div>
      );

    case "analyst-dashboard":
      return (
        <div className="flex h-full flex-col justify-between gap-3 p-4 text-[11px]">
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Daily Volume", value: "2,480", tone: "text-foreground" },
              { label: "Completion", value: "98.4%", tone: "text-accent" },
              { label: "Regions", value: "12 Live", tone: "text-accent-secondary" },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-md border border-border bg-background/80 px-2.5 py-2"
              >
                <div className="text-[10px] text-subtle">{kpi.label}</div>
                <div className={`mt-0.5 font-mono text-sm font-semibold ${kpi.tone}`}>
                  {kpi.value}
                </div>
              </div>
            ))}
          </div>

          <div className="relative flex-1 overflow-hidden rounded-md border border-border bg-background/80 p-2.5">
            <div className="mb-1 flex items-center justify-between text-[10px] text-subtle">
              <span>Operational trend</span>
              <span className="font-mono text-accent">Railway Production</span>
            </div>
            <svg
              viewBox="0 0 320 82"
              className="h-20 w-full"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="analystArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 64 L36 56 L72 60 L108 42 L144 46 L180 30 L216 34 L252 18 L288 22 L320 12 L320 82 L0 82 Z"
                fill="url(#analystArea)"
              />
              <path
                d="M0 64 L36 56 L72 60 L108 42 L144 46 L180 30 L216 34 L252 18 L288 22 L320 12"
                fill="none"
                stroke="#10b981"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M0 72 L36 68 L72 64 L108 58 L144 52 L180 54 L216 44 L252 40 L288 34 L320 28"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      );

    default:
      return (
        <div className="flex h-full flex-col justify-between gap-2.5 p-3.5 text-[11px]">
          <div className="flex items-center justify-between gap-2 border-b border-border pb-2">
            <span className="truncate font-medium text-slate-200">
              {project.title}
            </span>
            <span className="shrink-0 rounded bg-accent-soft px-2 py-0.5 font-mono text-[10px] text-accent">
              {project.category}
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-center gap-2 rounded-md border border-border bg-background/80 p-3">
            <div className="line-clamp-2 text-[11px] leading-4 text-muted">
              {project.summary}
            </div>
            {project.stack.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-border-strong bg-surface px-1.5 py-0.5 font-mono text-[9px] text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      );
  }
}

export function ProjectPreview({ project, tall = false }: ProjectPreviewProps) {
  const hasImage = Boolean(project.imageUrl?.trim());

  return (
    <div
      aria-hidden={!hasImage}
      className={`flex flex-col overflow-hidden rounded-lg border border-border-strong/80 bg-[#080d1a] ${
        tall ? "h-full" : ""
      }`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-border bg-surface px-3 py-2">
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
        </div>

        <div className="min-w-0 flex-1 truncate rounded bg-background/90 px-2.5 py-0.5 text-center font-mono text-[10px] text-muted">
          {project.displayUrl}
        </div>

        <span className="inline-flex shrink-0 items-center gap-1.5 rounded bg-background/80 px-2 py-0.5 text-[10px] font-medium text-slate-300">
          <span className="h-1.5 w-1.5 rounded-full bg-live" />
          {project.host}
        </span>
      </div>

      <div
        className={`relative overflow-hidden ${
          tall ? "h-52 flex-1 sm:h-56 md:h-auto md:min-h-[248px]" : "h-44"
        }`}
      >
        {hasImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.imageUrl}
            alt={`${project.title} preview screenshot`}
            data-project-image="true"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <PreviewCanvas project={project} />
        )}
      </div>
    </div>
  );
}
