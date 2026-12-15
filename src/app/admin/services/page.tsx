import { requireAdminPage } from "@/lib/supabase/admin-auth";
import { AdminSetupNotice } from "@/components/admin/AdminSetupNotice";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  ServicesClient,
  type ServiceRow,
} from "@/components/admin/ServicesClient";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  const session = await requireAdminPage();
  if (!session) return <AdminSetupNotice />;

  const { data } = await session.supabase
    .from("services")
    .select("*")
    .order("sort_order", { ascending: true });

  return (
    <AdminShell userEmail={session.user.email}>
      <ServicesClient initialServices={(data || []) as ServiceRow[]} />
    </AdminShell>
  );
}
