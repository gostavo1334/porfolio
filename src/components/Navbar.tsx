import type { ContactLink, NavLink } from "@/data/portfolio";

interface NavbarProps {
  name: string;
  navLinks: NavLink[];
  githubContact?: ContactLink;
}

export function Navbar({ name, navLinks, githubContact }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-border/90 bg-background/85 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-1.5 focus:text-sm focus:font-medium focus:text-slate-950"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8">
        <a
          href="#top"
          aria-label={`${name} — home`}
          className="group inline-flex shrink-0 items-center gap-2.5 rounded-md py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border-strong bg-surface font-mono text-xs font-semibold text-accent transition-colors group-hover:border-accent/60">
            TL
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-foreground sm:inline">
            {name}
          </span>
        </a>

        <div className="flex min-w-0 items-center gap-1 sm:gap-2">
          <nav aria-label="Primary" className="flex items-center gap-0.5 sm:gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-md px-1.5 py-1.5 text-[11px] font-medium text-muted transition-colors hover:bg-surface hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-3 sm:text-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {githubContact && !githubContact.isPlaceholder && (
            <a
              href={githubContact.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="hidden items-center gap-1.5 rounded-md border border-border-strong bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent/60 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:inline-flex"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 fill-current"
              >
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
              </svg>
              GitHub
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
