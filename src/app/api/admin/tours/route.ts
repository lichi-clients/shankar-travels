import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminApi } from "@/lib/supabase/admin-auth";

const tourSchema = z.object({
  id: z.string().min(1).optional(),
  slug: z.string().trim().min(2).max(140),
  title: z.string().trim().min(2).max(180),
  short_title: z.string().trim().min(2).max(100),
  destination: z.enum(["Vizag Local", "Araku Valley"]),
  duration_label: z.string().trim().min(1),
  vehicle_name: z.string().trim().min(1),
  vehicle_slug: z.string().trim().min(1),
  seats_label: z.string().trim().min(1),
  base_price_inr: z.number().int().min(0),
  price_tiers: z
    .array(
      z.object({
        label: z.string().min(1),
        hoursKm: z.string().min(1),
        priceInr: z.number().int().min(0),
      })
    )
    .min(1),
  stops: z.array(z.string()).default([]),
  inclusions: z.array(z.string()).default([]),
  exclusions: z.array(z.string()).default([]),
  note: z.string().nullable().optional(),
  hero_image: z.string().trim().min(1),
  sort_order: z.number().int().default(0),
  is_published: z.boolean().default(true),
});

function revalidateTourPages() {
  revalidatePath("/", "layout");
  revalidatePath("/tours");
  revalidatePath("/book");
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi();
  if ("errorResponse" in auth) return auth.errorResponse;

  const body = await req.json();
  const parsed = tourSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid tour data" },
      { status: 400 }
    );
  }

  const t = parsed.data;
  const payload = {
    id: t.id || `tour-${Date.now()}`,
    slug: t.slug,
    title: t.title,
    short_title: t.short_title,
    destination: t.destination,
    duration_label: t.duration_label,
    vehicle_name: t.vehicle_name,
    vehicle_slug: t.vehicle_slug,
    seats_label: t.seats_label,
    base_price_inr: t.base_price_inr,
    price_tiers: t.price_tiers,
    stops: t.stops,
    inclusions: t.inclusions,
    exclusions: t.exclusions,
    note: t.note || null,
    hero_image: t.hero_image,
    sort_order: t.sort_order,
    is_published: t.is_published,
  };

  const { data, error } = await auth.session.supabase
    .from("tours")
    .upsert(payload, { onConflict: "id" })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
  }

  revalidateTourPages();
  return NextResponse.json({ ok: true, tour: data });
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAdminApi();
  if ("errorResponse" in auth) return auth.errorResponse;

  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ ok: false, error: "Missing id" }, { status: 400 });
  }

  const { error } = await auth.session.supabase
    .from("tours")
    .delete()
    .eq("id", id);

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
  }

  revalidateTourPages();
  return NextResponse.json({ ok: true });
}
