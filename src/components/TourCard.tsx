import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import type { TourPackage } from "@/types/travel";
import { formatInr } from "@/lib/whatsapp";

export function TourCard({ tour }: { tour: TourPackage }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link
        href={`/tours/${tour.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-navy/5"
      >
        <Image
          src={tour.heroImage}
          alt={tour.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-center transition duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-araku px-3 py-1 text-xs font-semibold text-white shadow-sm">
          {tour.destination} • {tour.durationLabel}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs font-medium text-teal">
          <span>{tour.seatsLabel}</span>
          {tour.destination === "Araku Valley" && (
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {tour.stops.length} Sightseeing Stops
            </span>
          )}
        </div>

        <h3 className="font-heading mt-2 text-lg font-bold text-navy">
          <Link href={`/tours/${tour.slug}`} className="hover:text-saffron">
            {tour.title}
          </Link>
        </h3>

        {/* Price Tiers */}
        <div className="mt-3 space-y-1.5 rounded-2xl bg-cream p-3">
          {tour.priceTiers.map((tier) => (
            <div
              key={tier.label}
              className="flex items-center justify-between gap-2 text-sm"
            >
              <span className="text-muted">{tier.label}</span>
              <span className="font-heading font-bold text-navy">
                {formatInr(tier.priceInr)}
              </span>
            </div>
          ))}
        </div>

        {/* Key Inclusions */}
        <ul className="mt-3 space-y-1.5 text-xs text-muted">
          {tour.inclusions.slice(0, 3).map((inc) => (
            <li key={inc} className="flex items-center gap-1.5 text-ink/85">
              <CheckCircle2
                className="h-3.5 w-3.5 shrink-0 text-araku"
                aria-hidden="true"
              />
              <span>{inc}</span>
            </li>
          ))}
          {tour.exclusions.length > 0 && (
            <li className="pt-0.5 text-[11px] text-muted">
              Note: {tour.exclusions.join(", ")}
            </li>
          )}
        </ul>

        <div className="mt-auto flex items-center gap-2.5 pt-5">
          <Link
            href={`/book?tour=${encodeURIComponent(tour.slug)}`}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-saffron px-4 py-2 text-sm font-semibold text-white transition hover:bg-saffron-hover"
          >
            Book Package
          </Link>
          <Link
            href={`/tours/${tour.slug}`}
            className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl border border-navy/20 px-3.5 py-2 text-sm font-semibold text-navy transition hover:bg-cream"
          >
            <span>Itinerary</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
