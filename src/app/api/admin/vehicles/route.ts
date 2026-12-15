import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminApi } from "@/lib/supabase/admin-auth";

const CATEGORY_LABELS: Record<string, string> = {
  cars: "Cars",
  "suv-muv": "SUV / MUV",
  "luxury-premium": "Luxury & Premium",
  "tempo-traveller-vans": "Tempo Traveller & Vans",
  buses: "Buses",
};

const vehicleSchema = z.object({
  id: z.string().min(1).optional(),
  slug: z.string().trim().min(2).max(120),
  name: z.string().trim().min(2).max(140),
  category: z.enum([
    "cars",
    "suv-muv",
    "luxury-premium",
    "tempo-traveller-vans",
    "buses",
  ]),
  seats: z.string().trim().nullable().optional(),
  ac: z.boolean().default(true),
  ideal_for: z.array(z.string()).default([]),
  features: z.array(z.string()).default([]),
  starting_price_label: z.string().trim().min(1).default("Call for fare"),
  price_on_request: z.boolean().default(true),
  description: z.string().trim().default(""),
  primary_image: z.string().trim().min(1),
  images: z
    .array(
      z.object({
        src: z.string(),
        alt: z.string(),
        view: z.enum(["exterior", "interior"]),
        focus: z.string().optional(),
        fit: z.enum(["cover", "contain-blur"]).optional(),
      })
    )
    .default([]),
  admin_note: z.string().nullable().optional(),
  sort_order: z.number().int().default(0),
  is_published: z.boolean().default(true),
});

function revalidateVehiclePages() {
  revalidatePath("/", "layout");
  revalidatePath("/fleet");
  revalidatePath("/book");
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi();
  if ("errorResponse" in auth) return auth.errorResponse;

  const body = await req.json();
  const parsed = vehicleSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid vehicle data" },
      { status: 400 }
    );
  }

  const v = parsed.data;
  const id = v.id || `veh-${Date.now()}`;
  const payload = {
    id,
    slug: v.slug,
    name: v.name,
    category: v.category,
    category_label: CATEGORY_LABELS[v.category],
    seats: v.seats || null,
    ac: v.ac,
    ideal_for: v.ideal_for,
    features: v.features,
    starting_price_label: v.price_on_request
      ? "Call for fare"
      : v.starting_price_label || "Call for fare",
    price_on_request: v.price_on_request,
    description: v.description,
    primary_image: v.primary_image,
    images: v.images,
    admin_note: v.admin_note || null,
    sort_order: v.sort_order,
    is_published: v.is_published,
  };

  const { data, error } = await auth.session.supabase
    .from("vehicles")
    .upsert(payload, { onConflict: "id" })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
  }

  revalidateVehiclePages();
  return NextResponse.json({ ok: true, vehicle: data });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAdminApi();
  if ("errorResponse" in auth) return auth.errorResponse;

  const body = await req.json();
  // Quick toggle or reorder batch
  if (Array.isArray(body.updates)) {
    for (const u of body.updates) {
      await auth.session.supabase
        .from("vehicles")
        .update({ sort_order: u.sort_order })
        .eq("id", u.id);
    }
    revalidateVehiclePages();
    return NextResponse.json({ ok: true });
  }

  if (body.id && typeof body.is_published === "boolean") {
    const { data, error } = await auth.session.supabase
      .from("vehicles")
      .update({ is_published: body.is_published })
      .eq("id", body.id)
      .select("*")
      .single();
    if (error) {
      return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
    }
    revalidateVehiclePages();
    return NextResponse.json({ ok: true, vehicle: data });
  }

  return NextResponse.json({ ok: false, error: "Invalid update" }, { status: 400 });
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAdminApi();
  if ("errorResponse" in auth) return auth.errorResponse;

  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ ok: false, error: "Missing id" }, { status: 400 });
  }

  const { error } = await auth.session.supabase
    .from("vehicles")
    .delete()
    .eq("id", id);

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
  }

  revalidateVehiclePages();
  return NextResponse.json({ ok: true });
}
