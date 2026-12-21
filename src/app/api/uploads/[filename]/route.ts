import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const LOCAL_UPLOADS_DIR = path.resolve(process.cwd(), "public", "uploads");
const SAFE_FILENAME_PATTERN = /^[a-zA-Z0-9._-]+\.(png|jpg|jpeg|webp)$/i;

const MIME_BY_EXT: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ filename: string }> },
) {
  const { filename } = await context.params;
  if (!filename || !SAFE_FILENAME_PATTERN.test(filename)) {
    return NextResponse.json({ error: "Invalid filename." }, { status: 400 });
  }

  const resolvedPath = path.resolve(LOCAL_UPLOADS_DIR, filename);
  if (!resolvedPath.startsWith(`${LOCAL_UPLOADS_DIR}${path.sep}`)) {
    return NextResponse.json({ error: "Invalid path." }, { status: 400 });
  }

  try {
    const data = await fs.readFile(resolvedPath);
    const ext = path.extname(filename).toLowerCase();
    const contentType = MIME_BY_EXT[ext] ?? "application/octet-stream";

    return new NextResponse(new Uint8Array(data), {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "ENOENT") {
      return NextResponse.json({ error: "Image not found." }, { status: 404 });
    }
    return NextResponse.json(
      { error: "Failed to read image." },
      { status: 500 },
    );
  }
}
