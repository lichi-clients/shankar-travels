import Link from "next/link";
import { AlertTriangle, ArrowLeft, CheckCircle2, Database, KeyRound } from "lucide-react";

export function AdminSetupNotice() {
  const hasUrl = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL?.trim());
  const hasAnon = Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim());

  return (
    <div className="min-h-screen bg-cream px-4 py-12">
      <div className="mx-auto max-w-2xl rounded-3xl border border-border bg-surface p-6 shadow-md sm:p-10">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-saffron/15 text-saffron">
            <Database className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-saffron">
              Admin Setup Required
            </span>
            <h1 className="font-heading mt-1 text-2xl font-extrabold text-navy">
              Connect Supabase to Enable the Admin Panel
            </h1>
            <p className="mt-2 text-sm text-muted">
              The public website runs on built-in seed data, while the{" "}
              <code className="rounded bg-cream px-1.5 py-0.5 font-mono text-xs text-navy">
                /admin
              </code>{" "}
              dashboard requires Supabase Auth, Database and Storage.
            </p>
          </div>
        </div>

        {/* Live Env Checklist */}
        <div className="mt-6 space-y-2.5 rounded-2xl border border-border bg-cream/70 p-4">
          <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-navy">
            Current .env.local Status
          </h2>
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <code className="break-all font-mono text-xs text-ink">
              NEXT_PUBLIC_SUPABASE_URL
            </code>
            {hasUrl ? (
              <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-araku">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Set
              </span>
            ) : (
              <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-saffron">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" /> Missing / Empty
              </span>
            )}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <code className="break-all font-mono text-xs text-ink">
              NEXT_PUBLIC_SUPABASE_ANON_KEY
            </code>
            {hasAnon ? (
              <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-araku">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Set
              </span>
            ) : (
              <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-saffron">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" /> Missing / Empty
              </span>
            )}
          </div>
        </div>

        {/* Click-by-click steps */}
        <div className="mt-6 space-y-3 text-sm text-ink">
          <h2 className="font-heading flex flex-wrap items-center gap-2 text-base font-bold text-navy">
            <KeyRound className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
            <span>
              Quick Steps (see{" "}
              <code className="font-mono text-xs">SETUP-SUPABASE.md</code>)
            </span>
          </h2>
          <ol className="list-decimal space-y-2 pl-5 text-sm text-muted">
            <li>
              Create a free project on Supabase and run{" "}
              <code className="font-mono text-xs text-navy">supabase/schema.sql</code>{" "}
              followed by{" "}
              <code className="font-mono text-xs text-navy">supabase/seed.sql</code>{" "}
              in the SQL Editor.
            </li>
            <li>
              Paste your <strong>Project URL</strong> and{" "}
              <strong>anon public key</strong> into{" "}
              <code className="font-mono text-xs text-navy">.env.local</code>, then
              restart the dev server.
            </li>
            <li>
              Create your first user in{" "}
              <strong>Authentication → Users</strong> and add their{" "}
              <code className="font-mono text-xs text-navy">user_id</code> to{" "}
              <code className="font-mono text-xs text-navy">public.admin_users</code>.
            </li>
          </ol>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-deep"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Public Website
          </Link>
          <Link
            href="/api/health"
            className="inline-flex min-h-[44px] items-center rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-navy hover:bg-cream"
          >
            Check /api/health
          </Link>
        </div>
      </div>
    </div>
  );
}
