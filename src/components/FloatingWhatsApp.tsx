"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import type { SiteSettings } from "@/types/travel";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingWhatsApp({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Namaste Shankar Travels, I'd like to get a quote for a trip."
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Shankar Travels"
      className="fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 rounded-full bg-whatsapp px-5 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl md:inline-flex"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span>Chat on WhatsApp</span>
    </a>
  );
}
