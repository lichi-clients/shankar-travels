import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminApi } from "@/lib/supabase/admin-auth";

const gallerySchema = z.object({
  id: z.string().min(1).optional(),
  title: z.string().trim().min(2).max(160),
  src: z.string().trim().min(1),
  thumb: z.string().nullable().optional(),
  media_type: z.enum(["photo", "video"]).default("photo"),
  category: z.enum([
    "cars",
    "suv-muv",
    "luxury-premium",
    "tempo-traveller-vans",
    "buses",
  ]),
  view_type: z.enum(["exterior", "interior", "video"]).default("exterior"),
  orientation: z.enum(["landscape", "portrait", "square"]).default("landscape"),
  width: z.number().int().positive().default(1200),
  height: z.number().int().positive().default(800),
  focus: z.string().trim().max(30).default("50% 60%"),
  fit: z.enum(["cover", "contain-blur"]).default("cover"),
  poster: z.string().nullable().optional(),
  duration_sec: z.number().int().nullable().optional(),
  click_to_load: z.boolean().default(false),
  exclude_from_gallery: z.boolean().default(false),
  is_published: z.boolean().default(true),
  sort_order: z.number().int().default(0),
});

function revalidateGallery() {
  revalidatePath("/", "layout");
  revalidatePath("/gallery");
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi();
  if ("errorResponse" in auth) return auth.errorResponse;

  const body = await req.json();
  const parsed = gallerySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid gallery item" },
      { status: 400 }
    );
  }

  const g = parsed.data;
  const payload = {
    id: g.id || `gal-${Date.now()}`,
    title: g.title,
    src: g.src,
    thumb: g.thumb || g.src,
    media_type: g.media_type,
    category: g.category,
    view_type: g.media_type === "video" ? "video" : g.view_type,
    orientation: g.orientation,
    width: g.width,
    height: g.height,
    focus: g.focus,
    fit: g.fit,
    poster: g.poster || null,
    duration_sec: g.duration_sec || null,
    click_to_load: g.click_to_load,
    exclude_from_gallery: g.exclude_from_gallery,
    is_published: g.is_published,
    sort_order: g.sort_order,
  };

  const { data, error } = await auth.session.supabase
    .from("gallery_items")
    .upsert(payload, { onConflict: "id" })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
  }

  revalidateGallery();
  return NextResponse.json({ ok: true, item: data });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAdminApi();
  if ("errorResponse" in auth) return auth.errorResponse;

  const body = await req.json();
  if (!body.id) {
    return NextResponse.json({ ok: false, error: "Missing id" }, { status: 400 });
  }

  const updates: Record<string, unknown> = {};
  if (typeof body.title === "string") updates.title = body.title.trim();
  if (typeof body.category === "string") updates.category = body.category;
  if (typeof body.focus === "string") updates.focus = body.focus.trim();
  if (body.fit === "cover" || body.fit === "contain-blur") updates.fit = body.fit;
  if (typeof body.is_published === "boolean")
    updates.is_published = body.is_published;
  if (typeof body.exclude_from_gallery === "boolean")
    updates.exclude_from_gallery = body.exclude_from_gallery;

  const { data, error } = await auth.session.supabase
    .from("gallery_items")
    .update(updates)
    .eq("id", body.id)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
  }

  revalidateGallery();
  return NextResponse.json({ ok: true, item: data });
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAdminApi();
  if ("errorResponse" in auth) return auth.errorResponse;

  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ ok: false, error: "Missing id" }, { status: 400 });
  }

  const { error } = await auth.session.supabase
    .from("gallery_items")
    .delete()
    .eq("id", id);

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
  }

  revalidateGallery();
  return NextResponse.json({ ok: true });
}
