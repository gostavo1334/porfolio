import type { ContactLink } from "@/data/portfolio";

interface ContactFooterProps {
  name: string;
  role: string;
  contacts: ContactLink[];
}

function ContactIcon({ id }: { id: ContactLink["id"] }) {
  if (id === "github") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-4 w-4 fill-current text-foreground"
      >
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
      </svg>
    );
  }

  if (id === "email") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="h-4 w-4 text-foreground"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.5 5.5h13A1.5 1.5 0 0 1 18 7v6a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 2 13V7a1.5 1.5 0 0 1 1.5-1.5Z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m3 6.5 7 4.75L17 6.5"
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
      className="h-4 w-4 text-muted"
    >
      <rect x="3" y="3" width="14" height="14" rx="2.5" />
      <path strokeLinecap="round" d="M6.75 9v4.25M6.75 6.75h.01" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10 13.25V9m0 1.5c0-1 .8-1.75 1.85-1.75s1.65.75 1.65 1.75v2.75"
      />
    </svg>
  );
}

export function ContactFooter({ name, role, contacts }: ContactFooterProps) {
  return (
    <footer
      id="contact"
      className="mt-auto border-t border-border bg-surface/50"
    >
      <div className="mx-auto w-full max-w-5xl px-5 py-16 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Get in touch
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted sm:text-base">
            Need a business web app, analytics dashboard, or Python automation
            pipeline? Connect directly below.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {contacts.map((contact) => {
            if (contact.isPlaceholder) {
              return (
                <div
                  key={contact.id}
                  data-contact-placeholder="true"
                  className="flex flex-col justify-between rounded-xl border border-dashed border-border-strong bg-background/60 p-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-300">
                        <ContactIcon id={contact.id} />
                        {contact.label}
                      </span>
                      <span className="rounded bg-surface-elevated px-2 py-0.5 text-[11px] font-medium text-muted">
                        Placeholder
                      </span>
                    </div>
                    <p className="mt-3 truncate font-mono text-xs text-muted">
                      {contact.value}
                    </p>
                  </div>
                  {contact.placeholderNote && (
                    <p className="mt-3 text-[11px] leading-4 text-subtle">
                      {contact.placeholderNote}
                    </p>
                  )}
                </div>
              );
            }

            const isExternal = contact.href.startsWith("http");

            return (
              <a
                key={contact.id}
                href={contact.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                data-contact-link={contact.id}
                className="group flex flex-col justify-between rounded-xl border border-border-strong bg-surface p-4 transition-colors hover:border-accent/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                      <ContactIcon id={contact.id} />
                      {contact.label}
                    </span>
                    {isExternal ? (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="h-4 w-4 text-muted transition-colors group-hover:text-accent"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M11 4h5v5m0-5-7 7M8 5H5.75A1.75 1.75 0 0 0 4 6.75v7.5C4 15.216 4.784 16 5.75 16h7.5A1.75 1.75 0 0 0 15 14.25V12"
                        />
                      </svg>
                    ) : (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="h-4 w-4 text-muted transition-colors group-hover:text-accent"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4 10h12m0 0-4.5-4.5M16 10l-4.5 4.5"
                        />
                      </svg>
                    )}
                  </div>
                  <p className="mt-3 truncate font-mono text-xs text-accent">
                    {contact.value}
                  </p>
                </div>
                <p className="mt-3 text-[11px] leading-4 text-muted">
                  {contact.description ?? "Connect directly"}
                </p>
              </a>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            {name}, {role}
          </p>
          <p>Built with Next.js and Tailwind CSS &copy; 2026</p>
        </div>
      </div>
    </footer>
  );
}
