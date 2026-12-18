import type { Profile } from "@/data/portfolio";

interface HeroProps {
  profile: Profile;
  liveCount: number;
  skillPillarCount: number;
  totalProjects: number;
}

export function Hero({
  profile,
  liveCount,
  skillPillarCount,
  totalProjects,
}: HeroProps) {
  const highlights = [
    {
      value: `${liveCount} Live Apps`,
      detail: "Deployed on Vercel and Railway",
    },
    {
      value: "1 Automation Bot",
      detail: "Python and Telegram group reporting",
    },
    {
      value: `${skillPillarCount} Core Pillars`,
      detail: "Full-stack dev, data, and hosting",
    },
    {
      value: `${totalProjects} Shipped Systems`,
      detail: "Built for daily team operations",
    },
  ];

  return (
    <section
      id="top"
      className="hero-backdrop relative border-b border-border"
    >
      <div className="mx-auto w-full max-w-5xl px-5 pb-14 pt-16 sm:px-8 sm:pb-20 sm:pt-24">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-muted">
            <span
              className="h-2 w-2 rounded-full bg-live"
              aria-hidden="true"
            />
            <span>{profile.availability}</span>
          </div>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            {profile.name}
          </h1>

          <p className="mt-3 text-lg font-medium text-accent sm:text-xl">
            {profile.role}
          </p>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-200 sm:text-xl">
            {profile.headline}
          </p>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted sm:text-base">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={profile.primaryCta.href}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {profile.primaryCta.label}
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-4 w-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10 4v12m0 0-4.5-4.5M10 16l4.5-4.5"
                />
              </svg>
            </a>

            <a
              href={profile.secondaryCta.href}
              className="inline-flex items-center justify-center rounded-lg border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-muted hover:bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {profile.secondaryCta.label}
            </a>
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-4 border-t border-border/90 pt-8 sm:mt-16 sm:grid-cols-4 sm:gap-6">
          {highlights.map((item) => (
            <div key={item.value} className="space-y-1">
              <dt className="text-sm font-semibold text-foreground sm:text-base">
                {item.value}
              </dt>
              <dd className="text-xs leading-5 text-muted">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
