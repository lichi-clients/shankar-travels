import { requireAdminPage } from "@/lib/supabase/admin-auth";
import { AdminSetupNotice } from "@/components/admin/AdminSetupNotice";
import { AdminShell } from "@/components/admin/AdminShell";
import { DriversClient, type DriverRow } from "@/components/admin/DriversClient";

export const dynamic = "force-dynamic";

export default async function AdminDriversPage() {
  const session = await requireAdminPage();
  if (!session) return <AdminSetupNotice />;

  const { data } = await session.supabase
    .from("drivers")
    .select("*")
    .order("name", { ascending: true });

  return (
    <AdminShell userEmail={session.user.email}>
      <DriversClient initialDrivers={(data || []) as DriverRow[]} />
    </AdminShell>
  );
}
