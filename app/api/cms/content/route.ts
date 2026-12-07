import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { canEditContent, getCurrentCmsUser } from "@/lib/cms/auth";
import {
  getPagesConfig,
  getSiteConfig,
  logActivity,
  savePagesConfig,
  saveSiteConfig,
} from "@/lib/cms/store";
import type { PagesConfig, SiteConfig } from "@/lib/cms/types";

export async function GET() {
  const user = await getCurrentCmsUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const [site, pages] = await Promise.all([getSiteConfig(), getPagesConfig()]);
  return NextResponse.json({ site, pages });
}

export async function PUT(request: Request) {
  const user = await getCurrentCmsUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!canEditContent(user.role)) {
    return NextResponse.json({ error: "Forbidden: Viewer role is read-only." }, { status: 403 });
  }

  try {
    const body = (await request.json()) as {
      type: "site" | "pages";
      data: SiteConfig | PagesConfig;
      sectionLabel?: string;
    };

    if (body.type === "site") {
      await saveSiteConfig(body.data as SiteConfig);
    } else if (body.type === "pages") {
      await savePagesConfig(body.data as PagesConfig);
    } else {
      return NextResponse.json({ error: "Invalid payload type." }, { status: 400 });
    }

    await logActivity(
      user.name,
      `Updated ${body.sectionLabel || body.type} content`,
      body.sectionLabel || body.type
    );
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to save content." }, { status: 500 });
  }
}
