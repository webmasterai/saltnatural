import crypto from "node:crypto";
import { cookies } from "next/headers";
import { getUsers, toSafeUser } from "./store";
import type { AdminRole, SafeCmsUser } from "./types";

const SESSION_COOKIE = "ns_cms_session";
const SESSION_MAX_AGE_SEC = 60 * 60 * 24 * 7; // 7 days

function getSecret(): string {
  return (
    process.env.CMS_SECRET ||
    "natural-salt-local-cms-secret-change-in-production"
  );
}

interface SessionPayload {
  userId: string;
  tokenVersion?: number;
  exp: number;
}

export function createSessionToken(userId: string, tokenVersion = 1): string {
  const payload: SessionPayload = {
    userId,
    tokenVersion,
    exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SEC,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string): SessionPayload | null {
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;
  const expectedSig = crypto
    .createHmac("sha256", getSecret())
    .update(encoded)
    .digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const payload = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as SessionPayload;
    if (!payload.userId || payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export async function getCurrentCmsUser(): Promise<SafeCmsUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const payload = verifySessionToken(token);
  if (!payload) return null;

  const users = await getUsers();
  const user = users.find((u) => u.id === payload.userId);
  if (!user) return null;
  if ((user.tokenVersion ?? 1) !== (payload.tokenVersion ?? 1)) {
    return null;
  }
  return toSafeUser(user);
}

export async function setSessionCookie(userId: string, tokenVersion = 1): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, createSessionToken(userId, tokenVersion), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE_SEC,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export function canEditContent(role: AdminRole): boolean {
  return role === "Owner" || role === "Editor";
}

export function canManageUsers(role: AdminRole): boolean {
  return role === "Owner";
}
