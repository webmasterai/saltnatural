import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { canEditContent, getCurrentCmsUser } from "@/lib/cms/auth";
import { getProducts, logActivity, saveProducts } from "@/lib/cms/store";
import type { ProductItem } from "@/lib/data";

export async function GET() {
  const user = await getCurrentCmsUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const products = await getProducts();
  return NextResponse.json({ products });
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
      products: ProductItem[];
      actionLabel?: string;
    };
    if (!Array.isArray(body.products)) {
      return NextResponse.json({ error: "Invalid products array." }, { status: 400 });
    }
    await saveProducts(body.products);
    await logActivity(
      user.name,
      body.actionLabel || `Saved ${body.products.length} products`,
      "Products"
    );
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to save products." }, { status: 500 });
  }
}
