import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi } from "@/lib/supabase/admin-auth";

const driverSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(2, "Driver name is required").max(120),
  phone: z
    .string()
    .trim()
    .min(10, "Enter a valid phone number")
    .max(20),
  notes: z.string().max(400).nullable().optional(),
  is_active: z.boolean().default(true),
});

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi();
  if ("errorResponse" in auth) return auth.errorResponse;

  const body = await req.json();
  const parsed = driverSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid driver" },
      { status: 400 }
    );
  }

  const d = parsed.data;
  if (d.id) {
    const { data, error } = await auth.session.supabase
      .from("drivers")
      .update({
        name: d.name,
        phone: d.phone,
        notes: d.notes || null,
        is_active: d.is_active,
      })
      .eq("id", d.id)
      .select("*")
      .single();
    if (error) {
      return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
    }
    return NextResponse.json({ ok: true, driver: data });
  }

  const { data, error } = await auth.session.supabase
    .from("drivers")
    .insert({
      name: d.name,
      phone: d.phone,
      notes: d.notes || null,
      is_active: d.is_active,
    })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
  }
  return NextResponse.json({ ok: true, driver: data });
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAdminApi();
  if ("errorResponse" in auth) return auth.errorResponse;

  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ ok: false, error: "Missing id" }, { status: 400 });
  }

  const { error } = await auth.session.supabase
    .from("drivers")
    .delete()
    .eq("id", id);

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
