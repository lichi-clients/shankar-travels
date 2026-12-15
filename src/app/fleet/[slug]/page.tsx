import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CalendarCheck,
  CheckCircle2,
  MessageCircle,
  Phone,
  Snowflake,
  Users,
} from "lucide-react";
import {
  getPublishedVehicles,
  getSiteSettings,
  getVehicleBySlug,
} from "@/lib/data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { VehicleGalleryClient } from "@/components/VehicleGalleryClient";
import { VehicleCard } from "@/components/VehicleCard";

export async function generateStaticParams() {
  const vehicles = await getPublishedVehicles();
  return vehicles.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = await getVehicleBySlug(slug);
  if (!vehicle) return { title: "Vehicle Not Found" };
  return {
    title: `${vehicle.name} Hire in Visakhapatnam`,
    description: vehicle.description,
  };
}

export default async function VehicleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [vehicle, allVehicles, settings] = await Promise.all([
    getVehicleBySlug(slug),
    getPublishedVehicles(),
    getSiteSettings(),
  ]);

  if (!vehicle) notFound();

  const related = allVehicles
    .filter((v) => v.slug !== vehicle.slug && v.category === vehicle.category)
    .slice(0, 3);
  const fallbackRelated =
    related.length > 0
      ? related
      : allVehicles.filter((v) => v.slug !== vehicle.slug).slice(0, 3);

  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Namaste Shankar Travels, I'd like a fare quote for ${vehicle.name}.`
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:py-12">
      <Link
        href="/fleet"
        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy hover:text-saffron"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to All Vehicles</span>
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Photo Gallery */}
        <div className="lg:col-span-7">
          <VehicleGalleryClient
            images={vehicle.images}
            vehicleName={vehicle.name}
          />
        </div>

        {/* Specs & Booking CTA */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-7">
            <span className="inline-block rounded-full bg-navy/10 px-3 py-1 text-xs font-semibold text-navy">
              {vehicle.categoryLabel}
            </span>

            <h1 className="font-heading mt-3 text-2xl font-extrabold text-navy sm:text-3xl">
              {vehicle.name}
            </h1>

            <p className="mt-2 text-lg font-bold text-araku">
              {vehicle.priceOnRequest
                ? "Call for fare"
                : vehicle.startingPriceLabel}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-muted">
              {vehicle.description}
            </p>

            {/* Quick Specs */}
            <div className="mt-5 flex flex-wrap gap-2">
              {vehicle.seats && (
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-cream px-3 py-2 text-xs font-semibold text-navy">
                  <Users className="h-4 w-4 text-teal" aria-hidden="true" />
                  {vehicle.seats}
                </span>
              )}
              {vehicle.ac && (
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-cream px-3 py-2 text-xs font-semibold text-navy">
                  <Snowflake className="h-4 w-4 text-teal" aria-hidden="true" />
                  Air Conditioned
                </span>
              )}
            </div>

            {/* Ideal For */}
            <div className="mt-6">
              <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-muted">
                Ideal For
              </h2>
              <div className="mt-2 flex flex-wrap gap-2">
                {vehicle.idealFor.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-cream px-3 py-1.5 text-xs font-medium text-ink"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Features */}
            <div className="mt-6">
              <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-muted">
                Vehicle Highlights
              </h2>
              <ul className="mt-2.5 space-y-2 text-sm text-ink">
                {vehicle.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-araku"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTAs */}
            <div className="mt-7 space-y-2.5">
              <Link
                href={`/book?vehicle=${encodeURIComponent(vehicle.slug)}`}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-saffron px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-saffron-hover"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                Request Fare Quote for {vehicle.name}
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
          </div>
        </div>
      </div>

      {/* Related Vehicles */}
      {fallbackRelated.length > 0 && (
        <section className="mt-16">
          <h2 className="font-heading text-2xl font-bold text-navy">
            Similar Vehicles You Can Book
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {fallbackRelated.map((v) => (
              <VehicleCard key={v.id} vehicle={v} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
