import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { canEditContent, getCurrentCmsUser } from "@/lib/cms/auth";
import { listMediaFiles, logActivity } from "@/lib/cms/store";

const PUBLIC_IMAGES_DIR = path.join(process.cwd(), "public", "images");
const ALLOWED_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

function sanitizeFilename(original: string): string {
  const ext = path.extname(original).toLowerCase();
  const safeExt = ALLOWED_EXT.has(ext) ? ext : ".jpg";
  const base = path
    .basename(original, ext)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${base || "image"}-${Date.now()}${safeExt}`;
}

export async function GET() {
  const user = await getCurrentCmsUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const files = await listMediaFiles();
  return NextResponse.json({ files });
}

export async function POST(request: Request) {
  const user = await getCurrentCmsUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!canEditContent(user.role)) {
    return NextResponse.json({ error: "Forbidden: Viewer role is read-only." }, { status: 403 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No image file provided." }, { status: 400 });
    }
    const ext = path.extname(file.name).toLowerCase();
    if (!ALLOWED_EXT.has(ext)) {
      return NextResponse.json(
        { error: "Unsupported format. Upload JPG, PNG, WebP, or AVIF." },
        { status: 400 }
      );
    }

    await fs.mkdir(PUBLIC_IMAGES_DIR, { recursive: true });
    const filename = sanitizeFilename(file.name);
    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(path.join(PUBLIC_IMAGES_DIR, filename), buffer);

    await logActivity(user.name, `Uploaded media ${filename}`, "Media Library");
    return NextResponse.json({
      file: {
        name: filename,
        url: `/images/${filename}`,
        size: buffer.length,
        modifiedAt: new Date().toISOString(),
      },
    });
  } catch {
    return NextResponse.json({ error: "Upload failed." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const user = await getCurrentCmsUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!canEditContent(user.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const { name } = (await request.json()) as { name?: string };
    if (!name || name.includes("/") || name.includes("\\") || name.includes("..")) {
      return NextResponse.json({ error: "Invalid filename." }, { status: 400 });
    }
    await fs.unlink(path.join(PUBLIC_IMAGES_DIR, name));
    await logActivity(user.name, `Deleted media ${name}`, "Media Library");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Could not delete file." }, { status: 500 });
  }
}
