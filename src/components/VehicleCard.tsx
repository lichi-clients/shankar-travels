import Link from "next/link";
import { ArrowRight, Snowflake, Users } from "lucide-react";
import type { Vehicle } from "@/types/travel";
import { SmartImage } from "@/components/SmartImage";

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const primaryOverride = vehicle.images?.find(
    (img) => img.src === vehicle.primaryImage
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link
        href={`/fleet/${vehicle.slug}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-navy/10"
      >
        <SmartImage
          src={vehicle.primaryImage}
          alt={vehicle.name}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          focus={primaryOverride?.focus}
          fit={primaryOverride?.fit}
          className="transition duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 z-10 rounded-full bg-navy/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          {vehicle.categoryLabel}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          {vehicle.seats && (
            <span className="inline-flex items-center gap-1 rounded-full bg-cream px-2.5 py-1 font-medium text-navy">
              <Users className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
              {vehicle.seats}
            </span>
          )}
          {vehicle.ac && (
            <span className="inline-flex items-center gap-1 rounded-full bg-cream px-2.5 py-1 font-medium text-navy">
              <Snowflake className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
              AC
            </span>
          )}
        </div>

        <h3 className="font-heading mt-3 text-lg font-bold text-navy">
          <Link href={`/fleet/${vehicle.slug}`} className="hover:text-saffron">
            {vehicle.name}
          </Link>
        </h3>

        <p className="mt-1.5 text-sm font-semibold text-araku">
          {vehicle.priceOnRequest ? "Call for fare" : vehicle.startingPriceLabel}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {vehicle.idealFor.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-lg bg-cream px-2.5 py-1 text-xs font-medium text-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-2.5 pt-5">
          <Link
            href={`/book?vehicle=${encodeURIComponent(vehicle.slug)}`}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-saffron px-4 py-2 text-sm font-semibold text-white transition hover:bg-saffron-hover"
          >
            Get Quote
          </Link>
          <Link
            href={`/fleet/${vehicle.slug}`}
            className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl border border-navy/20 px-3.5 py-2 text-sm font-semibold text-navy transition hover:bg-cream"
          >
            <span>Details</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
