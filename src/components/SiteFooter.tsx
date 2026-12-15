"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import type { ServiceItem, SiteSettings } from "@/types/travel";
import { VEHICLE_CATEGORIES } from "@/data/seed";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface SiteFooterProps {
  settings: SiteSettings;
  services: ServiceItem[];
}

export function SiteFooter({ settings, services }: SiteFooterProps) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Namaste Shankar Travels, I need fare details for a trip from Visakhapatnam."
  );

  return (
    <footer className="bg-navy-deep text-white/90 pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Address */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-full border border-white/20 bg-navy">
                <Image
                  src="/media/brand/shankar-travels-logo-badge.webp"
                  alt="Shankar Travels badge"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="font-heading text-lg font-bold text-white">
                  {settings.businessName}
                </h2>
                <p className="text-xs text-white/70">
                  Contact: {settings.contactPerson}
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-white/75">
              Private cab, SUV, Force Tempo Traveller, Urbania and AC tourist bus
              rentals from Madhurawada, Visakhapatnam.
            </p>

            <div className="space-y-2.5 text-sm">
              <div className="flex items-start gap-2.5 text-white/80">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-saffron" aria-hidden="true" />
                <span>{settings.address}</span>
              </div>
              <a
                href={settings.phoneHref}
                className="flex items-center gap-2.5 font-semibold text-white hover:text-saffron"
              >
                <Phone className="h-4 w-4 shrink-0 text-saffron" aria-hidden="true" />
                <span>{settings.phoneDisplay}</span>
              </a>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-whatsapp px-3 py-1.5 text-xs font-semibold text-white hover:brightness-110"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  WhatsApp
                </a>
                <a
                  href={settings.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/10"
                >
                  <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                  Get Directions
                </a>
              </div>
            </div>
          </div>

          {/* Fleet Categories */}
          <div>
            <h3 className="font-heading mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Fleet Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {VEHICLE_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/fleet?category=${cat.slug}`}
                    className="transition hover:text-white"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/fleet" className="text-teal hover:underline">
                  View All Vehicles →
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {services.map((srv) => (
                <li key={srv.id}>
                  <Link
                    href={`/services/${srv.slug}`}
                    className="transition hover:text-white"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links & Packages */}
          <div>
            <h3 className="font-heading mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/tours" className="transition hover:text-white">
                  Vizag & Araku Tour Packages
                </Link>
              </li>
              <li>
                <Link href="/explore" className="transition hover:text-white">
                  Explore Vizag & Araku
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="transition hover:text-white">
                  Photo & Video Gallery
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-white">
                  About Shankar Travels
                </Link>
              </li>
              <li>
                <Link href="/book" className="font-semibold text-saffron hover:underline">
                  Request a Booking Quote
                </Link>
              </li>
              <li className="pt-2 flex gap-4 text-xs text-white/60">
                <Link href="/privacy" className="hover:text-white">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="hover:text-white">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Attribution Bar */}
      <div className="border-t border-white/10 bg-black/20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-white/65 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {settings.businessName}, Madhurawada,
            Visakhapatnam. All rights reserved.
          </p>
          <p>Website by Lichi Digital</p>
        </div>
      </div>
    </footer>
  );
}
