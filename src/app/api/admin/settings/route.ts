import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminApi } from "@/lib/supabase/admin-auth";

const settingsSchema = z.object({
  business_name: z.string().trim().min(2).max(120),
  contact_person: z.string().trim().min(2).max(100),
  phone_display: z.string().trim().min(8).max(30),
  phone_href: z.string().trim().min(8).max(40),
  whatsapp_number: z.string().trim().min(10).max(20),
  address: z.string().trim().min(5).max(300),
  city_state: z.string().trim().min(3).max(150),
  map_url: z.string().trim().url("Enter a valid Google Maps link"),
  map_embed_url: z.string().trim().url("Enter a valid Google Maps embed URL"),
  working_hours: z.string().max(150).nullable().optional(),
  hero_headline: z.string().trim().min(5).max(200),
  hero_subheadline: z.string().trim().min(5).max(400),
  top_bar_text: z.string().trim().min(3).max(200),
  social_facebook: z.string().max(300).nullable().optional(),
  social_instagram: z.string().max(300).nullable().optional(),
});

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi();
  if ("errorResponse" in auth) return auth.errorResponse;

  const body = await req.json();
  const parsed = settingsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid settings" },
      { status: 400 }
    );
  }

  const s = parsed.data;
  const { data, error } = await auth.session.supabase
    .from("site_settings")
    .upsert(
      {
        id: 1,
        business_name: s.business_name,
        contact_person: s.contact_person,
        phone_display: s.phone_display,
        phone_href: s.phone_href,
        whatsapp_number: s.whatsapp_number.replace(/\D/g, ""),
        address: s.address,
        city_state: s.city_state,
        map_url: s.map_url,
        map_embed_url: s.map_embed_url,
        working_hours: s.working_hours || null,
        hero_headline: s.hero_headline,
        hero_subheadline: s.hero_subheadline,
        top_bar_text: s.top_bar_text,
        social_facebook: s.social_facebook || null,
        social_instagram: s.social_instagram || null,
      },
      { onConflict: "id" }
    )
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
  }

  revalidatePath("/", "layout");
  revalidatePath("/about");
  revalidatePath("/book");
  revalidatePath("/privacy");
  revalidatePath("/terms");

  return NextResponse.json({ ok: true, settings: data });
}
