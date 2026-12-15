import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminApi } from "@/lib/supabase/admin-auth";

const serviceSchema = z.object({
  id: z.string().min(1).optional(),
  slug: z.string().trim().min(2).max(120),
  title: z.string().trim().min(2).max(140),
  short_description: z.string().trim().min(5).max(300),
  description: z.string().trim().min(5).max(1500),
  highlights: z.array(z.string()).default([]),
  ideal_vehicles: z.array(z.string()).default([]),
  icon_name: z.enum([
    "compass",
    "mountain",
    "route",
    "plane",
    "sparkles",
    "users",
  ]),
  image: z.string().trim().min(1),
  sort_order: z.number().int().default(0),
  is_published: z.boolean().default(true),
});

function revalidateServicePages() {
  revalidatePath("/", "layout");
  revalidatePath("/services");
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi();
  if ("errorResponse" in auth) return auth.errorResponse;

  const body = await req.json();
  const parsed = serviceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid service data" },
      { status: 400 }
    );
  }

  const s = parsed.data;
  const payload = {
    id: s.id || `srv-${Date.now()}`,
    slug: s.slug,
    title: s.title,
    short_description: s.short_description,
    description: s.description,
    highlights: s.highlights,
    ideal_vehicles: s.ideal_vehicles,
    icon_name: s.icon_name,
    image: s.image,
    sort_order: s.sort_order,
    is_published: s.is_published,
  };

  const { data, error } = await auth.session.supabase
    .from("services")
    .upsert(payload, { onConflict: "id" })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
  }

  revalidateServicePages();
  return NextResponse.json({ ok: true, service: data });
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAdminApi();
  if ("errorResponse" in auth) return auth.errorResponse;

  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ ok: false, error: "Missing id" }, { status: 400 });
  }

  const { error } = await auth.session.supabase
    .from("services")
    .delete()
    .eq("id", id);

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
  }

  revalidateServicePages();
  return NextResponse.json({ ok: true });
}
