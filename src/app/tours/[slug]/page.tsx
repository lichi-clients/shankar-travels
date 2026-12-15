import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CalendarCheck,
  CheckCircle2,
  Info,
  MapPin,
  MessageCircle,
  Phone,
  XCircle,
} from "lucide-react";
import {
  getPublishedTours,
  getSiteSettings,
  getTourBySlug,
} from "@/lib/data";
import { buildWhatsAppUrl, formatInr } from "@/lib/whatsapp";

export async function generateStaticParams() {
  const tours = await getPublishedTours();
  return tours.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tour = await getTourBySlug(slug);
  if (!tour) return { title: "Package Not Found" };
  return {
    title: tour.title,
    description: `${tour.title} starting at ${formatInr(
      tour.basePriceInr
    )}. Book with Shankar Travels, Madhurawada, Visakhapatnam.`,
  };
}

export default async function TourDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [tour, settings] = await Promise.all([
    getTourBySlug(slug),
    getSiteSettings(),
  ]);

  if (!tour) notFound();

  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Namaste Shankar Travels, I want to book the "${tour.title}" (${formatInr(
      tour.basePriceInr
    )}).`
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:py-12">
      <Link
        href="/tours"
        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy hover:text-saffron"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>All Tour Packages</span>
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Main Content */}
        <div className="space-y-8 lg:col-span-7">
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-border bg-navy/5">
            <Image
              src={tour.heroImage}
              alt={tour.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 680px"
              className="object-cover"
            />
            <span className="absolute left-4 top-4 rounded-full bg-araku px-3.5 py-1.5 text-xs font-semibold text-white shadow">
              {tour.destination} • {tour.durationLabel}
            </span>
          </div>

          {/* Numbered Itinerary / Sightseeing Stops */}
          <section className="rounded-3xl border border-border bg-surface p-6 sm:p-8">
            <div className="flex items-center gap-2 text-araku">
              <MapPin className="h-5 w-5" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Sightseeing Coverage
              </span>
            </div>
            <h2 className="font-heading mt-1 text-2xl font-bold text-navy">
              {tour.destination === "Araku Valley"
                ? `Araku Valley ${tour.stops.length}-Point Sightseeing Itinerary`
                : "Package Coverage"}
            </h2>

            <ol className="mt-6 grid gap-3 sm:grid-cols-2">
              {tour.stops.map((stop, idx) => (
                <li
                  key={stop}
                  className="flex items-center gap-3 rounded-2xl bg-cream px-4 py-3 text-sm font-medium text-ink"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">
                    {idx + 1}
                  </span>
                  <span>{stop}</span>
                </li>
              ))}
            </ol>

            {tour.note && (
              <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-teal/30 bg-teal/8 p-4 text-sm text-navy">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                <span>{tour.note}</span>
              </div>
            )}
          </section>

          {/* Inclusions & Exclusions */}
          <section className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-3xl border border-border bg-surface p-6">
              <h3 className="font-heading text-lg font-bold text-navy">
                What&apos;s Included
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink">
                {tour.inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-araku"
                      aria-hidden="true"
                    />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-border bg-surface p-6">
              <h3 className="font-heading text-lg font-bold text-navy">
                Extra / Not Included
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-muted">
                {tour.exclusions.map((exc) => (
                  <li key={exc} className="flex items-start gap-2">
                    <XCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-saffron"
                      aria-hidden="true"
                    />
                    <span>{exc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        {/* Sticky Pricing & Booking Sidebar */}
        <div className="lg:col-span-5">
          <div className="sticky top-28 rounded-3xl border border-border bg-surface p-6 shadow-md sm:p-8">
            <span className="text-xs font-bold uppercase tracking-wider text-teal">
              {tour.seatsLabel} • {tour.vehicleName}
            </span>
            <h1 className="font-heading mt-2 text-2xl font-extrabold text-navy">
              {tour.title}
            </h1>

            <div className="mt-5 space-y-2.5">
              {tour.priceTiers.map((tier) => (
                <div
                  key={tier.label}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-cream p-4"
                >
                  <div>
                    <div className="font-semibold text-navy">{tier.label}</div>
                    <div className="text-xs text-muted">{tier.hoursKm}</div>
                  </div>
                  <div className="font-heading text-xl font-extrabold text-araku">
                    {formatInr(tier.priceInr)}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-2.5">
              <Link
                href={`/book?tour=${encodeURIComponent(tour.slug)}`}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-saffron px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-saffron-hover"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                Book This Package Now
              </Link>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-whatsapp px-4 py-2 text-sm font-semibold text-white hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
                <a
                  href={settings.phoneHref}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-navy/25 px-4 py-2 text-sm font-semibold text-navy hover:bg-cream"
                >
                  <Phone className="h-4 w-4 text-saffron" aria-hidden="true" />
                  Call Now
                </a>
              </div>
            </div>

            <p className="mt-4 text-xs text-muted">
              Want a bigger vehicle like an Innova Crysta, Tempo Traveller or Bus
              for this route?{" "}
              <Link href="/book" className="font-semibold text-teal underline">
                Request a custom group quote
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
