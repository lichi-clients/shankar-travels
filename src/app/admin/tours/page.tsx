import { requireAdminPage } from "@/lib/supabase/admin-auth";
import { AdminSetupNotice } from "@/components/admin/AdminSetupNotice";
import { AdminShell } from "@/components/admin/AdminShell";
import { ToursClient, type TourRow } from "@/components/admin/ToursClient";

export const dynamic = "force-dynamic";

export default async function AdminToursPage() {
  const session = await requireAdminPage();
  if (!session) return <AdminSetupNotice />;

  const { data } = await session.supabase
    .from("tours")
    .select("*")
    .order("sort_order", { ascending: true });

  return (
    <AdminShell userEmail={session.user.email}>
      <ToursClient initialTours={(data || []) as TourRow[]} />
    </AdminShell>
  );
}
