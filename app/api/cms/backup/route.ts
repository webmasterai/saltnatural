import { NextResponse } from "next/server";
import { getCurrentCmsUser } from "@/lib/cms/auth";
import {
  getInquiries,
  getPagesConfig,
  getProducts,
  getSiteConfig,
  logActivity,
} from "@/lib/cms/store";

export async function GET() {
  const user = await getCurrentCmsUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [site, pages, products, inquiries] = await Promise.all([
    getSiteConfig(),
    getPagesConfig(),
    getProducts(),
    getInquiries(),
  ]);

  await logActivity(user.name, "Exported JSON CMS backup", "Backup");

  const payload = {
    exportedAt: new Date().toISOString(),
    site,
    pages,
    products,
    inquiries,
  };

  return new NextResponse(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": `attachment; filename="natural-salt-cms-backup-${new Date()
        .toISOString()
        .slice(0, 10)}.json"`,
    },
  });
}
