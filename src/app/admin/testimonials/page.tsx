import { requireAdminPage } from "@/lib/supabase/admin-auth";
import { AdminSetupNotice } from "@/components/admin/AdminSetupNotice";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  TestimonialsClient,
  type TestimonialRow,
} from "@/components/admin/TestimonialsClient";

export const dynamic = "force-dynamic";

export default async function AdminTestimonialsPage() {
  const session = await requireAdminPage();
  if (!session) return <AdminSetupNotice />;

  const { data } = await session.supabase
    .from("testimonials")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <AdminShell userEmail={session.user.email}>
      <TestimonialsClient
        initialTestimonials={(data || []) as TestimonialRow[]}
      />
    </AdminShell>
  );
}
