import type { EducationItem, WorkExperience } from "@/data/portfolio";

interface ExperienceSectionProps {
  workExperience: WorkExperience[];
  education: EducationItem[];
  certifications: string[];
  languages: string[];
}

export function ExperienceSection({
  workExperience,
  education,
  certifications,
  languages,
}: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto w-full max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Experience &amp; education
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted sm:text-base">
              Hands-on business IT, database administration, full-stack web
              development, and computer science training.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border-strong bg-surface px-3 py-1 text-xs font-medium text-slate-300">
            {workExperience.length} roles, {education.length} degrees
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-strong bg-surface">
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
                    d="M7 6V4.75A1.25 1.25 0 0 1 8.25 3.5h3.5A1.25 1.25 0 0 1 13 4.75V6m-9.5 1.5h13A1.5 1.5 0 0 1 18 9v6.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 2 15.5V9a1.5 1.5 0 0 1 1.5-1.5Z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.5 11.5h15"
                  />
                </svg>
              </span>
              <h3 className="text-base font-semibold text-foreground sm:text-lg">
                Work experience
              </h3>
            </div>

            <ol className="relative space-y-5 border-l border-border-strong pl-5 sm:pl-6">
              {workExperience.map((item) => (
                <li key={item.id} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[25px] top-6 h-2.5 w-2.5 rounded-full border-2 border-background sm:-left-[29px] ${
                      item.isCurrent
                        ? "bg-live ring-4 ring-live/15"
                        : "bg-slate-500"
                    }`}
                  />

                  <article className="rounded-xl border border-border-strong/70 bg-surface p-5">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h4 className="text-base font-semibold text-foreground">
                          {item.role}
                        </h4>
                        <p className="mt-0.5 text-sm font-medium text-accent">
                          {item.company}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {item.isCurrent && (
                          <span className="inline-flex items-center gap-1.5 rounded-md bg-accent-soft px-2 py-0.5 text-[11px] font-semibold text-accent">
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-live"
                              aria-hidden="true"
                            />
                            Current
                          </span>
                        )}
                        <span className="rounded-md border border-border-strong bg-background px-2.5 py-0.5 font-mono text-[11px] text-muted">
                          {item.period}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2 text-xs leading-5 text-slate-300 sm:text-sm sm:leading-6">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-6 lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
            <div>
              <div className="mb-5 flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-strong bg-surface">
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
                      d="M10 3.5 2.5 7.5 10 11.5l7.5-4L10 3.5Z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 9.25v4.25c0 1.4 2.24 2.5 5 2.5s5-1.1 5-2.5V9.25"
                    />
                  </svg>
                </span>
                <h3 className="text-base font-semibold text-foreground sm:text-lg">
                  Education
                </h3>
              </div>

              <div className="space-y-4">
                {education.map((edu) => (
                  <article
                    key={edu.id}
                    className="rounded-xl border border-border-strong/70 bg-surface p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-md border border-border-strong bg-background px-2.5 py-0.5 font-mono text-[11px] text-muted">
                        {edu.period}
                      </span>
                      {edu.isCurrent && (
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-accent-soft px-2 py-0.5 text-[11px] font-semibold text-accent">
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-live"
                            aria-hidden="true"
                          />
                          In progress
                        </span>
                      )}
                    </div>

                    <h4 className="mt-3 text-base font-semibold text-foreground">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 text-sm text-slate-300">
                      {edu.institution}
                    </p>
                    <p className="mt-2 text-xs text-muted">{edu.detail}</p>
                  </article>
                ))}
              </div>
            </div>

            {certifications.length > 0 && (
              <div className="rounded-xl border border-border-strong/70 bg-surface p-5">
                <h3 className="text-sm font-semibold text-foreground">
                  Certifications &amp; awards
                </h3>
                <ul className="mt-3 space-y-2 text-xs leading-5 text-slate-300 sm:text-sm">
                  {certifications.map((cert) => (
                    <li key={cert} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded bg-accent-soft text-[10px] font-semibold text-accent"
                      >
                        ✓
                      </span>
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {languages.length > 0 && (
              <div className="rounded-xl border border-border-strong/70 bg-surface p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-semibold text-foreground">
                    Languages
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {languages.map((lang) => (
                      <span
                        key={lang}
                        className="rounded-md border border-border-strong bg-background px-2.5 py-1 text-xs font-medium text-slate-200"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
