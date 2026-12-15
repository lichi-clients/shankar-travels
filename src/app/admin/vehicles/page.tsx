import { requireAdminPage } from "@/lib/supabase/admin-auth";
import { AdminSetupNotice } from "@/components/admin/AdminSetupNotice";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  VehiclesClient,
  type VehicleRow,
} from "@/components/admin/VehiclesClient";

export const dynamic = "force-dynamic";

export default async function AdminVehiclesPage() {
  const session = await requireAdminPage();
  if (!session) return <AdminSetupNotice />;

  const { data } = await session.supabase
    .from("vehicles")
    .select("*")
    .order("sort_order", { ascending: true });

  return (
    <AdminShell userEmail={session.user.email}>
      <VehiclesClient initialVehicles={(data || []) as VehicleRow[]} />
    </AdminShell>
  );
}
