import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import type { ProductItem } from "@/lib/data";
import {
  DEFAULT_PAGES_CONFIG,
  DEFAULT_PRODUCTS,
  DEFAULT_SITE_CONFIG,
} from "./defaults";
import type {
  AdminRole,
  CmsActivity,
  CmsInquiry,
  CmsUser,
  PagesConfig,
  SafeCmsUser,
  SiteConfig,
} from "./types";

const DATA_DIR = process.env.CMS_DATA_DIR || path.join(process.cwd(), "data");
const PUBLIC_IMAGES_DIR = path.join(process.cwd(), "public", "images");

async function ensureDir(dir: string) {
  await fs.mkdir(dir, { recursive: true });
}

async function readOrSeedJson<T>(filename: string, fallback: T): Promise<T> {
  await ensureDir(DATA_DIR);
  const filePath = path.join(DATA_DIR, filename);
  try {
    const raw = await fs.readFile(filePath, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    await fs.writeFile(filePath, JSON.stringify(fallback, null, 2), "utf8");
    return fallback;
  }
}

async function writeJson<T>(filename: string, data: T): Promise<void> {
  await ensureDir(DATA_DIR);
  const filePath = path.join(DATA_DIR, filename);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, keyHex] = stored.split(":");
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const storedBuf = Buffer.from(keyHex, "hex");
  if (derived.length !== storedBuf.length) return false;
  return crypto.timingSafeEqual(derived, storedBuf);
}

export function toSafeUser(user: CmsUser): SafeCmsUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  };
}

export async function getSiteConfig(): Promise<SiteConfig> {
  return readOrSeedJson<SiteConfig>("site.json", DEFAULT_SITE_CONFIG);
}

export async function saveSiteConfig(config: SiteConfig): Promise<void> {
  await writeJson("site.json", config);
}

export async function getProducts(): Promise<ProductItem[]> {
  return readOrSeedJson<ProductItem[]>("products.json", DEFAULT_PRODUCTS);
}

export async function saveProducts(products: ProductItem[]): Promise<void> {
  await writeJson("products.json", products);
}

export async function getPagesConfig(): Promise<PagesConfig> {
  return readOrSeedJson<PagesConfig>("pages.json", DEFAULT_PAGES_CONFIG);
}

export async function savePagesConfig(pages: PagesConfig): Promise<void> {
  await writeJson("pages.json", pages);
}

export async function getInquiries(): Promise<CmsInquiry[]> {
  return readOrSeedJson<CmsInquiry[]>("inquiries.json", []);
}

export async function saveInquiries(inquiries: CmsInquiry[]): Promise<void> {
  await writeJson("inquiries.json", inquiries);
}

export async function getActivities(): Promise<CmsActivity[]> {
  return readOrSeedJson<CmsActivity[]>("activity.json", []);
}

export async function logActivity(
  actor: string,
  action: string,
  section: string
): Promise<void> {
  const list = await getActivities();
  const next: CmsActivity[] = [
    {
      id: crypto.randomUUID(),
      actor,
      action,
      section,
      timestamp: new Date().toISOString(),
    },
    ...list,
  ].slice(0, 40);
  await writeJson("activity.json", next);
}

export async function getUsers(): Promise<CmsUser[]> {
  await ensureDir(DATA_DIR);
  const filePath = path.join(DATA_DIR, "users.json");
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw) as CmsUser[];
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Seed below only if explicit bootstrap credentials are configured
  }

  const bootstrapEmail = process.env.CMS_ADMIN_EMAIL?.trim().toLowerCase();
  const bootstrapPassword = process.env.CMS_ADMIN_PASSWORD;
  if (!bootstrapEmail || !bootstrapPassword || bootstrapPassword.length < 8) {
    return [];
  }

  const seeded: CmsUser[] = [
    {
      id: crypto.randomUUID(),
      name: "CMS Administrator",
      email: bootstrapEmail,
      role: "Owner",
      passwordHash: hashPassword(bootstrapPassword),
      tokenVersion: 1,
      createdAt: new Date().toISOString(),
    },
  ];
  await writeJson("users.json", seeded);
  return seeded;
}

export async function saveUsers(users: CmsUser[]): Promise<void> {
  await writeJson("users.json", users);
}

export async function createCmsUser(input: {
  name: string;
  email: string;
  role: AdminRole;
  password: string;
}): Promise<SafeCmsUser> {
  const users = await getUsers();
  const normalizedEmail = input.email.trim().toLowerCase();
  if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
    throw new Error("A user with this email already exists.");
  }
  const newUser: CmsUser = {
    id: crypto.randomUUID(),
    name: input.name.trim(),
    email: normalizedEmail,
    role: input.role,
    passwordHash: hashPassword(input.password),
    createdAt: new Date().toISOString(),
  };
  await saveUsers([...users, newUser]);
  return toSafeUser(newUser);
}

export async function listMediaFiles(): Promise<
  { name: string; url: string; size: number; modifiedAt: string }[]
> {
  await ensureDir(PUBLIC_IMAGES_DIR);
  const entries = await fs.readdir(PUBLIC_IMAGES_DIR, { withFileTypes: true });
  const allowed = new Set([".jpg", ".jpeg", ".png", ".webp", ".jfif", ".avif"]);
  const files = await Promise.all(
    entries
      .filter((e) => e.isFile() && allowed.has(path.extname(e.name).toLowerCase()))
      .map(async (entry) => {
        const stat = await fs.stat(path.join(PUBLIC_IMAGES_DIR, entry.name));
        return {
          name: entry.name,
          url: `/images/${entry.name}`,
          size: stat.size,
          modifiedAt: stat.mtime.toISOString(),
        };
      })
  );
  return files.sort((a, b) => b.modifiedAt.localeCompare(a.modifiedAt));
}
