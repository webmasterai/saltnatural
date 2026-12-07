import { redirect } from "next/navigation";
import { getCurrentCmsUser } from "@/lib/cms/auth";
import {
  getActivities,
  getInquiries,
  getPagesConfig,
  getProducts,
  getSiteConfig,
  getUsers,
  listMediaFiles,
  toSafeUser,
} from "@/lib/cms/store";
import { CmsAdminShell } from "@/components/admin/CmsAdminShell";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const currentUser = await getCurrentCmsUser();
  if (!currentUser) {
    redirect("/admin/login");
  }

  const [site, pages, products, inquiries, media, users, activities] =
    await Promise.all([
      getSiteConfig(),
      getPagesConfig(),
      getProducts(),
      getInquiries(),
      listMediaFiles(),
      getUsers(),
      getActivities(),
    ]);

  return (
    <CmsAdminShell
      currentUser={currentUser}
      initialSite={site}
      initialPages={pages}
      initialProducts={products}
      initialInquiries={inquiries}
      initialMedia={media}
      initialUsers={users.map(toSafeUser)}
      initialActivities={activities}
    />
  );
}
