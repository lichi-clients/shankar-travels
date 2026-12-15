import { requireAdminPage } from "@/lib/supabase/admin-auth";
import { AdminSetupNotice } from "@/components/admin/AdminSetupNotice";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  GalleryAdminClient,
  type GalleryRow,
} from "@/components/admin/GalleryAdminClient";

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  const session = await requireAdminPage();
  if (!session) return <AdminSetupNotice />;

  const { data } = await session.supabase
    .from("gallery_items")
    .select("*")
    .order("sort_order", { ascending: true });

  return (
    <AdminShell userEmail={session.user.email}>
      <GalleryAdminClient initialItems={(data || []) as GalleryRow[]} />
    </AdminShell>
  );
}
