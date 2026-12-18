import type { SkillPillar } from "@/data/portfolio";

interface SkillsSectionProps {
  pillars: SkillPillar[];
}

function PillarIcon({ id }: { id: string }) {
  switch (id) {
    case "software-dev":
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
            d="m6.5 6.5-3.5 3.5 3.5 3.5M13.5 6.5 17 10l-3.5 3.5M11.25 4.5l-2.5 11"
          />
        </svg>
      );
    case "python-automation":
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
            d="M4 5.5A1.5 1.5 0 0 1 5.5 4h9A1.5 1.5 0 0 1 16 5.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 4 14.5v-9Z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m7 8.5 2 1.5-2 1.5M10.5 12H13"
          />
        </svg>
      );
    case "system-design-data":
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
            d="M4 6.5C4 5.12 6.686 4 10 4s6 1.12 6 2.5S13.314 9 10 9 4 7.88 4 6.5Zm0 3.5c0 1.38 2.686 2.5 6 2.5s6-1.12 6-2.5M4 6.5v7C4 14.88 6.686 16 10 16s6-1.12 6-2.5v-7"
          />
        </svg>
      );
    case "hosting":
    default:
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
            d="M4.5 5.5h11A1.5 1.5 0 0 1 17 7v1.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 3 8.5V7a1.5 1.5 0 0 1 1.5-1.5Zm0 6h11A1.5 1.5 0 0 1 17 13v1.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 3 14.5V13a1.5 1.5 0 0 1 1.5-1.5Z"
          />
          <circle cx="6.25" cy="7.75" r="0.75" fill="currentColor" />
          <circle cx="6.25" cy="13.75" r="0.75" fill="currentColor" />
        </svg>
      );
  }
}

export function SkillsSection({ pillars }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="mx-auto w-full max-w-5xl px-5 py-16 sm:px-8 sm:py-20"
    >
      <div className="max-w-2xl">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Technical skills
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted sm:text-base">
          Four core areas covering application engineering, Python automation,
          database architecture, and cloud deployment.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {pillars.map((pillar) => (
          <div
            key={pillar.id}
            className="flex flex-col justify-between rounded-xl border border-border-strong/70 bg-surface p-5 sm:p-6"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-strong bg-background">
                  <PillarIcon id={pillar.id} />
                </span>
                <h3 className="text-base font-semibold text-foreground sm:text-lg">
                  {pillar.title}
                </h3>
              </div>

              <p className="mt-3 text-sm leading-6 text-muted">
                {pillar.summary}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
              {pillar.items.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-border-strong/80 bg-background px-2.5 py-1 text-xs font-medium text-slate-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
