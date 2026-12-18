import { portfolioData } from "@/data/portfolio";

export default function Home() {
  const { profile, liveProjects, automationProject, skillPillars } =
    portfolioData;

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-6 px-6 py-24">
      <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border-strong bg-surface px-3 py-1 text-xs font-medium text-accent">
        <span className="h-2 w-2 rounded-full bg-live" />
        {profile.role}
      </div>
      <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
        {profile.name}
      </h1>
      <p className="max-w-2xl text-lg text-muted">{profile.headline}</p>
      <p className="text-sm text-subtle">
        Scaffold ready: {liveProjects.length} live apps, 1 automation spotlight (
        {automationProject.title}), and {skillPillars.length} skill pillars
        loaded from <code className="font-mono text-foreground">src/data/portfolio.ts</code>.
      </p>
    </main>
  );
}
