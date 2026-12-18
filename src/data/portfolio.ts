export interface NavLink {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  role: string;
  headline: string;
  summary: string;
  availability: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
}

export interface SkillPillar {
  id: string;
  title: string;
  summary: string;
  items: string[];
}

export interface LiveProject {
  id: string;
  title: string;
  category: string;
  summary: string;
  liveUrl: string;
  displayUrl: string;
  status: "Live";
  host: "Vercel" | "Railway";
  stack: string[];
  highlights: string[];
}

export interface AutomationStep {
  step: number;
  title: string;
  subtitle: string;
  detail: string;
}

export interface AutomationProject {
  id: string;
  title: string;
  badge: string;
  category: string;
  status: string;
  summary: string;
  trigger: string;
  stack: string[];
  flow: AutomationStep[];
}

export interface ContactLink {
  id: "github" | "email" | "linkedin";
  label: string;
  value: string;
  href: string;
  isPlaceholder: boolean;
  placeholderNote?: string;
}

export interface PortfolioData {
  profile: Profile;
  navLinks: NavLink[];
  skillPillars: SkillPillar[];
  liveProjects: LiveProject[];
  automationProject: AutomationProject;
  contacts: ContactLink[];
  totalProjects: number;
}

export const portfolioData: PortfolioData = {
  profile: {
    name: "Tem limheang",
    role: "Full-Stack & Automation Engineer",
    headline:
      "Building end-to-end business apps, analytics dashboards, and Python automation systems.",
    summary:
      "I design, develop, and host practical operational software—from B2B sales registers and commission portals to automated Telegram reporting pipelines.",
    availability: "Open for software development & automation projects",
    primaryCta: {
      label: "View Projects",
      href: "#projects",
    },
    secondaryCta: {
      label: "Contact",
      href: "#contact",
    },
  },
  navLinks: [
    { label: "Projects", href: "#projects" },
    { label: "Automation", href: "#automation" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],
  skillPillars: [
    {
      id: "software-dev",
      title: "Software Dev",
      summary:
        "Shipping fast, reliable web apps and operational tools from frontend UI to backend logic.",
      items: ["Next.js", "Node.js", "JavaScript", "HTML & CSS", "C / C++"],
    },
    {
      id: "python-automation",
      title: "Python Automation",
      summary:
        "Automating recurring reports, API data exports, spreadsheet transformations, and team alerts.",
      items: ["Python", "Telegram Bots", "API Exports", "Excel Pivots"],
    },
    {
      id: "system-design-data",
      title: "System Design & Data",
      summary:
        "Structuring scalable schemas, cloud backends, and clean data workflows across SQL and NoSQL.",
      items: ["PostgreSQL", "MySQL", "MongoDB", "Supabase", "System Design"],
    },
    {
      id: "hosting",
      title: "Hosting",
      summary:
        "Deploying and maintaining production web applications and analytics services in the cloud.",
      items: ["Vercel", "Railway", "Cloud Hosting", "CI / Deployments"],
    },
  ],
  liveProjects: [
    {
      id: "b2b-customer-register",
      title: "B2B Customer Register",
      category: "Sales Operations",
      summary:
        "Department-based sales register for logging B2B prospects with inline editing, CSV/Excel upload, and shared Google Sheets persistence.",
      liveUrl: "https://b2bcustomerregister.vercel.app",
      displayUrl: "b2bcustomerregister.vercel.app",
      status: "Live",
      host: "Vercel",
      stack: ["HTML/CSS", "JavaScript", "SheetJS", "Google Apps Script", "Vercel"],
      highlights: [
        "Department-scoped B2B prospect ledger",
        "CSV & Excel bulk import with validation",
        "One-click department & full CSV export",
      ],
    },
    {
      id: "contract-tool",
      title: "Contract Tool",
      category: "Business Operations",
      summary:
        "Web application for creating and managing operational contracts cleanly in the browser.",
      liveUrl: "https://contract-tool-rho.vercel.app/",
      displayUrl: "contract-tool-rho.vercel.app",
      status: "Live",
      host: "Vercel",
      stack: ["JavaScript", "HTML/CSS", "Web App", "Vercel"],
      highlights: [
        "Structured contract creation workflow",
        "Browser-based document management",
        "Hosted for instant team access on Vercel",
      ],
    },
    {
      id: "commission-lookup",
      title: "Commission Lookup",
      category: "Staff Portal",
      summary:
        "Mobile-friendly staff commission portal for searching payouts by ID, name, or unit with client-side Excel (SheetJS) dataset uploads.",
      liveUrl: "https://commission-staff-nov.vercel.app",
      displayUrl: "commission-staff-nov.vercel.app",
      status: "Live",
      host: "Vercel",
      stack: ["HTML/CSS", "Tailwind CSS", "JavaScript", "SheetJS", "Vercel"],
      highlights: [
        "Mobile-first search across staff & customer breakdowns",
        "Direct Excel (.xlsx/.xls) dataset upload via SheetJS",
        "Unit filtering, sorting, and KPI totals",
      ],
    },
    {
      id: "branch-data-dashboard",
      title: "Branch Data Dashboard",
      category: "Analytics",
      summary:
        "Fast multi-branch CSV and Excel analytics viewer powered by a Python build script that compiles 24 branch folders into a pre-built bundle.",
      liveUrl: "https://leading-data-web.vercel.app",
      displayUrl: "leading-data-web.vercel.app",
      status: "Live",
      host: "Vercel",
      stack: ["Python", "JavaScript", "HTML/CSS", "CSV/Excel Pipeline", "Vercel"],
      highlights: [
        "Python pipeline compiles 24 branch folders into one fast bundle",
        "Automatic CSV/XLSX deduplication & date parsing",
        "Instant client-side filtering locally and in production",
      ],
    },
    {
      id: "analyst-dashboard",
      title: "Analyst Dashboard",
      category: "Analytics",
      summary:
        "Production analytics dashboard deployed on Railway for tracking operational metrics and team reporting.",
      liveUrl: "https://analyst-dashboard-production-b20dfc7a.up.railway.app/",
      displayUrl: "analyst-dashboard-production-b20dfc7a.up.railway.app",
      status: "Live",
      host: "Railway",
      stack: ["Full-Stack Web", "Analytics", "Data Dashboard", "Railway"],
      highlights: [
        "Production-hosted operational analytics",
        "Centralized metrics view for analysts",
        "Continuous cloud deployment on Railway",
      ],
    },
  ],
  automationProject: {
    id: "telegram-auto-report-bot",
    title: "Telegram Auto-Report Bot",
    badge: "Automation Spotlight",
    category: "Python Automation",
    status: "Production Pipeline",
    summary:
      "Python Telegram bot that listens for report triggers, pulls live order exports via REST API, builds pending-bill Excel pivots by Zone and Post Office, and delivers formatted reports to each Telegram operations group.",
    trigger: "Triggered via Telegram group command (`push` / `/push`)",
    stack: ["Python", "python-telegram-bot", "pandas", "openpyxl", "REST API"],
    flow: [
      {
        step: 1,
        title: "Order API",
        subtitle: "Pull Export",
        detail:
          "Authenticates with the export-detail API and downloads multi-branch order status spreadsheets.",
      },
      {
        step: 2,
        title: "Python Pivot Builder",
        subtitle: "Filter & Pivot",
        detail:
          "Filters pending statuses, excludes test orders, and builds Zone → Post Office → Order ID Excel pivots with totals.",
      },
      {
        step: 3,
        title: "Telegram Groups",
        subtitle: "Auto-Deliver",
        detail:
          "Sends the generated Excel report directly back to each target Telegram group automatically.",
      },
    ],
  },
  contacts: [
    {
      id: "github",
      label: "GitHub",
      value: "github.com/gostavo1334",
      href: "https://github.com/gostavo1334",
      isPlaceholder: false,
    },
    {
      id: "email",
      label: "Email",
      value: "your.email@example.com",
      href: "mailto:your.email@example.com",
      isPlaceholder: true,
      placeholderNote: "Placeholder — update with your real email address",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "linkedin.com/in/your-profile",
      href: "https://linkedin.com/in/your-profile",
      isPlaceholder: true,
      placeholderNote: "Placeholder — update with your real LinkedIn profile URL",
    },
  ],
  totalProjects: 6,
};
