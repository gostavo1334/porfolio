import { NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  createAdminSessionToken,
  getSessionCookieOptions,
  isAdminConfigured,
  verifyAdminPassword,
} from "@/lib/admin-auth";
import { getStorageMode } from "@/lib/portfolio-store";

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      {
        error:
          "ADMIN_PASSWORD is not configured. Add ADMIN_PASSWORD to .env.local (see .env.example).",
      },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 },
    );
  }

  const password =
    body && typeof body === "object" && typeof (body as { password?: unknown }).password === "string"
      ? (body as { password: string }).password
      : "";

  if (!verifyAdminPassword(password)) {
    return NextResponse.json(
      { error: "Invalid password." },
      { status: 401 },
    );
  }

  const token = createAdminSessionToken();
  const response = NextResponse.json(
    { ok: true, storageMode: getStorageMode() },
    { headers: { "Cache-Control": "no-store" } },
  );
  response.cookies.set(
    ADMIN_SESSION_COOKIE,
    token,
    getSessionCookieOptions(request),
  );
  return response;
}
