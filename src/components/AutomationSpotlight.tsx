import { Fragment } from "react";
import type { AutomationProject } from "@/data/portfolio";

interface AutomationSpotlightProps {
  project: AutomationProject;
}

function StepIcon({ step }: { step: number }) {
  if (step === 1) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="h-4 w-4 text-accent-secondary"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 6.5C4 5.12 6.686 4 10 4s6 1.12 6 2.5S13.314 9 10 9 4 7.88 4 6.5Z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 6.5v7C4 14.88 6.686 16 10 16s6-1.12 6-2.5v-7"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 10c0 1.38 2.686 2.5 6 2.5s6-1.12 6-2.5"
        />
      </svg>
    );
  }

  if (step === 2) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="h-4 w-4 text-accent"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.5 5.5h13M3.5 10h13M3.5 14.5h13M7.5 5.5v9M12.5 5.5v9"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className="h-4 w-4 text-live"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17.25 3.75 2.75 9.5l5.25 2 2 5.25 7.25-13Z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m8 11.5 9.25-7.75"
      />
    </svg>
  );
}

export function AutomationSpotlight({ project }: AutomationSpotlightProps) {
  return (
    <section
      id="automation"
      className="border-y border-border bg-surface/40"
    >
      <div className="mx-auto w-full max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="rounded-2xl border border-border-strong bg-surface p-6 sm:p-8">
          <div className="flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-md bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent">
                  {project.badge}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-live"
                    aria-hidden="true"
                  />
                  {project.status}
                </span>
              </div>

              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {project.title}
              </h2>

              <p className="mt-2.5 text-sm leading-6 text-muted sm:text-base">
                {project.summary}
              </p>
            </div>

            <div className="w-fit shrink-0 rounded-lg border border-border-strong bg-background px-3.5 py-2.5">
              <div className="text-[11px] font-medium text-subtle">
                Group trigger
              </div>
              <div className="mt-1 font-mono text-xs text-slate-200">
                push <span className="text-subtle">/</span> /push
              </div>
            </div>
          </div>

          <div className="mt-7">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-foreground">
                End-to-end pipeline flow
              </h3>
              <span className="text-xs text-subtle">
                Automated 3-stage delivery
              </span>
            </div>

            <ol className="grid grid-cols-1 items-stretch gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:gap-2">
              {project.flow.map((stage, index) => (
                <Fragment key={stage.step}>
                  <li className="flex flex-col justify-between rounded-xl border border-border-strong/80 bg-background/90 p-4">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2">
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-surface-elevated font-mono text-xs font-semibold text-foreground">
                            {stage.step}
                          </span>
                          <span className="text-xs font-medium text-accent">
                            {stage.subtitle}
                          </span>
                        </span>
                        <StepIcon step={stage.step} />
                      </div>

                      <h4 className="mt-3 text-base font-semibold text-foreground">
                        {stage.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-5 text-muted sm:text-sm sm:leading-6">
                        {stage.detail}
                      </p>
                    </div>
                  </li>

                  {index < project.flow.length - 1 && (
                    <li
                      aria-hidden="true"
                      className="flex items-center justify-center py-0.5 text-subtle lg:px-1 lg:py-0"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="h-5 w-5 rotate-90 lg:rotate-0"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 12h14m0 0-5-5m5 5-5 5"
                        />
                      </svg>
                    </li>
                  )}
                </Fragment>
              ))}
            </ol>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border-strong bg-background px-2.5 py-1 font-mono text-xs text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
            <span className="text-xs text-muted">
              {project.trigger.replace(/`/g, "")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
