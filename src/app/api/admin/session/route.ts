import { NextResponse } from "next/server";
import { isAdminAuthenticated, isAdminConfigured } from "@/lib/admin-auth";
import { getStorageMode } from "@/lib/portfolio-store";

export const dynamic = "force-dynamic";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json(
    {
      authenticated,
      configured: isAdminConfigured(),
      storageMode: getStorageMode(),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
