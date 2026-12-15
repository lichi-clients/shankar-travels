"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import type { ServiceItem, SiteSettings } from "@/types/travel";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface SiteHeaderProps {
  settings: SiteSettings;
  services: ServiceItem[];
}

export function SiteHeader({ settings, services }: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  // Do not render public site chrome on /admin routes
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const whatsappQuickUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Namaste Shankar Travels, I would like to enquire about a cab / tour booking."
  );

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/fleet", label: "Fleet" },
    { href: "/tours", label: "Tours & Fares" },
    { href: "/explore", label: "Explore" },
    { href: "/gallery", label: "Gallery" },
    { href: "/about", label: "About" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full shadow-sm">
      {/* Slim Top Bar */}
      <div className="bg-navy text-white text-xs sm:text-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2">
          <p className="min-w-0 flex-1 truncate font-medium text-white/90">
            {settings.topBarText}
          </p>
          <a
            href={whatsappQuickUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-whatsapp px-2.5 py-1 text-xs font-semibold text-white transition hover:brightness-110 sm:px-3"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden xs:inline sm:inline">WhatsApp</span>
            <span className="sm:hidden">Chat</span>
          </a>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <div className="border-b border-border bg-surface/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
          >
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-navy/15 bg-navy">
              <Image
                src="/media/brand/shankar-travels-logo-badge.webp"
                alt="Shankar Travels eagle emblem"
                fill
                sizes="44px"
                className="object-cover"
                priority
              />
            </div>
            <div className="leading-tight">
              <span className="font-heading block text-base font-bold tracking-tight text-navy sm:text-lg">
                {settings.businessName}
              </span>
              <span className="block text-[11px] font-medium text-muted">
                Madhurawada, Visakhapatnam
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {navLinks.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                    active
                      ? "bg-navy/8 text-navy font-semibold"
                      : "text-ink/80 hover:bg-cream hover:text-navy"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  pathname?.startsWith("/services")
                    ? "bg-navy/8 text-navy font-semibold"
                    : "text-ink/80 hover:bg-cream hover:text-navy"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {servicesOpen && (
                <div className="absolute left-0 top-full w-72 pt-1.5">
                  <div className="rounded-2xl border border-border bg-surface p-2 shadow-xl">
                    <Link
                      href="/services"
                      onClick={() => setServicesOpen(false)}
                      className="block rounded-xl px-3 py-2 text-xs font-semibold uppercase tracking-wider text-teal hover:bg-cream"
                    >
                      All Services Overview →
                    </Link>
                    <div className="my-1 border-t border-border/70" />
                    {services.map((srv) => (
                      <Link
                        key={srv.id}
                        href={`/services/${srv.slug}`}
                        onClick={() => setServicesOpen(false)}
                        className="block rounded-xl px-3 py-2 text-sm text-ink hover:bg-cream hover:text-navy"
                      >
                        <div className="font-medium">{srv.title}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Desktop Action CTAs */}
          <div className="hidden items-center gap-2.5 md:flex">
            <a
              href={settings.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-navy/25 bg-surface px-4 py-2 text-sm font-semibold text-navy transition hover:border-navy hover:bg-cream"
            >
              <Phone className="h-4 w-4 text-saffron" aria-hidden="true" />
              <span>{settings.phoneDisplay}</span>
            </a>
            <Link
              href="/book"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-saffron px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-saffron-hover"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-navy lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-border bg-surface px-4 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {[...navLinks, { href: "/services", label: "Services" }].map(
                (item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium ${
                      pathname === item.href
                        ? "bg-navy text-white"
                        : "text-ink hover:bg-cream"
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              )}
              <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-border pt-3">
                <a
                  href={settings.phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-navy/25 px-3 py-2 text-sm font-semibold text-navy"
                >
                  <Phone className="h-4 w-4 text-saffron" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <Link
                  href="/book"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-saffron px-3 py-2 text-sm font-semibold text-white"
                >
                  Book Quote
                </Link>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
