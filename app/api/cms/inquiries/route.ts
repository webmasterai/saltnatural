import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { canEditContent, getCurrentCmsUser } from "@/lib/cms/auth";
import { getInquiries, logActivity, saveInquiries } from "@/lib/cms/store";
import type { CmsInquiry } from "@/lib/cms/types";

export async function GET() {
  const user = await getCurrentCmsUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const inquiries = await getInquiries();
  return NextResponse.json({ inquiries });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<CmsInquiry>;
    if (!body.name?.trim() || !body.email?.trim() || !body.message?.trim()) {
      return NextResponse.json(
        { error: "Name, business email, and inquiry details are required." },
        { status: 400 }
      );
    }

    const existing = await getInquiries();
    const inquiry: CmsInquiry = {
      id: crypto.randomUUID(),
      name: body.name.trim(),
      email: body.email.trim(),
      company: (body.company || "").trim(),
      destination: (body.destination || "").trim(),
      product: (body.product || "").trim(),
      volume: (body.volume || "").trim(),
      message: body.message.trim(),
      status: "New",
      createdAt: new Date().toISOString(),
    };

    await saveInquiries([inquiry, ...existing]);
    return NextResponse.json({ ok: true, id: inquiry.id });
  } catch {
    return NextResponse.json({ error: "Failed to save inquiry." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const user = await getCurrentCmsUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!canEditContent(user.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id, status } = (await request.json()) as {
    id: string;
    status: CmsInquiry["status"];
  };
  const inquiries = await getInquiries();
  const updated = inquiries.map((inq) =>
    inq.id === id ? { ...inq, status } : inq
  );
  await saveInquiries(updated);
  await logActivity(user.name, `Marked inquiry as ${status}`, "Enquiries");
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  const user = await getCurrentCmsUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!canEditContent(user.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = (await request.json()) as { id: string };
  const inquiries = await getInquiries();
  await saveInquiries(inquiries.filter((inq) => inq.id !== id));
  await logActivity(user.name, "Deleted inquiry", "Enquiries");
  return NextResponse.json({ ok: true });
}
