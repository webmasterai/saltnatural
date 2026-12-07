"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Download,
  ExternalLink,
  FileText,
  Home,
  Image as ImageIcon,
  LayoutDashboard,
  Link2,
  LogOut,
  Mail,
  Menu,
  Package,
  PanelBottom,
  Search,
  Shield,
  Users,
  X,
} from "lucide-react";
import type {
  CmsActivity,
  CmsInquiry,
  PagesConfig,
  SafeCmsUser,
  SiteConfig,
} from "@/lib/cms/types";
import type { ProductItem } from "@/lib/data";
import type { MediaFile } from "./CmsFields";
import { HomepageEditor } from "./HomepageEditor";
import { PagesEditor } from "./PagesEditor";
import { ProductsEditor } from "./ProductsEditor";
import { NavigationFooterEditor } from "./NavigationFooterEditor";
import {
  EnquiriesPanel,
  MediaLibraryPanel,
  ProfileSecurityPanel,
  UsersRolesPanel,
} from "./MediaAndInboxPanels";

type SectionId =
  | "dashboard"
  | "enquiries"
  | "homepage"
  | "pages"
  | "products"
  | "media"
  | "navigation"
  | "footer"
  | "seo"
  | "users"
  | "profile";

interface CmsAdminShellProps {
  currentUser: SafeCmsUser;
  initialSite: SiteConfig;
  initialPages: PagesConfig;
  initialProducts: ProductItem[];
  initialInquiries: CmsInquiry[];
  initialMedia: MediaFile[];
  initialUsers: SafeCmsUser[];
  initialActivities: CmsActivity[];
}

export function CmsAdminShell({
  currentUser,
  initialSite,
  initialPages,
  initialProducts,
  initialInquiries,
  initialMedia,
  initialUsers,
  initialActivities,
}: CmsAdminShellProps) {
  const router = useRouter();
  const [user, setUser] = useState<SafeCmsUser>(currentUser);
  const [site, setSite] = useState<SiteConfig>(initialSite);
  const [pages, setPages] = useState<PagesConfig>(initialPages);
  const [products, setProducts] = useState<ProductItem[]>(initialProducts);
  const [inquiries, setInquiries] = useState<CmsInquiry[]>(initialInquiries);
  const [media, setMedia] = useState<MediaFile[]>(initialMedia);
  const [users, setUsers] = useState<SafeCmsUser[]>(initialUsers);
  const [activities, setActivities] = useState<CmsActivity[]>(initialActivities);

  const [section, setSection] = useState<SectionId>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState("");

  const canEdit = user.role === "Owner" || user.role === "Editor";
  const newInquiriesCount = inquiries.filter((i) => i.status === "New").length;

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 3500);
  };

  const pushActivity = (action: string, sec: string) => {
    setActivities((prev) => [
      {
        id: String(Date.now()),
        actor: user.name,
        action,
        section: sec,
        timestamp: new Date().toISOString(),
      },
      ...prev,
    ]);
  };

  const saveSite = async (nextSite: SiteConfig, label: string) => {
    const res = await fetch("/api/cms/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "site", data: nextSite, sectionLabel: label }),
    });
    if (!res.ok) {
      showToast("Error saving changes");
      return;
    }
    setSite(nextSite);
    pushActivity(`Updated ${label}`, label);
    showToast(`${label} saved and live on website`);
  };

  const savePages = async (nextPages: PagesConfig, label: string) => {
    const res = await fetch("/api/cms/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "pages", data: nextPages, sectionLabel: label }),
    });
    if (!res.ok) {
      showToast("Error saving page content");
      return;
    }
    setPages(nextPages);
    pushActivity(`Updated ${label}`, label);
    showToast(`${label} saved and live on website`);
  };

  const saveProductsList = async (nextProducts: ProductItem[], label: string) => {
    const res = await fetch("/api/cms/products", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ products: nextProducts, actionLabel: label }),
    });
    if (!res.ok) {
      showToast("Error saving products");
      return;
    }
    setProducts(nextProducts);
    pushActivity(label, "Products");
    showToast("Products saved and live on website");
  };

  const handleLogout = async () => {
    await fetch("/api/cms/auth", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  };

  const NAV_GROUPS: { id: SectionId; label: string; icon: typeof LayoutDashboard; badge?: number }[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "enquiries", label: "Enquiries", icon: Mail, badge: newInquiriesCount },
    { id: "homepage", label: "Homepage", icon: Home },
    { id: "pages", label: "Pages", icon: FileText },
    { id: "products", label: "Products", icon: Package },
    { id: "media", label: "Media Library", icon: ImageIcon },
    { id: "navigation", label: "Navigation & Header", icon: Link2 },
    { id: "footer", label: "Footer & WhatsApp", icon: PanelBottom },
    { id: "seo", label: "SEO & Metadata", icon: Search },
    { id: "users", label: "Admin Users / Roles", icon: Users },
    { id: "profile", label: "My Profile & Security", icon: Shield },
  ];

  return (
    <div className="flex min-h-screen bg-[#EDEDED] text-neutral-900">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Near-Black Sidebar Matching Website Theme */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-[#141414] text-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
          <div className="flex items-center gap-2.5">
            <div className="bg-white px-2.5 py-1.5">
              <Image
                src={site.header.logo}
                alt="Natural Salt"
                width={105}
                height={61}
                className="h-7 w-auto object-contain"
              />
            </div>
            <span className="bg-white/15 px-2 py-0.5 text-[11px] font-bold tracking-wider uppercase">
              CMS
            </span>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="p-1 text-white/80 hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {NAV_GROUPS.map((item) => {
            const Icon = item.icon;
            const isActive = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSection(item.id);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#EF5B3F] font-semibold text-white"
                    : "text-neutral-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`px-2 py-0.5 text-[11px] font-bold ${
                      isActive
                        ? "bg-[#EF5B3F] text-white"
                        : "bg-white/20 text-white"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-3">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 px-3.5 py-2.5 text-sm font-medium text-amber-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top White Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 bg-white px-4 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="border border-neutral-200 p-2 text-neutral-700 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-base font-bold text-neutral-900 sm:text-lg">
                Content Management
              </h1>
              <p className="text-xs text-neutral-500">
                Manage website content without code
              </p>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-700 hover:text-[#EF5B3F]"
            >
              <span>View Website</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <div className="flex items-center gap-2.5 border-l border-neutral-200 pl-5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EF5B3F] text-xs font-bold text-white">
                {user.name.slice(0, 1).toUpperCase()}
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-bold text-neutral-900">{user.name}</p>
                <p className="text-[11px] text-neutral-500">{user.role}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Toast Notification */}
        {toast && (
          <div
            role="status"
            className="fixed right-5 bottom-5 z-50 border border-[#EF5B3F] bg-[#EF5B3F] px-5 py-3 text-xs font-semibold text-white shadow-lg"
          >
            {toast}
          </div>
        )}

        {/* Active Panel Content */}
        <main className="flex-1 p-4 sm:p-8">
          {!canEdit && section !== "dashboard" && section !== "profile" && (
            <div className="mb-4 border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs font-medium text-amber-800">
              You are signed in as <strong>Viewer</strong> (read-only). Ask an Owner to grant Editor access to save changes.
            </div>
          )}

          {section === "dashboard" && (
            <div className="space-y-6">
              {/* 8 KPI Cards */}
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {[
                  { label: "PAGES", value: 6 },
                  { label: "PRODUCTS", value: products.length },
                  { label: "HERO SLIDES", value: site.homepage.heroSlides.length },
                  { label: "MEDIA FILES", value: media.length },
                  { label: "NEW INQUIRIES", value: newInquiriesCount },
                  { label: "TOTAL INQUIRIES", value: inquiries.length },
                  { label: "ADMIN USERS", value: users.length },
                  { label: "RECENT UPDATES", value: activities.length },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="border border-neutral-200 bg-white p-5"
                  >
                    <p className="text-[11px] font-bold tracking-wider text-neutral-500 uppercase">
                      {stat.label}
                    </p>
                    <p className="mt-2 text-2xl font-bold text-neutral-900">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Recent Enquiries & Recent Content Updates */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="border border-neutral-200 bg-white p-6">
                  <div className="mb-4 flex items-center justify-between border-b border-neutral-100 pb-3">
                    <h2 className="text-sm font-bold text-neutral-900">
                      Recent enquiries
                    </h2>
                    <button
                      type="button"
                      onClick={() => setSection("enquiries")}
                      className="text-xs font-semibold text-[#EF5B3F] hover:underline"
                    >
                      View all
                    </button>
                  </div>
                  {inquiries.length === 0 ? (
                    <p className="py-6 text-center text-xs text-neutral-500">
                      No enquiries received yet.
                    </p>
                  ) : (
                    <ul className="divide-y divide-neutral-100">
                      {inquiries.slice(0, 5).map((inq) => (
                        <li
                          key={inq.id}
                          className="flex items-center justify-between py-2.5 text-xs"
                        >
                          <div>
                            <p className="font-semibold text-neutral-900">
                              {inq.name}
                            </p>
                            <p className="text-neutral-500">
                              {inq.product || inq.email}
                            </p>
                          </div>
                          <span className="bg-neutral-100 px-2 py-0.5 font-semibold text-neutral-700">
                            {inq.status}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="border border-neutral-200 bg-white p-6">
                  <div className="mb-4 flex items-center justify-between border-b border-neutral-100 pb-3">
                    <h2 className="text-sm font-bold text-neutral-900">
                      Recent content updates
                    </h2>
                    <button
                      type="button"
                      onClick={() => setSection("pages")}
                      className="text-xs font-semibold text-[#EF5B3F] hover:underline"
                    >
                      View pages
                    </button>
                  </div>
                  {activities.length === 0 ? (
                    <p className="py-6 text-center text-xs text-neutral-500">
                      No content activity recorded yet.
                    </p>
                  ) : (
                    <ul className="divide-y divide-neutral-100">
                      {activities.slice(0, 5).map((act) => (
                        <li
                          key={act.id}
                          className="flex items-center justify-between py-2.5 text-xs"
                        >
                          <div>
                            <p className="font-semibold text-neutral-900">
                              {act.action}
                            </p>
                            <p className="text-neutral-500">by {act.actor}</p>
                          </div>
                          <span className="text-neutral-400">
                            {new Date(act.timestamp).toLocaleDateString()}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="border border-neutral-200 bg-white p-6">
                <p className="mb-4 text-[11px] font-bold tracking-wider text-neutral-500 uppercase">
                  Quick Actions
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setSection("products")}
                    className="bg-[#EF5B3F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#B5653A]"
                  >
                    + Manage Products
                  </button>
                  <button
                    type="button"
                    onClick={() => setSection("homepage")}
                    className="border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-neutral-800 hover:bg-neutral-50"
                  >
                    Edit Homepage
                  </button>
                  <button
                    type="button"
                    onClick={() => setSection("pages")}
                    className="border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-neutral-800 hover:bg-neutral-50"
                  >
                    Edit Pages
                  </button>
                  <button
                    type="button"
                    onClick={() => setSection("media")}
                    className="border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-neutral-800 hover:bg-neutral-50"
                  >
                    Manage Media
                  </button>
                  <Link
                    href="/"
                    target="_blank"
                    className="inline-flex items-center gap-1.5 border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-neutral-800 hover:bg-neutral-50"
                  >
                    <span>View Website</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href="/api/cms/backup"
                    className="inline-flex items-center gap-1.5 border border-[#EF5B3F] bg-white px-4 py-2 text-xs font-semibold text-[#EF5B3F] hover:bg-[#EF5B3F] hover:text-white"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download Backup (JSON)</span>
                  </a>
                </div>
              </div>
            </div>
          )}

          {section === "enquiries" && (
            <EnquiriesPanel
              inquiries={inquiries}
              canEdit={canEdit}
              onInquiriesChange={setInquiries}
              onToast={showToast}
            />
          )}

          {section === "homepage" && (
            <HomepageEditor
              site={site}
              products={products}
              media={media}
              canEdit={canEdit}
              onSave={saveSite}
              onOpenProductsTab={() => setSection("products")}
            />
          )}

          {section === "pages" && (
            <PagesEditor
              pages={pages}
              media={media}
              canEdit={canEdit}
              onSave={savePages}
            />
          )}

          {section === "products" && (
            <ProductsEditor
              products={products}
              media={media}
              canEdit={canEdit}
              onSave={saveProductsList}
            />
          )}

          {section === "media" && (
            <MediaLibraryPanel
              media={media}
              canEdit={canEdit}
              onMediaChange={setMedia}
              onToast={showToast}
            />
          )}

          {(section === "navigation" ||
            section === "footer" ||
            section === "seo") && (
            <NavigationFooterEditor
              mode={section}
              site={site}
              media={media}
              canEdit={canEdit}
              onSave={saveSite}
            />
          )}

          {section === "users" && (
            <UsersRolesPanel
              currentUser={user}
              users={users}
              onUsersChange={setUsers}
              onToast={showToast}
            />
          )}

          {section === "profile" && (
            <ProfileSecurityPanel
              currentUser={user}
              onUserUpdated={(updated) => {
                setUser(updated);
                setUsers((prev) =>
                  prev.map((u) => (u.id === updated.id ? updated : u))
                );
              }}
              onToast={showToast}
            />
          )}
        </main>
      </div>
    </div>
  );
}
