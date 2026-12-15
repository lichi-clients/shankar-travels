import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { getSiteSettings, getVehicleCategories } from "@/lib/data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "About Shankar Travels — Madhurawada, Visakhapatnam",
  description:
    "Shankar Travels is a Madhurawada, Visakhapatnam-based cab, SUV, Tempo Traveller and tourist bus hire service offering local sightseeing, Araku Valley tours and outstation trips.",
};

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const categories = getVehicleCategories();
  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Namaste Shankar Travels, I'd like to enquire about booking a vehicle."
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="text-xs font-bold uppercase tracking-wider text-teal">
            About Us
          </span>
          <h1 className="font-heading mt-1 text-3xl font-extrabold text-navy sm:text-4xl">
            Private Cabs, Tempo Travellers & Buses Based in Madhurawada, Vizag
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Operated by {settings.contactPerson} from Pothinamallayya Palem,
            Madhurawada in Visakhapatnam, {settings.businessName} serves
            families, tourists, wedding hosts and corporate groups across Vizag,
            Araku Valley and outstation routes.
          </p>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Every enquiry goes directly to our local desk — you share your
            route, dates and group size, and we confirm vehicle availability and
            clear pricing directly by call or WhatsApp.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/book"
              className="inline-flex min-h-[46px] items-center rounded-xl bg-saffron px-6 py-2.5 text-sm font-semibold text-white hover:bg-saffron-hover"
            >
              Request a Quote
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-whatsapp px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </a>
            <a
              href={settings.phoneHref}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-navy/25 px-5 py-2.5 text-sm font-semibold text-navy hover:bg-cream"
            >
              <Phone className="h-4 w-4 text-saffron" aria-hidden="true" />
              {settings.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-navy/5 shadow-md">
            <Image
              src="/media/photos/tempo-traveller-red-shankar-04.webp"
              alt="Shankar Travels Force Tempo Traveller in Visakhapatnam"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Vehicle Range Across 5 Categories */}
      <section className="mt-14 rounded-3xl border border-border bg-surface p-6 sm:p-10">
        <h2 className="font-heading text-2xl font-bold text-navy">
          What We Offer Across 5 Fleet Categories
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/fleet?category=${cat.slug}`}
              className="rounded-2xl border border-border bg-cream p-5 transition hover:border-teal hover:bg-surface"
            >
              <CheckCircle2
                className="h-5 w-5 text-araku"
                aria-hidden="true"
              />
              <h3 className="font-heading mt-3 text-base font-bold text-navy">
                {cat.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {cat.shortDesc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Location & Map */}
      <section className="mt-12 grid gap-8 lg:grid-cols-12">
        <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8 lg:col-span-5">
          <h2 className="font-heading text-xl font-bold text-navy">
            Office Address & Contact
          </h2>
          <div className="mt-4 space-y-3 text-sm text-ink">
            <div className="flex items-start gap-2.5">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-saffron"
                aria-hidden="true"
              />
              <span>{settings.address}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone
                className="h-4 w-4 shrink-0 text-saffron"
                aria-hidden="true"
              />
              <a
                href={settings.phoneHref}
                className="font-semibold text-navy hover:underline"
              >
                {settings.phoneDisplay}
              </a>
            </div>
          </div>
          <a
            href={settings.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-deep"
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            Get Directions on Google Maps
          </a>
        </div>

        <div className="overflow-hidden rounded-3xl border border-border bg-surface lg:col-span-7">
          <iframe
            title="Shankar Travels location map"
            src={settings.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-80 w-full border-0"
          />
        </div>
      </section>
    </div>
  );
}
