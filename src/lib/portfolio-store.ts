import fs from "node:fs/promises";
import path from "node:path";
import {
  portfolioData as defaultSeedData,
  type EducationItem,
  type LiveProject,
  type PortfolioData,
  type SkillPillar,
  type WorkExperience,
} from "@/data/portfolio";

export type StorageMode = "supabase" | "local";

const LOCAL_DATA_DIR = path.join(process.cwd(), "data");
const LOCAL_DATA_FILE = path.join(LOCAL_DATA_DIR, "portfolio.json");
const SUPABASE_TABLE = "portfolio_content";
const SUPABASE_ROW_ID = "main";

export function getStorageMode(): StorageMode {
  return process.env.SUPABASE_URL?.trim() &&
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
    ? "supabase"
    : "local";
}

function getSupabaseConfig() {
  const url = process.env.SUPABASE_URL?.trim().replace(/\/+$/, "");
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceRoleKey) {
    throw new Error("Supabase environment variables are not configured.");
  }
  return { url, serviceRoleKey };
}

function cloneSeed(): PortfolioData {
  return JSON.parse(JSON.stringify(defaultSeedData)) as PortfolioData;
}

function slugify(value: string, fallbackPrefix: string): string {
  const slug = value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || `${fallbackPrefix}-${Date.now()}`;
}

function toDisplayUrl(rawUrl: string): string {
  return rawUrl.replace(/^https?:\/\//i, "").replace(/\/+$/, "");
}

function isSafeHttpOrRelativeUrl(value: string): boolean {
  if (value.startsWith("/")) {
    return !value.startsWith("//");
  }
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function normalizeStringArray(
  value: unknown,
  fieldName: string,
): { ok: true; value: string[] } | { ok: false; error: string } {
  if (!Array.isArray(value)) {
    return { ok: false, error: `${fieldName} must be an array of strings.` };
  }
  const items = value
    .map((entry) => (typeof entry === "string" ? entry.trim() : ""))
    .filter(Boolean);
  return { ok: true, value: items };
}

function normalizeLiveProjects(
  value: unknown,
): { ok: true; value: LiveProject[] } | { ok: false; error: string } {
  if (!Array.isArray(value)) {
    return { ok: false, error: "liveProjects must be an array." };
  }

  const projects: LiveProject[] = [];
  const usedIds = new Set<string>();

  for (let i = 0; i < value.length; i += 1) {
    const raw = value[i];
    if (!raw || typeof raw !== "object") {
      return { ok: false, error: `liveProjects[${i}] must be an object.` };
    }
    const item = raw as Record<string, unknown>;
    const title = typeof item.title === "string" ? item.title.trim() : "";
    const category =
      typeof item.category === "string" ? item.category.trim() : "";
    const summary =
      typeof item.summary === "string" ? item.summary.trim() : "";
    const liveUrl =
      typeof item.liveUrl === "string" ? item.liveUrl.trim() : "";
    const host =
      typeof item.host === "string" && item.host.trim()
        ? item.host.trim()
        : "Vercel";

    if (!title) {
      return { ok: false, error: `Project #${i + 1} is missing a title.` };
    }
    if (!summary) {
      return {
        ok: false,
        error: `Project "${title}" is missing a summary.`,
      };
    }
    if (!liveUrl || !isSafeHttpOrRelativeUrl(liveUrl)) {
      return {
        ok: false,
        error: `Project "${title}" must have a valid http(s) live URL.`,
      };
    }

    const displayUrl =
      typeof item.displayUrl === "string" && item.displayUrl.trim()
        ? item.displayUrl.trim()
        : toDisplayUrl(liveUrl);

    const imageUrlRaw =
      typeof item.imageUrl === "string" ? item.imageUrl.trim() : "";
    if (imageUrlRaw && !isSafeHttpOrRelativeUrl(imageUrlRaw)) {
      return {
        ok: false,
        error: `Project "${title}" has an invalid imageUrl.`,
      };
    }

    const stackResult = normalizeStringArray(
      item.stack ?? [],
      `liveProjects[${i}].stack`,
    );
    if (!stackResult.ok) return stackResult;

    const highlightsResult = normalizeStringArray(
      item.highlights ?? [],
      `liveProjects[${i}].highlights`,
    );
    if (!highlightsResult.ok) return highlightsResult;

    let id =
      typeof item.id === "string" && item.id.trim()
        ? slugify(item.id, "project")
        : slugify(title, "project");
    while (usedIds.has(id)) {
      id = `${id}-${i + 1}`;
    }
    usedIds.add(id);

    const normalized: LiveProject = {
      id,
      title,
      category: category || "Web App",
      summary,
      liveUrl,
      displayUrl,
      status: "Live",
      host,
      stack: stackResult.value,
      highlights: highlightsResult.value,
    };
    if (imageUrlRaw) {
      normalized.imageUrl = imageUrlRaw;
    }
    projects.push(normalized);
  }

  return { ok: true, value: projects };
}

function normalizeSkillPillars(
  value: unknown,
): { ok: true; value: SkillPillar[] } | { ok: false; error: string } {
  if (!Array.isArray(value)) {
    return { ok: false, error: "skillPillars must be an array." };
  }

  const pillars: SkillPillar[] = [];
  const usedIds = new Set<string>();

  for (let i = 0; i < value.length; i += 1) {
    const raw = value[i];
    if (!raw || typeof raw !== "object") {
      return { ok: false, error: `skillPillars[${i}] must be an object.` };
    }
    const item = raw as Record<string, unknown>;
    const title = typeof item.title === "string" ? item.title.trim() : "";
    const summary =
      typeof item.summary === "string" ? item.summary.trim() : "";

    if (!title) {
      return {
        ok: false,
        error: `Skill pillar #${i + 1} is missing a title.`,
      };
    }

    const itemsResult = normalizeStringArray(
      item.items ?? [],
      `skillPillars[${i}].items`,
    );
    if (!itemsResult.ok) return itemsResult;

    let id =
      typeof item.id === "string" && item.id.trim()
        ? slugify(item.id, "pillar")
        : slugify(title, "pillar");
    while (usedIds.has(id)) {
      id = `${id}-${i + 1}`;
    }
    usedIds.add(id);

    pillars.push({
      id,
      title,
      summary,
      items: itemsResult.value,
    });
  }

  return { ok: true, value: pillars };
}

function normalizeWorkExperience(
  value: unknown,
): { ok: true; value: WorkExperience[] } | { ok: false; error: string } {
  if (!Array.isArray(value)) {
    return { ok: false, error: "workExperience must be an array." };
  }

  const roles: WorkExperience[] = [];
  const usedIds = new Set<string>();

  for (let i = 0; i < value.length; i += 1) {
    const raw = value[i];
    if (!raw || typeof raw !== "object") {
      return { ok: false, error: `workExperience[${i}] must be an object.` };
    }
    const item = raw as Record<string, unknown>;
    const company =
      typeof item.company === "string" ? item.company.trim() : "";
    const role = typeof item.role === "string" ? item.role.trim() : "";
    const period = typeof item.period === "string" ? item.period.trim() : "";

    if (!company || !role) {
      return {
        ok: false,
        error: `Work experience #${i + 1} requires both company and role.`,
      };
    }

    const highlightsResult = normalizeStringArray(
      item.highlights ?? [],
      `workExperience[${i}].highlights`,
    );
    if (!highlightsResult.ok) return highlightsResult;

    let id =
      typeof item.id === "string" && item.id.trim()
        ? slugify(item.id, "role")
        : slugify(`${company}-${role}`, "role");
    while (usedIds.has(id)) {
      id = `${id}-${i + 1}`;
    }
    usedIds.add(id);

    roles.push({
      id,
      company,
      role,
      period,
      isCurrent: Boolean(item.isCurrent),
      highlights: highlightsResult.value,
    });
  }

  return { ok: true, value: roles };
}

function normalizeEducation(
  value: unknown,
): { ok: true; value: EducationItem[] } | { ok: false; error: string } {
  if (!Array.isArray(value)) {
    return { ok: false, error: "education must be an array." };
  }

  const items: EducationItem[] = [];
  const usedIds = new Set<string>();

  for (let i = 0; i < value.length; i += 1) {
    const raw = value[i];
    if (!raw || typeof raw !== "object") {
      return { ok: false, error: `education[${i}] must be an object.` };
    }
    const item = raw as Record<string, unknown>;
    const degree = typeof item.degree === "string" ? item.degree.trim() : "";
    const institution =
      typeof item.institution === "string" ? item.institution.trim() : "";
    const period = typeof item.period === "string" ? item.period.trim() : "";
    const detail = typeof item.detail === "string" ? item.detail.trim() : "";

    if (!degree || !institution) {
      return {
        ok: false,
        error: `Education #${i + 1} requires both degree and institution.`,
      };
    }

    let id =
      typeof item.id === "string" && item.id.trim()
        ? slugify(item.id, "edu")
        : slugify(`${institution}-${degree}`, "edu");
    while (usedIds.has(id)) {
      id = `${id}-${i + 1}`;
    }
    usedIds.add(id);

    items.push({
      id,
      degree,
      institution,
      period,
      detail,
      isCurrent: Boolean(item.isCurrent),
    });
  }

  return { ok: true, value: items };
}

export function validatePortfolioUpdate(
  payload: unknown,
  base: PortfolioData,
): { ok: true; data: PortfolioData } | { ok: false; error: string } {
  if (!payload || typeof payload !== "object") {
    return { ok: false, error: "Request body must be a JSON object." };
  }

  const raw = payload as Record<string, unknown>;
  const source =
    raw.data && typeof raw.data === "object"
      ? (raw.data as Record<string, unknown>)
      : raw;

  const liveProjectsRes =
    source.liveProjects !== undefined
      ? normalizeLiveProjects(source.liveProjects)
      : { ok: true as const, value: base.liveProjects };
  if (!liveProjectsRes.ok) return liveProjectsRes;

  const skillPillarsRes =
    source.skillPillars !== undefined
      ? normalizeSkillPillars(source.skillPillars)
      : { ok: true as const, value: base.skillPillars };
  if (!skillPillarsRes.ok) return skillPillarsRes;

  const workExperienceRes =
    source.workExperience !== undefined
      ? normalizeWorkExperience(source.workExperience)
      : { ok: true as const, value: base.workExperience };
  if (!workExperienceRes.ok) return workExperienceRes;

  const educationRes =
    source.education !== undefined
      ? normalizeEducation(source.education)
      : { ok: true as const, value: base.education };
  if (!educationRes.ok) return educationRes;

  const certificationsRes =
    source.certifications !== undefined
      ? normalizeStringArray(source.certifications, "certifications")
      : { ok: true as const, value: base.certifications };
  if (!certificationsRes.ok) return certificationsRes;

  const languagesRes =
    source.languages !== undefined
      ? normalizeStringArray(source.languages, "languages")
      : { ok: true as const, value: base.languages };
  if (!languagesRes.ok) return languagesRes;

  const nextData: PortfolioData = {
    ...base,
    liveProjects: liveProjectsRes.value,
    skillPillars: skillPillarsRes.value,
    workExperience: workExperienceRes.value,
    education: educationRes.value,
    certifications: certificationsRes.value,
    languages: languagesRes.value,
    totalProjects: liveProjectsRes.value.length + 1,
  };

  return { ok: true, data: nextData };
}

function mergeWithSeed(stored: unknown): PortfolioData {
  const seed = cloneSeed();
  if (!stored || typeof stored !== "object") {
    return seed;
  }
  const validated = validatePortfolioUpdate(stored, seed);
  return validated.ok ? validated.data : seed;
}

async function readLocalPortfolio(): Promise<PortfolioData> {
  try {
    const raw = await fs.readFile(LOCAL_DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    return mergeWithSeed(parsed);
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "ENOENT") {
      return cloneSeed();
    }
    throw err;
  }
}

async function writeLocalPortfolio(data: PortfolioData): Promise<void> {
  await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });
  const tempFile = `${LOCAL_DATA_FILE}.${Date.now()}.tmp`;
  await fs.writeFile(tempFile, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  await fs.rename(tempFile, LOCAL_DATA_FILE);
}

async function readSupabasePortfolio(): Promise<PortfolioData> {
  const { url, serviceRoleKey } = getSupabaseConfig();
  const endpoint = `${url}/rest/v1/${SUPABASE_TABLE}?id=eq.${encodeURIComponent(
    SUPABASE_ROW_ID,
  )}&select=content`;

  const response = await fetch(endpoint, {
    method: "GET",
    headers: {
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
      Accept: "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(
      `Supabase read failed (${response.status}): ${body.slice(0, 200)}`,
    );
  }

  const rows = (await response.json()) as Array<{ content?: unknown }>;
  if (!Array.isArray(rows) || rows.length === 0 || !rows[0]?.content) {
    return cloneSeed();
  }

  return mergeWithSeed(rows[0].content);
}

async function writeSupabasePortfolio(data: PortfolioData): Promise<void> {
  const { url, serviceRoleKey } = getSupabaseConfig();
  const endpoint = `${url}/rest/v1/${SUPABASE_TABLE}?on_conflict=id`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates,return=minimal",
    },
    body: JSON.stringify({
      id: SUPABASE_ROW_ID,
      content: data,
      updated_at: new Date().toISOString(),
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(
      `Supabase write failed (${response.status}): ${body.slice(0, 200)}`,
    );
  }
}

export async function getPortfolioData(): Promise<PortfolioData> {
  if (getStorageMode() === "supabase") {
    return readSupabasePortfolio();
  }
  return readLocalPortfolio();
}

export async function savePortfolioData(
  data: PortfolioData,
): Promise<PortfolioData> {
  const normalized: PortfolioData = {
    ...data,
    totalProjects: data.liveProjects.length + 1,
  };

  if (getStorageMode() === "supabase") {
    await writeSupabasePortfolio(normalized);
  } else {
    await writeLocalPortfolio(normalized);
  }

  return normalized;
}
