import { redirect } from "next/navigation";
import { NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createAuthServerClient } from "@/lib/supabase/server";

export type AdminSessionState =
  | { status: "unconfigured" }
  | { status: "unauthenticated" }
  | { status: "unauthorized"; email: string | null }
  | {
      status: "ok";
      user: { id: string; email: string | null };
      supabase: NonNullable<Awaited<ReturnType<typeof createAuthServerClient>>>;
    };

export async function getAdminSessionState(): Promise<AdminSessionState> {
  if (!isSupabaseConfigured()) {
    return { status: "unconfigured" };
  }

  const supabase = await createAuthServerClient();
  if (!supabase) {
    return { status: "unconfigured" };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { status: "unauthenticated" };
  }

  const { data: adminRow } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!adminRow) {
    return { status: "unauthorized", email: user.email ?? null };
  }

  return {
    status: "ok",
    user: { id: user.id, email: user.email ?? null },
    supabase,
  };
}

/**
 * Use inside /admin/* Server Components (excluding /admin/login).
 * Returns null when Supabase is unconfigured so the page can render AdminSetupNotice cleanly.
 */
export async function requireAdminPage() {
  const state = await getAdminSessionState();
  if (state.status === "unconfigured") {
    return null;
  }
  if (state.status === "unauthenticated") {
    redirect("/admin/login");
  }
  if (state.status === "unauthorized") {
    redirect("/admin/login?error=unauthorized");
  }
  return state;
}

/**
 * Use inside /api/admin/* route handlers.
 */
export async function requireAdminApi() {
  const state = await getAdminSessionState();
  if (state.status === "unconfigured") {
    return {
      errorResponse: NextResponse.json(
        { ok: false, error: "Supabase is not configured in .env.local" },
        { status: 503 }
      ),
    };
  }
  if (state.status === "unauthenticated") {
    return {
      errorResponse: NextResponse.json(
        { ok: false, error: "Authentication required" },
        { status: 401 }
      ),
    };
  }
  if (state.status === "unauthorized") {
    return {
      errorResponse: NextResponse.json(
        { ok: false, error: "Admin role required" },
        { status: 403 }
      ),
    };
  }
  return { session: state };
}
