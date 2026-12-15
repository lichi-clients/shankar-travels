"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AlertCircle, ArrowLeft, Lock, LogOut } from "lucide-react";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginValues = z.infer<typeof loginSchema>;

export function AdminLoginClient({
  unauthorizedEmail,
  errorParam,
}: {
  unauthorizedEmail?: string | null;
  errorParam?: string;
}) {
  const router = useRouter();
  const [authError, setAuthError] = useState<string | null>(
    errorParam === "unauthorized"
      ? "Your account is signed in, but does not have admin role access yet."
      : null
  );
  const [signingOut, setSigningOut] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (values: LoginValues) => {
    setAuthError(null);
    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setAuthError("Supabase environment variables are missing.");
      return;
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: values.email.trim(),
      password: values.password,
    });

    if (error || !data.user) {
      setAuthError(error?.message || "Invalid email or password.");
      return;
    }

    // Verify admin role before redirecting to prevent redirect loops
    const { data: adminRow, error: roleErr } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", data.user.id)
      .maybeSingle();

    if (roleErr || !adminRow) {
      setAuthError(
        `Signed in as ${data.user.email}, but this user is not in public.admin_users yet. Add User UID ${data.user.id} to public.admin_users in Supabase SQL Editor.`
      );
      router.refresh();
      return;
    }

    router.replace("/admin");
    router.refresh();
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    const supabase = createBrowserSupabaseClient();
    if (supabase) await supabase.auth.signOut();
    setAuthError(null);
    setSigningOut(false);
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-cream px-4 py-12 flex items-center justify-center">
      <div className="w-full max-w-md rounded-3xl border border-border bg-surface p-6 shadow-xl sm:p-8">
        <div className="flex items-center gap-3">
          <div className="relative h-12 w-12 overflow-hidden rounded-full border border-navy/15 bg-navy">
            <Image
              src="/media/brand/shankar-travels-logo-badge.webp"
              alt="Shankar Travels"
              fill
              sizes="48px"
              className="object-cover"
            />
          </div>
          <div>
            <h1 className="font-heading text-xl font-extrabold text-navy">
              Shankar Travels Admin
            </h1>
            <p className="text-xs text-muted">
              Sign in with your Supabase admin account
            </p>
          </div>
        </div>

        {(authError || unauthorizedEmail) && (
          <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-900">
            <div className="flex items-start gap-2">
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
                aria-hidden="true"
              />
              <div className="space-y-1.5">
                <p className="font-semibold">
                  {authError ||
                    `Account ${unauthorizedEmail} does not have admin access.`}
                </p>
                {unauthorizedEmail && (
                  <button
                    type="button"
                    disabled={signingOut}
                    onClick={handleSignOut}
                    className="inline-flex items-center gap-1 font-semibold text-navy underline"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    {signingOut
                      ? "Signing out..."
                      : "Sign out and try another account"}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block text-xs font-semibold text-navy"
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              autoComplete="email"
              placeholder="admin@shankartravels.in"
              className="min-h-[46px] w-full rounded-xl border border-border bg-cream/60 px-3.5 text-sm text-ink focus:border-teal focus:outline-none"
              {...register("email")}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-xs font-semibold text-navy"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              className="min-h-[46px] w-full rounded-xl border border-border bg-cream/60 px-3.5 text-sm text-ink focus:border-teal focus:outline-none"
              {...register("password")}
            />
            {errors.password && (
              <p className="mt-1 text-xs text-red-600">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-saffron px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-saffron-hover disabled:opacity-60"
          >
            <Lock className="h-4 w-4" aria-hidden="true" />
            <span>{isSubmitting ? "Signing in..." : "Sign In to Admin"}</span>
          </button>
        </form>

        <div className="mt-6 border-t border-border pt-4 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-saffron"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
