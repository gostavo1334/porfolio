import type { LiveProject } from "@/data/portfolio";
import { ProjectPreview } from "./ProjectPreview";

interface ProjectsSectionProps {
  projects: LiveProject[];
}

function ExternalLinkIcon() {
  return (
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
  );
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-5xl px-5 py-16 sm:px-8 sm:py-20"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Live web applications
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted sm:text-base">
            Production operational tools and analytics dashboards deployed on
            Vercel and Railway.
          </p>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border-strong bg-surface px-3 py-1 text-xs font-medium text-slate-300">
          <span className="h-1.5 w-1.5 rounded-full bg-live" aria-hidden="true" />
          {projects.length} apps live
        </span>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project, index) => {
          const isWide = projects.length % 2 === 1 && index === projects.length - 1;

          return (
            <article
              key={project.id}
              className={`group flex flex-col justify-between rounded-xl border border-border-strong/70 bg-surface p-5 transition-colors hover:border-slate-500 ${
                isWide ? "md:col-span-2 md:grid md:grid-cols-12 md:gap-6" : ""
              }`}
            >
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live application`}
                className={`block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  isWide ? "md:col-span-6 md:flex md:flex-col" : ""
                }`}
              >
                <ProjectPreview project={project} tall={isWide} />
              </a>

              <div
                className={`mt-5 flex flex-1 flex-col justify-between ${
                  isWide ? "md:col-span-6 md:mt-0" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-accent">
                      {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-live"
                        aria-hidden="true"
                      />
                      {project.status} on {project.host}
                    </span>
                  </div>

                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-foreground">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs leading-5 text-slate-300">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 space-y-3 border-t border-border pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-background px-2 py-0.5 text-[11px] font-medium text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <span className="min-w-0 truncate font-mono text-[11px] text-subtle">
                      {project.displayUrl}
                    </span>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-project-link="live"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-accent-soft px-3 py-1.5 text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      Open Live App
                      <ExternalLinkIcon />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
