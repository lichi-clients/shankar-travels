"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Briefcase,
  CarFront,
  ClipboardList,
  ExternalLink,
  ImageIcon,
  LayoutDashboard,
  LogOut,
  Map,
  Menu,
  MessageSquareQuote,
  Settings,
  UserCheck,
  X,
} from "lucide-react";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { ToastProvider } from "@/components/admin/ToastProvider";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/enquiries", label: "Enquiries", icon: ClipboardList },
  { href: "/admin/vehicles", label: "Vehicles", icon: CarFront },
  { href: "/admin/tours", label: "Tours & Packages", icon: Map },
  { href: "/admin/services", label: "Services", icon: Briefcase },
  { href: "/admin/drivers", label: "Drivers", icon: UserCheck },
  { href: "/admin/gallery", label: "Gallery", icon: ImageIcon },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/admin/settings", label: "Site Settings", icon: Settings },
];

export function AdminShell({
  userEmail,
  children,
}: {
  userEmail: string | null;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const handleSignOut = async () => {
    setSigningOut(true);
    const supabase = createBrowserSupabaseClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.replace("/admin/login");
    router.refresh();
  };

  const renderNav = (onNavigate?: () => void) => (
    <nav aria-label="Admin navigation" className="flex flex-1 flex-col gap-1 p-3">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const active = item.exact
          ? pathname === item.href
          : pathname?.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={`flex min-h-[44px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
              active
                ? "bg-saffron text-white shadow-sm"
                : "text-white/80 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <ToastProvider>
      <div className="min-h-screen bg-cream text-ink lg:flex">
        {/* Desktop Sidebar */}
        <aside className="hidden w-64 shrink-0 flex-col bg-navy text-white lg:flex">
          <div className="flex items-center gap-3 border-b border-white/10 px-4 py-4">
            <div className="relative h-10 w-10 overflow-hidden rounded-full border border-white/20">
              <Image
                src="/media/brand/shankar-travels-logo-badge.webp"
                alt="Shankar Travels"
                fill
                sizes="40px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <div className="font-heading truncate text-sm font-bold text-white">
                Shankar Travels
              </div>
              <div className="text-[11px] text-white/65">Admin Panel</div>
            </div>
          </div>

          {renderNav()}

          <div className="space-y-2 border-t border-white/10 p-3">
            {userEmail && (
              <p className="truncate px-3 text-xs text-white/65">{userEmail}</p>
            )}
            <Link
              href="/"
              target="_blank"
              className="flex min-h-[40px] items-center gap-2 rounded-xl px-3 text-xs font-semibold text-teal hover:bg-white/10"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>View Public Website</span>
            </Link>
            <button
              type="button"
              disabled={signingOut}
              onClick={handleSignOut}
              className="flex min-h-[40px] w-full items-center gap-2 rounded-xl px-3 text-xs font-semibold text-white/80 hover:bg-white/10 hover:text-white"
            >
              <LogOut className="h-4 w-4 text-saffron" aria-hidden="true" />
              <span>{signingOut ? "Signing out..." : "Sign Out"}</span>
            </button>
          </div>
        </aside>

        {/* Mobile Top Header & Drawer */}
        <div className="flex flex-1 flex-col min-w-0">
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-surface px-4 py-3 lg:hidden">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                aria-label="Open admin menu"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border text-navy"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
              <span className="font-heading truncate text-base font-bold text-navy">
                Admin Panel
              </span>
            </div>
            <Link
              href="/"
              target="_blank"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-border px-3 text-xs font-semibold text-navy"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Site
            </Link>
          </header>

          {drawerOpen && (
            <div className="fixed inset-0 z-50 flex lg:hidden">
              <div
                className="fixed inset-0 bg-black/50"
                onClick={() => setDrawerOpen(false)}
              />
              <aside className="relative z-10 flex w-72 max-w-[85vw] flex-col bg-navy text-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
                  <span className="font-heading text-base font-bold">
                    Shankar Travels Admin
                  </span>
                  <button
                    type="button"
                    aria-label="Close admin menu"
                    onClick={() => setDrawerOpen(false)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
                {renderNav(() => setDrawerOpen(false))}
                <div className="space-y-2 border-t border-white/10 p-3">
                  {userEmail && (
                    <p className="truncate px-3 text-xs text-white/65">
                      {userEmail}
                    </p>
                  )}
                  <button
                    type="button"
                    disabled={signingOut}
                    onClick={handleSignOut}
                    className="flex min-h-[42px] w-full items-center gap-2 rounded-xl px-3 text-sm font-semibold text-white/85 hover:bg-white/10"
                  >
                    <LogOut className="h-4 w-4 text-saffron" aria-hidden="true" />
                    <span>{signingOut ? "Signing out..." : "Sign Out"}</span>
                  </button>
                </div>
              </aside>
            </div>
          )}

          <div className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0">{children}</div>
        </div>
      </div>
    </ToastProvider>
  );
}
