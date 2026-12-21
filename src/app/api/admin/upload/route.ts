import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getStorageMode } from "@/lib/portfolio-store";

export const runtime = "nodejs";

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB
const SUPABASE_BUCKET = "project-images";
const LOCAL_UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

type AllowedMime = "image/png" | "image/jpeg" | "image/webp";

const ALLOWED_EXTENSIONS: Record<AllowedMime, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
};

function detectImageMime(buffer: Buffer): AllowedMime | null {
  if (
    buffer.length >= 8 &&
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return "image/png";
  }

  if (
    buffer.length >= 3 &&
    buffer[0] === 0xff &&
    buffer[1] === 0xd8 &&
    buffer[2] === 0xff
  ) {
    return "image/jpeg";
  }

  if (
    buffer.length >= 12 &&
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "image/webp";
  }

  return null;
}

async function uploadToSupabase(
  filename: string,
  buffer: Buffer,
  contentType: AllowedMime,
): Promise<string> {
  const baseUrl = process.env.SUPABASE_URL?.trim().replace(/\/+$/, "");
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!baseUrl || !serviceRoleKey) {
    throw new Error("Supabase environment variables are not configured.");
  }

  const uploadEndpoint = `${baseUrl}/storage/v1/object/${SUPABASE_BUCKET}/${encodeURIComponent(
    filename,
  )}`;

  const response = await fetch(uploadEndpoint, {
    method: "POST",
    headers: {
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
      "Content-Type": contentType,
      "x-upsert": "true",
    },
    body: new Uint8Array(buffer),
    cache: "no-store",
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(
      `Supabase Storage upload failed (${response.status}): ${body.slice(0, 200)}`,
    );
  }

  return `${baseUrl}/storage/v1/object/public/${SUPABASE_BUCKET}/${encodeURIComponent(
    filename,
  )}`;
}

async function saveLocalUpload(
  filename: string,
  buffer: Buffer,
): Promise<string> {
  await fs.mkdir(LOCAL_UPLOADS_DIR, { recursive: true });
  const destination = path.join(LOCAL_UPLOADS_DIR, filename);
  await fs.writeFile(destination, buffer);
  return `/api/uploads/${encodeURIComponent(filename)}`;
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Expected multipart/form-data with a file field." },
      { status: 400 },
    );
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: "Missing image file in form field 'file'." },
      { status: 400 },
    );
  }

  if (file.size === 0) {
    return NextResponse.json(
      { error: "Uploaded file is empty." },
      { status: 400 },
    );
  }

  if (file.size > MAX_FILE_BYTES) {
    return NextResponse.json(
      { error: "Image exceeds the 5 MB size limit." },
      { status: 413 },
    );
  }

  const declaredMime = file.type as AllowedMime;
  if (!(declaredMime in ALLOWED_EXTENSIONS)) {
    return NextResponse.json(
      { error: "Only PNG, JPEG, and WebP images are supported." },
      { status: 400 },
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const detectedMime = detectImageMime(buffer);
  if (!detectedMime || detectedMime !== declaredMime) {
    return NextResponse.json(
      { error: "File contents do not match a valid PNG, JPEG, or WebP image." },
      { status: 400 },
    );
  }

  const ext = ALLOWED_EXTENSIONS[detectedMime];
  const filename = `project-${Date.now()}-${crypto.randomBytes(6).toString("hex")}.${ext}`;

  try {
    const storageMode = getStorageMode();
    const url =
      storageMode === "supabase"
        ? await uploadToSupabase(filename, buffer, detectedMime)
        : await saveLocalUpload(filename, buffer);

    return NextResponse.json(
      { ok: true, url, filename, storageMode },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to save uploaded image.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
