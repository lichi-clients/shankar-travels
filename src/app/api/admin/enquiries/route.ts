import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi } from "@/lib/supabase/admin-auth";

const updateSchema = z.object({
  id: z.string().uuid(),
  status: z.enum([
    "New",
    "Contacted",
    "Quoted",
    "Confirmed",
    "Completed",
    "Cancelled",
  ]),
  quoted_fare_inr: z.number().int().min(0).nullable(),
  internal_notes: z.string().max(1000).nullable(),
  assigned_vehicle_id: z.string().nullable(),
  assigned_driver_id: z.string().uuid().nullable(),
});

export async function PATCH(req: NextRequest) {
  const auth = await requireAdminApi();
  if ("errorResponse" in auth) return auth.errorResponse;

  const body = await req.json();
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid payload" },
      { status: 400 }
    );
  }

  const { id, ...fields } = parsed.data;
  const { data, error } = await auth.session.supabase
    .from("enquiries")
    .update(fields)
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
  }
  return NextResponse.json({ ok: true, enquiry: data });
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAdminApi();
  if ("errorResponse" in auth) return auth.errorResponse;

  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ ok: false, error: "Missing id" }, { status: 400 });
  }

  const { error } = await auth.session.supabase
    .from("enquiries")
    .delete()
    .eq("id", id);

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
