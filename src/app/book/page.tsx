import type { Metadata } from "next";
import { MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import {
  getPublishedTours,
  getPublishedVehicles,
  getSiteSettings,
} from "@/lib/data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { BookingForm } from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Book a Cab, Tempo Traveller or Bus — Request Quote",
  description:
    "Send your trip details to Shankar Travels in Madhurawada, Visakhapatnam for instant WhatsApp or callback fare confirmation.",
};

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ vehicle?: string; tour?: string }>;
}) {
  const [{ vehicle, tour }, settings, vehicles, tours] = await Promise.all([
    searchParams,
    getSiteSettings(),
    getPublishedVehicles(),
    getPublishedTours(),
  ]);

  const directWa = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Namaste Shankar Travels, I'd like to enquire about booking a cab / tour."
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-saffron">
          Booking Enquiry
        </span>
        <h1 className="font-heading mt-1 text-3xl font-extrabold text-navy sm:text-4xl">
          Request a Fare Quote from Shankar Travels
        </h1>
        <p className="mt-3 text-base text-muted">
          Tell us where and when you are travelling. We will call or WhatsApp
          you with vehicle availability and the final fare — no advance payment
          needed online.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <BookingForm
            vehicles={vehicles}
            tours={tours}
            settings={settings}
            initialVehicleSlug={vehicle}
            initialTourSlug={tour}
          />
        </div>

        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm">
            <h2 className="font-heading text-lg font-bold text-navy">
              Direct Contact
            </h2>
            <p className="mt-1 text-xs text-muted">
              Speak directly with {settings.contactPerson}
            </p>

            <div className="mt-4 space-y-3">
              <a
                href={settings.phoneHref}
                className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-navy/25 bg-cream px-4 py-2.5 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
              >
                <Phone className="h-4 w-4 text-saffron" aria-hidden="true" />
                <span>Call {settings.phoneDisplay}</span>
              </a>

              <a
                href={directWa}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 py-2.5 text-sm font-semibold text-white hover:brightness-110"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="mt-5 border-t border-border pt-4 text-sm text-muted">
              <div className="flex items-start gap-2">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-saffron"
                  aria-hidden="true"
                />
                <span>{settings.address}</span>
              </div>
              <a
                href={settings.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-teal hover:underline"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                Open in Google Maps
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-sm">
            <iframe
              title="Shankar Travels Madhurawada map"
              src={settings.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-64 w-full border-0"
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
