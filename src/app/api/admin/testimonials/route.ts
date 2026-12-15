import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminApi } from "@/lib/supabase/admin-auth";

const testimonialSchema = z.object({
  id: z.string().uuid().optional(),
  customer_name: z.string().trim().min(2, "Customer name is required").max(120),
  location: z.string().trim().max(120).nullable().optional(),
  trip_type: z.string().trim().max(120).nullable().optional(),
  rating: z.number().int().min(1).max(5).default(5),
  quote: z.string().trim().min(5, "Review quote is required").max(800),
  is_published: z.boolean().default(true),
});

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi();
  if ("errorResponse" in auth) return auth.errorResponse;

  const body = await req.json();
  const parsed = testimonialSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid testimonial" },
      { status: 400 }
    );
  }

  const t = parsed.data;
  const payload = {
    customer_name: t.customer_name,
    location: t.location || null,
    trip_type: t.trip_type || null,
    rating: t.rating,
    quote: t.quote,
    is_published: t.is_published,
  };

  const query = t.id
    ? auth.session.supabase
        .from("testimonials")
        .update(payload)
        .eq("id", t.id)
        .select("*")
        .single()
    : auth.session.supabase
        .from("testimonials")
        .insert(payload)
        .select("*")
        .single();

  const { data, error } = await query;
  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
  }

  revalidatePath("/");
  return NextResponse.json({ ok: true, testimonial: data });
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAdminApi();
  if ("errorResponse" in auth) return auth.errorResponse;

  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ ok: false, error: "Missing id" }, { status: 400 });
  }

  const { error } = await auth.session.supabase
    .from("testimonials")
    .delete()
    .eq("id", id);

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
  }

  revalidatePath("/");
  return NextResponse.json({ ok: true });
}
