import { requireAdminPage } from "@/lib/supabase/admin-auth";
import { AdminSetupNotice } from "@/components/admin/AdminSetupNotice";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  EnquiriesClient,
  type EnquiryRow,
} from "@/components/admin/EnquiriesClient";

export const dynamic = "force-dynamic";

export default async function AdminEnquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const [{ status }, session] = await Promise.all([
    searchParams,
    requireAdminPage(),
  ]);

  if (!session) {
    return <AdminSetupNotice />;
  }

  const { supabase, user } = session;
  const [enquiriesRes, vehiclesRes, driversRes] = await Promise.all([
    supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase
      .from("vehicles")
      .select("id, name")
      .order("sort_order", { ascending: true }),
    supabase
      .from("drivers")
      .select("id, name, phone, is_active")
      .eq("is_active", true)
      .order("name", { ascending: true }),
  ]);

  return (
    <AdminShell userEmail={user.email}>
      <EnquiriesClient
        initialEnquiries={(enquiriesRes.data || []) as EnquiryRow[]}
        vehicles={vehiclesRes.data || []}
        drivers={(driversRes.data || []).map((d) => ({
          id: d.id,
          name: d.name,
          extra: d.phone,
        }))}
        initialStatus={status}
      />
    </AdminShell>
  );
}
