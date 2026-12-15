import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { getExploreAttractions } from "@/lib/data";

export const metadata: Metadata = {
  title: "Explore Visakhapatnam & Araku Valley Attractions",
  description:
    "Top coastal beaches, hilltop viewpoints, caves, waterfalls and coffee plantations to visit around Visakhapatnam and Araku Valley with Shankar Travels.",
};

export default function ExplorePage() {
  const attractions = getExploreAttractions();
  const vizag = attractions.filter(
    (a) => a.region === "Visakhapatnam Coast & City"
  );
  const araku = attractions.filter(
    (a) => a.region === "Araku Valley & Eastern Ghats"
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-teal">
          Destination Guide
        </span>
        <h1 className="font-heading mt-1 text-3xl font-extrabold text-navy sm:text-4xl">
          Explore Visakhapatnam & Araku Valley
        </h1>
        <p className="mt-3 text-base text-muted">
          From the Bay of Bengal beaches and hilltop parks of Vizag to the
          limestone caves, waterfalls and coffee estates of Araku Valley — plan
          your route with local drivers based in Madhurawada.
        </p>
      </div>

      {/* Visakhapatnam Section */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-navy">
          Visakhapatnam Coast & City Highlights
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {vizag.map((item) => (
            <article
              key={item.slug}
              className="flex flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-sm"
            >
              <div className="relative aspect-[16/10] w-full bg-navy/5">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full bg-navy/85 px-2.5 py-1 text-[11px] font-semibold text-white">
                  {item.highlightTag}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-heading text-base font-bold text-navy">
                  {item.name}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-muted sm:text-sm">
                  {item.summary}
                </p>
                {item.relatedTourSlug && (
                  <Link
                    href={`/tours/${item.relatedTourSlug}`}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-saffron hover:underline"
                  >
                    <span>See Vizag Local Package</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Araku Valley Section */}
      <section className="mt-14">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-heading text-2xl font-bold text-navy">
              Araku Valley & Eastern Ghats
            </h2>
            <p className="mt-1 text-sm text-muted">
              Covered in our 1-Day (14 stops) and 2-Day / 1-Night (15 stops)
              Araku tour packages.
            </p>
          </div>
          <Link
            href="/tours/araku-valley-1-day-ertiga"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-araku px-4 py-2 text-sm font-semibold text-white hover:brightness-110"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            View 14-Stop Araku Itinerary
          </Link>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {araku.map((item) => (
            <article
              key={item.slug}
              className="flex flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-sm"
            >
              <div className="relative aspect-[16/10] w-full bg-navy/5">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full bg-araku px-2.5 py-1 text-[11px] font-semibold text-white">
                  {item.highlightTag}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-heading text-base font-bold text-navy">
                  {item.name}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-muted sm:text-sm">
                  {item.summary}
                </p>
                {item.relatedTourSlug && (
                  <Link
                    href={`/tours/${item.relatedTourSlug}`}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-araku hover:underline"
                  >
                    <span>See Araku Tour Package</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
