import { NextResponse } from "next/server";
import { canManageUsers, getCurrentCmsUser, setSessionCookie } from "@/lib/cms/auth";
import {
  createCmsUser,
  getUsers,
  hashPassword,
  logActivity,
  saveUsers,
  toSafeUser,
  verifyPassword,
} from "@/lib/cms/store";
import type { AdminRole } from "@/lib/cms/types";

export async function GET() {
  const user = await getCurrentCmsUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const users = await getUsers();
  return NextResponse.json({ users: users.map(toSafeUser) });
}

export async function POST(request: Request) {
  const current = await getCurrentCmsUser();
  if (!current) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!canManageUsers(current.role)) {
    return NextResponse.json({ error: "Only Owners can add admin users." }, { status: 403 });
  }

  try {
    const body = (await request.json()) as {
      name: string;
      email: string;
      role: AdminRole;
      password: string;
    };
    if (!body.name?.trim() || !body.email?.trim() || !body.password || body.password.length < 6) {
      return NextResponse.json(
        { error: "Name, email, and password (min 6 chars) are required." },
        { status: 400 }
      );
    }
    const created = await createCmsUser(body);
    await logActivity(current.name, `Added ${created.role} user ${created.email}`, "Admin Users");
    return NextResponse.json({ user: created });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Could not create user." },
      { status: 400 }
    );
  }
}

export async function PATCH(request: Request) {
  const current = await getCurrentCmsUser();
  if (!current) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      id?: string;
      name?: string;
      role?: AdminRole;
      currentPassword?: string;
      newPassword?: string;
    };

    const users = await getUsers();
    const targetId = body.id || current.id;
    const isSelf = targetId === current.id;

    if (!isSelf && !canManageUsers(current.role)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const target = users.find((u) => u.id === targetId);
    if (!target) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    if (body.newPassword) {
      if (body.newPassword.length < 6) {
        return NextResponse.json(
          { error: "New password must be at least 6 characters." },
          { status: 400 }
        );
      }
      if (isSelf && body.currentPassword !== undefined) {
        if (!verifyPassword(body.currentPassword, target.passwordHash)) {
          return NextResponse.json(
            { error: "Current password is incorrect." },
            { status: 400 }
          );
        }
      }
      target.passwordHash = hashPassword(body.newPassword);
      target.tokenVersion = (target.tokenVersion ?? 1) + 1;
    }

    if (body.name?.trim()) {
      target.name = body.name.trim();
    }

    if (body.role && canManageUsers(current.role)) {
      target.role = body.role;
    }

    await saveUsers(users);
    if (isSelf && body.newPassword) {
      await setSessionCookie(target.id, target.tokenVersion ?? 1);
    }
    await logActivity(
      current.name,
      isSelf ? "Updated profile / password" : `Updated user ${target.email}`,
      "Users & Security"
    );
    return NextResponse.json({ user: toSafeUser(target) });
  } catch {
    return NextResponse.json({ error: "Failed to update user." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const current = await getCurrentCmsUser();
  if (!current) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!canManageUsers(current.role)) {
    return NextResponse.json({ error: "Only Owners can delete users." }, { status: 403 });
  }

  const { id } = (await request.json()) as { id: string };
  if (id === current.id) {
    return NextResponse.json({ error: "You cannot delete your own account." }, { status: 400 });
  }
  const users = await getUsers();
  await saveUsers(users.filter((u) => u.id !== id));
  await logActivity(current.name, "Removed admin user", "Admin Users");
  return NextResponse.json({ ok: true });
}
