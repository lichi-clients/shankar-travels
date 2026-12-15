"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import type { SiteSettings } from "@/types/travel";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function MobileStickyBar({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Namaste Shankar Travels, I want to book a cab / package."
  );

  return (
    <div
      role="navigation"
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-surface/95 px-2 py-2 shadow-[0_-4px_20px_rgba(11,37,69,0.12)] backdrop-blur-md md:hidden"
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href={settings.phoneHref}
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-navy/25 bg-surface px-2 text-sm font-semibold text-navy active:scale-[0.98]"
        >
          <Phone className="h-4 w-4 text-saffron" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-whatsapp px-2 text-sm font-semibold text-white active:scale-[0.98]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <Link
          href="/book"
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-saffron px-2 text-sm font-semibold text-white active:scale-[0.98]"
        >
          <CalendarCheck className="h-4 w-4" aria-hidden="true" />
          <span>Book</span>
        </Link>
      </div>
    </div>
  );
}
