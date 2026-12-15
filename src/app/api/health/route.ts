import { NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createAnonServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const configured = isSupabaseConfigured();
  if (!configured) {
    return NextResponse.json({
      ok: true,
      mode: "seed-fallback",
      supabaseConfigured: false,
      supabaseConnected: false,
      message:
        "Running on local seed data. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local to connect Supabase.",
    });
  }

  const supabase = createAnonServerClient();
  if (!supabase) {
    return NextResponse.json({
      ok: true,
      mode: "seed-fallback",
      supabaseConfigured: false,
      supabaseConnected: false,
    });
  }

  try {
    const [settingsRes, vehiclesRes, toursRes, servicesRes, galleryRes] =
      await Promise.all([
        supabase
          .from("site_settings")
          .select("id", { count: "exact", head: true }),
        supabase.from("vehicles").select("id", { count: "exact", head: true }),
        supabase.from("tours").select("id", { count: "exact", head: true }),
        supabase.from("services").select("id", { count: "exact", head: true }),
        supabase
          .from("gallery_items")
          .select("id", { count: "exact", head: true }),
      ]);

    const firstErr =
      settingsRes.error ||
      vehiclesRes.error ||
      toursRes.error ||
      servicesRes.error ||
      galleryRes.error;

    if (firstErr) {
      return NextResponse.json(
        {
          ok: false,
          mode: "seed-fallback",
          supabaseConfigured: true,
          supabaseConnected: false,
          error: firstErr.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      mode: "supabase",
      supabaseConfigured: true,
      supabaseConnected: true,
      counts: {
        site_settings: settingsRes.count ?? 0,
        vehicles: vehiclesRes.count ?? 0,
        tours: toursRes.count ?? 0,
        services: servicesRes.count ?? 0,
        gallery_items: galleryRes.count ?? 0,
      },
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        mode: "seed-fallback",
        supabaseConfigured: true,
        supabaseConnected: false,
        error: err instanceof Error ? err.message : "Unknown connection error",
      },
      { status: 500 }
    );
  }
}
