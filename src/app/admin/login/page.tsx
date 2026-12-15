import { redirect } from "next/navigation";
import { getAdminSessionState } from "@/lib/supabase/admin-auth";
import { AdminSetupNotice } from "@/components/admin/AdminSetupNotice";
import { AdminLoginClient } from "@/components/admin/AdminLoginClient";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const [{ error }, session] = await Promise.all([
    searchParams,
    getAdminSessionState(),
  ]);

  if (session.status === "unconfigured") {
    return <AdminSetupNotice />;
  }

  if (session.status === "ok") {
    redirect("/admin");
  }

  return (
    <AdminLoginClient
      unauthorizedEmail={
        session.status === "unauthorized" ? session.email : null
      }
      errorParam={error}
    />
  );
}
