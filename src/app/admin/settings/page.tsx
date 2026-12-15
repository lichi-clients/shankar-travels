import { requireAdminPage } from "@/lib/supabase/admin-auth";
import { SITE_SETTINGS_SEED } from "@/data/seed";
import { AdminSetupNotice } from "@/components/admin/AdminSetupNotice";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  SettingsClient,
  type SettingsRow,
} from "@/components/admin/SettingsClient";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const session = await requireAdminPage();
  if (!session) return <AdminSetupNotice />;

  const { data } = await session.supabase
    .from("site_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  const fallback: SettingsRow = {
    business_name: SITE_SETTINGS_SEED.businessName,
    contact_person: SITE_SETTINGS_SEED.contactPerson,
    phone_display: SITE_SETTINGS_SEED.phoneDisplay,
    phone_href: SITE_SETTINGS_SEED.phoneHref,
    whatsapp_number: SITE_SETTINGS_SEED.whatsappNumber,
    address: SITE_SETTINGS_SEED.address,
    city_state: SITE_SETTINGS_SEED.cityState,
    map_url: SITE_SETTINGS_SEED.mapUrl,
    map_embed_url: SITE_SETTINGS_SEED.mapEmbedUrl,
    working_hours: SITE_SETTINGS_SEED.workingHours,
    hero_headline: SITE_SETTINGS_SEED.heroHeadline,
    hero_subheadline: SITE_SETTINGS_SEED.heroSubheadline,
    top_bar_text: SITE_SETTINGS_SEED.topBarText,
    social_facebook: SITE_SETTINGS_SEED.socialFacebook,
    social_instagram: SITE_SETTINGS_SEED.socialInstagram,
  };

  return (
    <AdminShell userEmail={session.user.email}>
      <SettingsClient initialSettings={(data as SettingsRow) || fallback} />
    </AdminShell>
  );
}
